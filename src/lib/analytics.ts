// Site stats for the footer, read from PostHog with HogQL. Refreshed once an
// hour. Without credentials, or when PostHog fails, the footer gets
// EMPTY_STATS with `live: false`: zeros and no history, never made-up numbers.
// Only visits to the site's own host count, so local and test traffic stays
// out of the public numbers.

import { analyticsHosts } from '@/lib/analytics-hosts';
import { SITE } from '@/data/site';

export type SiteStats = {
  /** True only when the numbers came from PostHog. */
  live: boolean;
  /** Every pageview since launch, plus the running total at the end of each month. */
  pageViews: { total: number; months: { month: string; total: number }[] };
  /** Unique people since launch, the last seven weeks, and the top countries. */
  visitors: { total: number; weeks: { week: string; people: number }[]; countries: string[] };
  /** Average session length, in seconds. */
  avgVisitSeconds: number;
};

const EMPTY_STATS: SiteStats = {
  live: false,
  pageViews: { total: 0, months: [] },
  visitors: { total: 0, weeks: [], countries: [] },
  avgVisitSeconds: 0,
};

type Row = (string | number | null)[];

async function hogql(query: string): Promise<Row[]> {
  const host = process.env.POSTHOG_HOST?.trim() || 'https://eu.posthog.com';
  const response = await fetch(`${host}/api/projects/${process.env.POSTHOG_PROJECT_ID}/query/`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.POSTHOG_PERSONAL_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query: { kind: 'HogQLQuery', query } }),
    cache: 'force-cache',
    next: { revalidate: 3_600, tags: ['site-stats'] },
    signal: AbortSignal.timeout(8_000),
  });
  if (!response.ok) throw new Error(`PostHog ${response.status}`);
  const body = (await response.json()) as { results?: Row[] };
  return body.results ?? [];
}

// Every pageview query filters on this: `$pageview` on the site's own host.
const site = new URL(SITE.url);
const PAGEVIEW = `event = '$pageview' AND properties.$host IN (${analyticsHosts.map((host) => `'${host}'`).join(', ')})`;

const num = (value: unknown) => Number(value ?? 0) || 0;

const SESSION_ENTRY = analyticsHosts
  .map((host) => `$entry_current_url LIKE '${site.protocol}//${host}/%'`)
  .join(' OR ');

export async function getSiteStats(): Promise<SiteStats> {
  if (!process.env.POSTHOG_PERSONAL_API_KEY || !process.env.POSTHOG_PROJECT_ID) return EMPTY_STATS;

  try {
    const [months, people, weeks, countries, sessions] = await Promise.all([
      hogql(
        `SELECT formatDateTime(toStartOfMonth(timestamp), '%Y-%m') AS m, count() FROM events WHERE ${PAGEVIEW} GROUP BY m ORDER BY m`,
      ),
      hogql(`SELECT count(DISTINCT person_id) FROM events WHERE ${PAGEVIEW}`),
      hogql(
        `SELECT formatDateTime(toStartOfWeek(timestamp, 1), '%Y-%m-%d') AS w, count(DISTINCT person_id) FROM events WHERE ${PAGEVIEW} AND timestamp > now() - INTERVAL 7 WEEK GROUP BY w ORDER BY w`,
      ),
      hogql(
        `SELECT properties.$geoip_country_code AS c, count(DISTINCT person_id) AS n FROM events WHERE ${PAGEVIEW} AND c IS NOT NULL GROUP BY c ORDER BY n DESC LIMIT 3`,
      ),
      hogql(`SELECT avg($session_duration) FROM sessions WHERE ${SESSION_ENTRY}`),
    ]);

    let running = 0;
    const totals = months.map(([month, count]) => {
      running += num(count);
      return { month: String(month), total: running };
    });

    return {
      live: true,
      pageViews: { total: running, months: totals },
      visitors: {
        total: num(people[0]?.[0]),
        weeks: weeks.map(([week, count]) => ({ week: String(week), people: num(count) })),
        countries: countries.map(([code]) => String(code)),
      },
      avgVisitSeconds: num(sessions[0]?.[0]),
    };
  } catch {
    return EMPTY_STATS;
  }
}
