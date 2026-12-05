import type { Theme } from '@/lib/theme';

const SHADES = ['palette-dot-light', 'palette-dot-base', 'palette-dot-deep'] as const;

// A theme as three dots: its page color lightened, as is, and deepened
// (globals.css, .palette). Same mark on the trigger and in the menu.
export function ThemePalette({ theme }: { theme: Theme }) {
  return (
    <span aria-hidden data-swatch={theme} className="palette flex items-center gap-0.5">
      {SHADES.map((shade) => (
        <span key={shade} className={`size-2.5 rounded-full ${shade}`} />
      ))}
    </span>
  );
}
