type StatCellProps = {
  label: string;
  note: string;
  value: React.ReactNode;
  aside?: React.ReactNode;
  children: React.ReactNode;
};

// One cell of the stats panel, read top to bottom: what it counts, the
// number, then a small picture of it. The label and its note share a line,
// the number sits right under them so the eye lands on it second, and the
// chart rests on the cell's floor as decoration.
export function StatCell({ label, note, value, aside, children }: StatCellProps) {
  return (
    <div className="stat-cell flex flex-col gap-6 p-5">
      <div className="flex flex-col gap-1.5">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-body-sm text-foreground-secondary">{label}</span>
          <span className="text-caption text-foreground-subtle">{note}</span>
        </div>
        <div className="flex min-h-9 items-center justify-between gap-3">
          <p className="stat-value text-heading-md font-normal text-foreground-strong">{value}</p>
          {aside}
        </div>
      </div>
      <div aria-hidden className="mt-auto h-16">
        {children}
      </div>
    </div>
  );
}
