const LIGHTS = ['bg-traffic-close', 'bg-traffic-minimize', 'bg-traffic-zoom'] as const;

// Section divider: three window-control dots, centered in the column.
export function SectionDivider() {
  return (
    <div role="separator" className="flex items-center justify-center gap-1.5">
      {LIGHTS.map((color) => (
        <span
          key={color}
          className={`size-2 rounded-full shadow-[inset_0_0_0_0.5px_var(--traffic-edge)] ${color}`}
        />
      ))}
    </div>
  );
}
