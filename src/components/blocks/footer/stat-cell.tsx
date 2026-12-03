type StatCellProps = {
  label: string;
  note: string;
  value: React.ReactNode;
  aside?: React.ReactNode;
  children: React.ReactNode;
};

// One cell of the stats panel: label and a short note on top, a small
// picture of the number in the middle, then the number, with room beside
// it for a detail. The number is the strongest text in the cell, so the
// eye lands there first; the picture is decoration.
export function StatCell({ label, note, value, aside, children }: StatCellProps) {
  return (
    <div className="stat-cell flex flex-col gap-5 p-5">
      <div className="flex items-center justify-between gap-3">
        <span className="text-body-sm text-foreground-secondary">{label}</span>
        <span className="text-caption text-foreground-subtle">{note}</span>
      </div>
      <div aria-hidden className="flex h-20 flex-col justify-end">
        {children}
      </div>
      <div className="flex items-end justify-between gap-3">
        <p className="text-heading-md font-normal text-foreground-strong">{value}</p>
        {aside}
      </div>
    </div>
  );
}
