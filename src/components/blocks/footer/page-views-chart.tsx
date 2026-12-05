'use client';

import { Area, AreaChart } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import { ChartPlaceholder } from '@/components/blocks/footer/chart-placeholder';

const config = {
  total: { label: 'Page views', color: 'var(--foreground-muted)' },
} satisfies ChartConfig;

const month = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

// Running total of page views, month by month: a smooth line over a fill
// that fades out before it reaches the baseline. A line needs two months.
export function PageViewsChart({ data }: { data: { month: string; total: number }[] }) {
  if (data.length < 2) return <ChartPlaceholder />;

  return (
    <ChartContainer config={config} className="aspect-auto h-full w-full">
      <AreaChart data={data} margin={{ top: 4, right: 2, bottom: 0, left: 2 }}>
        <defs>
          <linearGradient id="page-views-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-total)" stopOpacity={0.14} />
            <stop offset="100%" stopColor="var(--color-total)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <ChartTooltip
          cursor={false}
          content={
            <ChartTooltipContent
              hideIndicator
              labelFormatter={(_, items) => {
                const key = items?.[0]?.payload?.month as string | undefined;
                return key ? month.format(new Date(`${key}-01`)) : '';
              }}
            />
          }
        />
        <Area
          dataKey="total"
          type="monotone"
          stroke="var(--color-total)"
          strokeWidth={1.5}
          strokeLinecap="round"
          fill="url(#page-views-fill)"
          fillOpacity={1}
          isAnimationActive={false}
          activeDot={{
            r: 3.5,
            fill: 'var(--foreground-strong)',
            stroke: 'var(--background)',
            strokeWidth: 2,
          }}
        />
      </AreaChart>
    </ChartContainer>
  );
}
