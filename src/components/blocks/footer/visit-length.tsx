const MARKS = [1, 2, 3, 4, 5];

// Average visit on a five-minute line: a mark for each minute, filled up to
// the average, with the filled part of the line drawn in ink. With no
// average yet it is just the empty scale.
export function VisitLength({ seconds }: { seconds: number }) {
  const minutes = seconds / 60;
  const filled = Math.min(minutes / 5, 1) * 100;

  return (
    <div className="flex h-full flex-col justify-end gap-2.5">
      <div className="relative flex h-2 items-center justify-between">
        <span className="absolute inset-x-0 h-px bg-border" />
        <span
          className="absolute start-0 h-px bg-foreground-muted"
          style={{ width: `${filled}%` }}
        />
        <span
          className={`relative size-1.5 rounded-full ${seconds > 0 ? 'bg-foreground-muted' : 'bg-border-strong'}`}
        />
        {MARKS.map((mark) => (
          <span
            key={mark}
            className={`relative size-1.5 rounded-full ${mark <= minutes ? 'bg-foreground-muted' : 'bg-border-strong'}`}
          />
        ))}
      </div>
      <div className="flex justify-between text-caption text-foreground-subtle tabular-nums">
        <span>0</span>
        <span>5 min</span>
      </div>
    </div>
  );
}
