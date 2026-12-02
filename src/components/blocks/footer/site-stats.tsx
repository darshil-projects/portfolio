import { IconClock, IconEye, IconUsers } from '@tabler/icons-react';
import { NumberTicker } from '@/components/blocks/footer/number-ticker';
import { PageViewsChart } from '@/components/blocks/footer/page-views-chart';
import { StatCell } from '@/components/blocks/footer/stat-cell';
import { VisitLength } from '@/components/blocks/footer/visit-length';
import { VisitorsChart } from '@/components/blocks/footer/visitors-chart';
import { getSiteStats } from '@/lib/analytics';

// How the site is read, in one panel of three cells split by hairlines:
// page views, visitors and the length of a visit. Numbers come from PostHog
// (lib/analytics.ts). The status beside the heading says whether they are
// live or not connected yet, so empty cells never read as a real zero.
export async function SiteStats() {
  const stats = await getSiteStats();

  return (
    <section aria-labelledby="stats-heading" className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <h2 id="stats-heading" className="section-label">
          By the numbers
        </h2>
        <span className="stat-status flex h-6 items-center gap-1.5 rounded-full px-2.5 text-caption text-foreground-subtle">
          <span
            aria-hidden
            className={`size-1.5 rounded-full ${stats.live ? 'live-dot bg-success' : 'bg-foreground-ghost'}`}
          />
          {stats.live ? 'Live from PostHog' : 'Not connected'}
        </span>
      </div>

      <div className="stats-panel grid divide-y divide-border-subtle overflow-hidden rounded-[20px] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <StatCell
          icon={IconEye}
          label="Page views"
          note="Since launch"
          value={<NumberTicker value={stats.pageViews.total} format="compact" />}
        >
          <PageViewsChart data={stats.pageViews.months} />
        </StatCell>
        <StatCell
          icon={IconUsers}
          label="Visitors"
          note="Unique people"
          value={<NumberTicker value={stats.visitors.total} format="compact" />}
          aside={
            stats.visitors.countries.length > 0 && (
              <ul aria-label="Top countries" className="flex pb-1.5">
                {stats.visitors.countries.map((code) => (
                  <li
                    key={code}
                    className="stat-chip -ms-1.5 grid size-7 place-items-center rounded-full font-mono text-[10px] text-foreground-muted first:ms-0"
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
          icon={IconClock}
          label="Avg. visit"
          note="Per session"
          value={<NumberTicker value={stats.avgVisitSeconds} format="duration" />}
        >
          <VisitLength seconds={stats.avgVisitSeconds} />
        </StatCell>
      </div>
    </section>
  );
}
