const MARKS = [1, 2, 3, 4, 5];

// Average visit on a five-minute line: a mark for each minute, filled up to
// the average, with the filled part of the line drawn in.
export function VisitLength({ seconds }: { seconds: number }) {
  const minutes = seconds / 60;
  const filled = Math.min(minutes / 5, 1) * 100;

  return (
    <div className="flex flex-col gap-2.5 pb-1">
      <div className="relative flex h-2 items-center justify-between">
        <span className="absolute inset-x-0 h-px bg-border" />
        <span
          className="absolute left-0 h-px bg-foreground-ghost"
          style={{ width: `${filled}%` }}
        />
        <span className="relative size-1.5 rounded-full bg-foreground-ghost" />
        {MARKS.map((mark) => (
          <span
            key={mark}
            className={`relative size-2 rounded-full ${mark <= minutes ? 'bg-foreground-muted' : 'bg-border-strong'}`}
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
