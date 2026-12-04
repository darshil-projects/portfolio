'use client';

import { Bar, BarChart, Cell } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import { ChartBaseline } from '@/components/blocks/footer/chart-baseline';

const config = {
  people: { label: 'Visitors', color: 'var(--background-hover)' },
} satisfies ChartConfig;

const day = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });

// Unique visitors for each of the last seven weeks. This week stands out.
export function VisitorsChart({ data }: { data: { week: string; people: number }[] }) {
  if (data.length === 0) return <ChartBaseline />;

  return (
    <ChartContainer config={config} className="aspect-auto h-20 w-full">
      <BarChart data={data} margin={{ top: 0, right: 0, bottom: 0, left: 0 }} barCategoryGap={5}>
        <ChartTooltip
          cursor={false}
          content={
            <ChartTooltipContent
              hideIndicator
              labelFormatter={(_, items) => {
                const key = items?.[0]?.payload?.week as string | undefined;
                return key ? `Week of ${day.format(new Date(key))}` : '';
              }}
            />
          }
        />
        <Bar dataKey="people" radius={5} isAnimationActive={false}>
          {data.map((entry, i) => (
            <Cell
              key={entry.week}
              fill={i === data.length - 1 ? 'var(--foreground-subtle)' : 'var(--color-people)'}
            />
          ))}
        </Bar>
      </BarChart>
    </ChartContainer>
  );
}
