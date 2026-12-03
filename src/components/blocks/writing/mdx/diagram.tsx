import { DiagramReveal } from '@/components/blocks/writing/mdx/diagram-reveal';

// Primitives for the inline diagrams in posts. Every color is a site token
// (globals.css, .diagram), so diagrams follow the theme. Boxes are 56px
// tall with a name over a mono label, the label colored like code in
// VS Code (a path reads as a string, a host as a type). Lines are straight
// and orthogonal, starting from a small dot and ending in an open arrow.
// `step` orders the entrance; `accent` marks the one or two focal elements.

export type Tone = 'string' | 'type' | 'keyword' | 'function';

type BoxProps = {
  x: number;
  y: number;
  w: number;
  name: string;
  sub: string;
  tone?: Tone;
  step: number;
  accent?: boolean;
};

const at = (step: number) => ({ '--i': step }) as React.CSSProperties;

export function Box({ x, y, w, name, sub, tone, step, accent = false }: BoxProps) {
  return (
    <g className="dg-item" style={at(step)}>
      <rect
        x={x}
        y={y}
        width={w}
        height={56}
        rx={10}
        className={accent ? 'dg-box dg-box-accent' : 'dg-box'}
      />
      <text x={x + 14} y={y + 24} className="dg-name">
        {name}
      </text>
      <text x={x + 14} y={y + 42} className={tone ? `dg-sub dg-tone-${tone}` : 'dg-sub'}>
        {sub}
      </text>
    </g>
  );
}

// A column label written as a code comment: "// remote host".
export function Comment({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <text x={x} y={y} className="dg-comment">
      {`// ${children}`}
    </text>
  );
}

export function Zone({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <rect x={x} y={y} width={w} height={h} rx={12} className="dg-zone dg-item" style={at(0)} />
  );
}

export function Wire({
  d,
  step,
  id,
  accent = false,
}: {
  d: string;
  step: number;
  id: string;
  accent?: boolean;
}) {
  const [, sx, sy] = d.match(/^M\s*([\d.]+)\s+([\d.]+)/) ?? [];
  return (
    <g>
      <circle
        cx={sx}
        cy={sy}
        r={2.5}
        className={accent ? 'dg-dot dg-dot-accent dg-item' : 'dg-dot dg-item'}
        style={at(step)}
      />
      <path
        d={d}
        pathLength={1}
        markerEnd={`url(#${id}-arrow${accent ? '-accent' : ''})`}
        className={accent ? 'dg-wire dg-wire-accent' : 'dg-wire'}
        style={at(step)}
      />
    </g>
  );
}

// Arrowheads, plain and accent, one set per diagram so ids never collide.
function Defs({ id }: { id: string }) {
  return (
    <defs>
      {(['', '-accent'] as const).map((variant) => (
        <marker
          key={variant}
          id={`${id}-arrow${variant}`}
          viewBox="0 0 8 8"
          refX={7}
          refY={4}
          markerWidth={8}
          markerHeight={8}
          orient="auto"
        >
          <path
            d="M1.5 1.5 L7 4 L1.5 6.5"
            className={variant ? 'dg-arrowhead dg-wire-accent' : 'dg-arrowhead'}
          />
        </marker>
      ))}
    </defs>
  );
}

type DiagramProps = {
  id: string;
  title: string;
  desc: string;
  width: number;
  height: number;
  caption: string;
  children: React.ReactNode;
};

export function Diagram({ id, title, desc, width, height, caption, children }: DiagramProps) {
  return (
    <figure className="diagram">
      <DiagramReveal>
        <svg
          viewBox={`-4 -4 ${width + 8} ${height + 8}`}
          role="img"
          aria-labelledby={`${id}-title ${id}-desc`}
          style={{ minWidth: width * 0.85 }}
          className="block w-full"
        >
          <title id={`${id}-title`}>{title}</title>
          <desc id={`${id}-desc`}>{desc}</desc>
          <Defs id={id} />
          {children}
        </svg>
      </DiagramReveal>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
