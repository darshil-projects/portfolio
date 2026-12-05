const SLOTS = 7;

// What a stat chart draws before there is anything to plot: a row of flat
// slots on the cell's floor. The chart keeps its place, so the cell keeps
// its shape, but nothing in it reads as data.
export function ChartPlaceholder() {
  return (
    <div className="flex h-full items-end gap-1.5">
      {Array.from({ length: SLOTS }, (_, i) => (
        <span key={i} className="h-1 flex-1 rounded-full bg-background-hover" />
      ))}
    </div>
  );
}
