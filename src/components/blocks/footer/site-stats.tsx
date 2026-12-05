import { NumberTicker } from '@/components/blocks/footer/number-ticker';
import { PageViewsChart } from '@/components/blocks/footer/page-views-chart';
import { StatCell } from '@/components/blocks/footer/stat-cell';
import { VisitLength } from '@/components/blocks/footer/visit-length';
import { VisitorsChart } from '@/components/blocks/footer/visitors-chart';
import { getSiteStats } from '@/lib/analytics';

// How the site is read, in one panel of three cells split by hairlines:
// page views, visitors and the length of a visit. Numbers come from PostHog
// (lib/analytics.ts). The status beside the heading says whether they are
// live or not connected yet. Not connected, every number is an em dash and
// every chart a placeholder, so an empty cell never reads as a real zero.
export async function SiteStats() {
  const stats = await getSiteStats();
  const { live } = stats;

  const value = (n: number, format: 'compact' | 'duration') =>
    live ? <NumberTicker value={n} format={format} /> : <Pending />;

  return (
    <section aria-labelledby="stats-heading" className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <h2 id="stats-heading" className="section-label">
          By the numbers
        </h2>
        <span
          data-live={live || undefined}
          className="stat-status flex h-6 items-center gap-2 rounded-full text-caption text-foreground-subtle"
        >
          <span
            aria-hidden
            className={`stat-status-dot size-1.5 rounded-full ${live ? 'live-dot' : ''}`}
          />
          {live ? 'Live from PostHog' : 'Not connected'}
        </span>
      </div>

      <div
        data-live={live || undefined}
        className="stats-panel grid divide-y divide-border-subtle overflow-hidden rounded-panel sm:grid-cols-3 sm:divide-x sm:divide-y-0"
      >
        <StatCell
          label="Page views"
          note="Since launch"
          value={value(stats.pageViews.total, 'compact')}
        >
          <PageViewsChart data={stats.pageViews.months} />
        </StatCell>
        <StatCell
          label="Visitors"
          note="Unique people"
          value={value(stats.visitors.total, 'compact')}
          aside={
            stats.visitors.countries.length > 0 && (
              <ul aria-label="Top countries" className="flex">
                {stats.visitors.countries.map((code) => (
                  <li
                    key={code}
                    className="stat-chip -ms-1.5 grid size-7 place-items-center rounded-full font-mono text-label tracking-normal text-foreground-muted first:ms-0"
                  >
                    {code}
                  </li>
                ))}
              </ul>
            )
          }
        >
          <VisitorsChart data={stats.visitors.weeks} />
        </StatCell>
        <StatCell
          label="Avg. visit"
          note="Per session"
          value={value(stats.avgVisitSeconds, 'duration')}
        >
          <VisitLength seconds={stats.avgVisitSeconds} />
        </StatCell>
      </div>
    </section>
  );
}

// A number that isn't there yet: an em dash in the faintest ink, read out
// as "no data" so a screen reader never hears a dash.
function Pending() {
  return (
    <>
      <span aria-hidden className="text-foreground-ghost">
        —
      </span>
      <span className="sr-only">No data</span>
    </>
  );
}
