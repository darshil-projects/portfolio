// The one mark the site uses: a tiny page on a raised tile. Every card
// follows the same grammar, top to bottom, so a list of them reads as a
// set and only one thing changes from tile to tile:
//
//   1. a title line   scaffold, quiet tone, the same on every tile
//   2. a panel        the soft surface holding the motif, always 3:2
//   3. text lines     scaffold, quiet tone, the same on every tile
//
// The motif is the only difference and the only strong mark: one flat
// glyph of where the tile leads, in a single tone. The scaffold stays
// quiet so the eye lands on it.
//
// The tile (52×64) sits beside list rows and inside project cards. A
// hovered row or card lifts and tilts it (globals.css, .sketch-tile).

const CARD = {
  tile: 'flex h-16 w-[52px] flex-col gap-1.5 rounded-[10px] px-2 pt-2.5',
  title: 'h-[3px] w-2/5',
  panel: 'h-6 rounded-[3px] bg-background-hover p-px',
  lines: ['w-full', 'w-3/5'],
};

// Motifs share one 30×20 canvas (the panel's 3:2) and one tone, set by
// the glyph's text color. Shapes stay at least 3 units thick so they hold
// up at the panel's small size. Outlines use a non-scaling 1px stroke.
const outline = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1,
  vectorEffect: 'non-scaling-stroke',
} as const;

const MOTIFS = {
  // Writing: indented lines of code.
  post: (
    <>
      <rect x="5" y="4" width="14" height="3" rx="1.5" />
      <rect x="9" y="8.5" width="14" height="3" rx="1.5" />
      <rect x="5" y="13" width="9" height="3" rx="1.5" />
    </>
  ),
  // Interwave: a support chat, one message each way.
  interwave: (
    <>
      <rect x="4" y="4" width="15" height="5" rx="2.5" />
      <rect x="11" y="11" width="15" height="5" rx="2.5" />
    </>
  ),
  // Root: an agent at its prompt, cursor waiting.
  root: (
    <>
      <rect x="5" y="8.5" width="13" height="3" rx="1.5" />
      <rect x="20.5" y="6.5" width="3.5" height="7" rx="1" />
    </>
  ),
  // Oravity: a frame selected on a design canvas.
  oravity: (
    <>
      <rect x="8" y="5" width="14" height="10" {...outline} />
      {[
        [6.5, 3.5],
        [20.5, 3.5],
        [6.5, 13.5],
        [20.5, 13.5],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="3" height="3" />
      ))}
    </>
  ),
  // Oravity Store: a grid of products.
  'oravity-store': (
    <>
      <rect x="6" y="3" width="8" height="6" rx="1" />
      <rect x="16" y="3" width="8" height="6" rx="1" />
      <rect x="6" y="11" width="8" height="6" rx="1" />
      <rect x="16" y="11" width="8" height="6" rx="1" />
    </>
  ),
  // Home: the profile header, photo beside name and role.
  home: (
    <>
      <circle cx="9" cy="10" r="4" />
      <rect x="15" y="6.5" width="10" height="3" rx="1.5" />
      <rect x="15" y="11" width="6" height="3" rx="1.5" />
    </>
  ),
  // Projects: the cards, side by side.
  projects: (
    <>
      <rect x="5" y="4" width="9" height="12" rx="1" />
      <rect x="16" y="4" width="9" height="12" rx="1" />
    </>
  ),
  // Writing index: a list, each row led by its own tile.
  writing: (
    <>
      <rect x="5" y="3.5" width="4" height="5" rx="1" />
      <rect x="11" y="4.5" width="14" height="3" rx="1.5" />
      <rect x="5" y="11.5" width="4" height="5" rx="1" />
      <rect x="11" y="12.5" width="10" height="3" rx="1.5" />
    </>
  ),
  // Contact: a field and its send button.
  contact: (
    <>
      <rect x="4.5" y="6.5" width="14" height="7" rx="2" {...outline} />
      <rect x="20" y="6" width="6" height="8" rx="2" />
    </>
  ),
} satisfies Record<string, React.ReactNode>;

export type Motif = keyof typeof MOTIFS;

function Glyph({ motif }: { motif: Motif }) {
  return (
    <svg viewBox="0 0 30 20" fill="currentColor" className="block size-full text-foreground-ghost">
      {MOTIFS[motif]}
    </svg>
  );
}

export function SketchTile({ motif }: { motif: Motif }) {
  return (
    <span aria-hidden className={`sketch-tile icon-tile shrink-0 overflow-hidden ${CARD.tile}`}>
      <span className={`shrink-0 rounded-full bg-border-strong ${CARD.title}`} />
      <span className={`block shrink-0 ${CARD.panel}`}>
        <Glyph motif={motif} />
      </span>
      {CARD.lines.map((width) => (
        <span key={width} className={`h-0.5 shrink-0 rounded-full bg-border-strong ${width}`} />
      ))}
    </span>
  );
}
