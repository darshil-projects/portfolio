// Tokens for the share cards. Satori can't read CSS variables or oklch,
// so the light theme's tokens from globals.css are copied here as sRGB,
// under the same role names. Keep them in step with `:root`.

export const OG_COLOR = {
  background: '#ffffff', //  --background          oklch(1 0 0)
  strong: '#000000', //      --foreground-strong   oklch(0.04 0 0)
  foreground: '#121212', //  --foreground          oklch(0.18 0 0)
  muted: '#525252', //       --foreground-muted    oklch(0.439 0 0)
  subtle: '#6f6f6f', //      --foreground-subtle   oklch(0.54 0 0)
  ghost: '#9e9e9e', //       --foreground-ghost    oklch(0.7 0 0)
  border: 'rgba(0, 0, 0, 0.09)', //       --border
  borderSubtle: 'rgba(0, 0, 0, 0.05)', // --border-subtle
  brand: '145, 59, 230', //  --brand  oklch(0.56 0.24 302), as r, g, b for alpha
} as const;

/** A hairline in the page's ink at `alpha`. */
export const ink = (alpha: number) => `rgba(0, 0, 0, ${alpha})`;

// Three sizes, each with its line-height and tracking, like the site's
// type scale. Display follows --text-heading-xl's leading and tracking;
// everything else is one label size.
export const OG_TYPE = {
  display: { fontSize: 72, lineHeight: 1.1, letterSpacing: '-0.022em' },
  displayLong: { fontSize: 56, lineHeight: 1.1, letterSpacing: '-0.022em' },
  label: { fontSize: 26, lineHeight: 1.3, letterSpacing: '0' },
} as const;

/** Titles past this length step down to `displayLong`. */
export const LONG_TITLE = 32;

// Geometry. The card is 1200×630; a hairline frame sits FRAME in from every
// edge, and the grid behind the portrait runs on CELL squares from it.
export const OG_SIZE = { width: 1200, height: 630 };
export const FRAME = 56;
export const CELL = 56;

// Spacing on one 8px step: between groups at least twice the space within.
export const SPACE = {
  inset: 48, //   frame to content
  group: 64, //   name row to headline
  within: 32, //  headline to chips
  chip: 10, //    between chips
  portrait: 24, // text column to the portrait's shoulders
} as const;

// Where the portrait stands and how far its grid and glow reach.
export const PORTRAIT = { size: 480, right: 32, bottom: -4 } as const;
export const GLOW = { x: 948, y: 330, rx: 270, ry: 250 } as const;
