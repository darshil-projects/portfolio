'use client';

import { Area, AreaChart } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import { ChartBaseline } from '@/components/blocks/footer/chart-baseline';

const config = {
  total: { label: 'Page views', color: 'var(--foreground-subtle)' },
} satisfies ChartConfig;

const month = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

// Running total of page views, month by month: a thin line over a fill
// that fades out toward the baseline. A line needs two months to draw.
export function PageViewsChart({ data }: { data: { month: string; total: number }[] }) {
  if (data.length < 2) return <ChartBaseline />;

  return (
    <ChartContainer config={config} className="aspect-auto h-20 w-full">
      <AreaChart data={data} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id="page-views-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--foreground-ghost)" stopOpacity={0.35} />
            <stop offset="100%" stopColor="var(--foreground-ghost)" stopOpacity={0} />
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
          type="linear"
          stroke="var(--color-total)"
          strokeWidth={1.5}
          fill="url(#page-views-fill)"
          fillOpacity={1}
          isAnimationActive={false}
          activeDot={{ r: 3, fill: 'var(--foreground-muted)', strokeWidth: 0 }}
        />
      </AreaChart>
    </ChartContainer>
  );
}
