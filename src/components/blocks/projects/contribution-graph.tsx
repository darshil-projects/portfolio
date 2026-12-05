'use client';

import { useState } from 'react';
import type { ContributionCalendar, ContributionDay } from '@/lib/github';

const LEVELS = ['bg-graph-0', 'bg-graph-1', 'bg-graph-2', 'bg-graph-3', 'bg-graph-4'] as const;

const monthFormat = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' });
const dayFormat = new Intl.DateTimeFormat('en', { month: 'long', day: 'numeric', timeZone: 'UTC' });
const countFormat = new Intl.NumberFormat('en');
const plural = new Intl.PluralRules('en');

const toDate = (iso: string) => new Date(`${iso}T00:00:00Z`);

function describeDay({ date, count }: ContributionDay) {
  const day = dayFormat.format(toDate(date));
  if (count === 0) return `No contributions on ${day}`;
  return plural.select(count) === 'one'
    ? `1 contribution on ${day}`
    : `${countFormat.format(count)} contributions on ${day}`;
}

function describeYear(total: number) {
  return plural.select(total) === 'one'
    ? '1 contribution in the last year'
    : `${countFormat.format(total)} contributions in the last year`;
}

// A month label goes over the first week that starts in a new month, unless
// it would crowd the previous label (or run off the end).
function monthLabels(weeks: ContributionCalendar['weeks']) {
  const labels: { column: number; text: string }[] = [];
  let lastMonth = -1;
  weeks.forEach((week, column) => {
    const first = week.find((day) => day !== null);
    if (!first) return;
    const month = toDate(first.date).getUTCMonth();
    if (month === lastMonth) return;
    lastMonth = month;
    const previous = labels.at(-1);
    if (column > weeks.length - 3) return;
    if (previous && column - previous.column < 3) labels.pop();
    labels.push({ column, text: monthFormat.format(toDate(first.date)) });
  });
  return labels;
}

// The contribution calendar: one column per week, Sunday at the top.
// Cells rise in week by week on load. Hovering the grid dims every day but
// the one under the pointer, which grows and is named in the line below,
// instantly, since hover is too frequent to animate text; otherwise that
// line holds the year's total. Motion lives in globals.css. Screen readers
// get the total from the figure's label. On narrow screens the year
// scrolls sideways and opens on the latest week.
export function ContributionGraph({ calendar }: { calendar: ContributionCalendar }) {
  const { weeks, total } = calendar;
  const [hovered, setHovered] = useState<ContributionDay | null>(null);
  const columns = { gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` };

  function handlePointerOver(event: React.PointerEvent<HTMLDivElement>) {
    const cell = (event.target as HTMLElement).closest<HTMLElement>('[data-week]');
    if (!cell) return setHovered(null);
    setHovered(weeks[Number(cell.dataset.week)]?.[Number(cell.dataset.day)] ?? null);
  }

  return (
    <figure className="flex flex-col gap-3">
      <div dir="rtl" className="graph-scroll overflow-x-auto">
        <div
          dir="ltr"
          role="img"
          aria-label={`${describeYear(total)} on GitHub`}
          className="flex min-w-[34rem] flex-col gap-1.5"
        >
          <div
            aria-hidden
            className="graph-months grid text-caption text-foreground-subtle"
            style={columns}
          >
            {monthLabels(weeks).map(({ column, text }) => (
              <span
                key={column}
                className="whitespace-nowrap"
                style={{ gridColumn: `${column + 1} / span 3` }}
              >
                {text}
              </span>
            ))}
          </div>

          <div
            aria-hidden
            className="graph-grid grid grid-flow-col grid-rows-7 gap-[3px]"
            style={columns}
            onPointerOver={handlePointerOver}
            onPointerLeave={() => setHovered(null)}
          >
            {weeks.flatMap((week, w) =>
              Array.from({ length: 7 }, (_, d) => {
                const day = week[d];
                return day ? (
                  <span
                    key={day.date}
                    data-week={w}
                    data-day={d}
                    style={{ '--w': w, '--d': d } as React.CSSProperties}
                    className={`graph-cell aspect-square rounded-xs ${LEVELS[day.level] ?? LEVELS[0]}`}
                  />
                ) : (
                  <span key={`empty-${w}-${d}`} />
                );
              }),
            )}
          </div>
        </div>
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-caption text-foreground-subtle">
        <span className="text-foreground-muted tabular-nums">
          {hovered ? describeDay(hovered) : describeYear(total)}
        </span>
        <span aria-hidden className="flex shrink-0 items-center gap-1.5">
          Less
          <span className="flex gap-[3px]">
            {LEVELS.map((level) => (
              <span key={level} className={`size-2.5 rounded-xs ${level}`} />
            ))}
          </span>
          More
        </span>
      </figcaption>
    </figure>
  );
}
