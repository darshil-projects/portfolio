// What a stat chart draws before there is anything to plot: the bare
// baseline, so the cell keeps its shape and nothing pretends to be data.
export function ChartBaseline() {
  return <span className="block h-px w-full bg-border" />;
}
