// Tokens for the share cards. Satori can't read CSS variables or oklch,
// so the light theme's tokens from globals.css are copied here as sRGB,
// under the same role names. Keep them in step with `:root`.

export const OG_COLOR = {
  background: '#ffffff', //      --background          oklch(1 0 0)
  strong: '#000000', //          --foreground-strong   oklch(0.04 0 0)
  subtle: '#6f6f6f', //          --foreground-subtle   oklch(0.54 0 0)
  ghost: '#9e9e9e', //           --foreground-ghost    oklch(0.7 0 0)
  borderStrong: '#d6d6d6', //    --border-strong       oklch(0 0 0 / 16%), on white
  imageOutline: 'rgba(0, 0, 0, 0.1)', // better-ui's image outline, light
} as const;

// Three sizes, each with a whole-pixel line box so every edge lands on a
// pixel: name 32/40 and role 24/24 stack to the avatar's 64; a post's
// title is display 48/54.
export const OG_TYPE = {
  display: { fontSize: 48, lineHeight: '54px', letterSpacing: '-0.025em' },
  name: { fontSize: 32, lineHeight: '40px', letterSpacing: '-0.015em' },
  role: { fontSize: 24, lineHeight: '24px', letterSpacing: '-0.01em' },
} as const;

// Geometry on an 8px grid. Dotted rails sit RAIL in from every edge (the
// same frame as Oravity's cards); content starts INSET inside them. My
// name sits at the top; a painting runs along the bottom rail, as wide as
// the frame, fading up into white. A page card says nothing else, so its
// painting is tall (starts at y 198, name row ends at 160). A post card
// adds its title under the name, so its painting is the short band: a
// two-line title ends at y 306 and the band starts at 310, still fully
// transparent there.
export const OG_SIZE = { width: 1200, height: 630 };
export const RAIL = 48;
export const DOT = { size: 2, period: 8 } as const;
export const INSET = 48;

const ART_WIDTH = OG_SIZE.width - RAIL * 2;
export const ART = {
  tall: { width: ART_WIDTH, height: 384 },
  short: { width: ART_WIDTH, height: 272 },
} as const;
export const TEXT = {
  left: RAIL + INSET,
  top: RAIL + INSET,
  width: OG_SIZE.width - (RAIL + INSET) * 2,
} as const;

// Spacing: between groups at least twice the space within one.
export const SPACE = {
  group: 32, // name row to a post's title
  name: 16, //  avatar to name, name to crumb
} as const;

/** The illustrated avatar beside my name: the name row's height. */
export const AVATAR_SIZE = 64;
