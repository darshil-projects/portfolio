import {
  CELL,
  FRAME,
  GLOW,
  LONG_TITLE,
  OG_COLOR,
  OG_SIZE,
  OG_TYPE,
  PORTRAIT,
  SPACE,
  ink,
} from '@/lib/seo/og/tokens';

// The pieces a share card is built from, back to front. Satori lays out
// with flexbox only and draws a radial gradient with a seam at its box
// edge, so fades here are per line or a blurred shadow instead.

/* Background --------------------------------------------------------------- */

const cells = (from: number, to: number) =>
  Array.from({ length: Math.floor((to - from) / CELL) + 1 }, (_, i) => from + i * CELL);

/** A grid line's peak opacity, falling to 0 at `reach` from the portrait. */
const fade = (distance: number, reach: number) =>
  +(0.07 * Math.max(0, 1 - Math.abs(distance) / reach)).toFixed(3);

const xs = cells(FRAME, OG_SIZE.width - FRAME).filter((x) => Math.abs(x - GLOW.x) < GLOW.rx);
const ys = cells(FRAME, OG_SIZE.height - FRAME).filter((y) => Math.abs(y - GLOW.y) < GLOW.ry);

/** Graph paper behind the portrait, on the frame's cells, fading from it. */
export function Grid() {
  return (
    <>
      {xs.map((x) => (
        <div
          key={`x${x}`}
          style={{
            position: 'absolute',
            left: x,
            top: FRAME,
            width: 1,
            height: OG_SIZE.height - FRAME * 2,
            backgroundImage: `linear-gradient(to bottom, ${ink(0)}, ${ink(fade(x - GLOW.x, GLOW.rx))} 50%, ${ink(0)})`,
          }}
        />
      ))}
      {ys.map((y) => (
        <div
          key={`y${y}`}
          style={{
            position: 'absolute',
            top: y,
            left: GLOW.x - GLOW.rx,
            width: GLOW.rx * 2,
            height: 1,
            backgroundImage: `linear-gradient(to right, ${ink(0)}, ${ink(fade(y - GLOW.y, GLOW.ry))} 50%, ${ink(0)})`,
          }}
        />
      ))}
    </>
  );
}

/** The one touch of brand: a faint violet wash behind the head. */
export function Glow() {
  return (
    <div
      style={{
        position: 'absolute',
        left: GLOW.x - 80,
        top: GLOW.y - 110,
        width: 160,
        height: 220,
        borderRadius: 999,
        background: `rgba(${OG_COLOR.brand}, 0.05)`,
        boxShadow: `0 0 120px 70px rgba(${OG_COLOR.brand}, 0.045)`,
      }}
    />
  );
}

/** A hairline frame, edge to edge, with registration marks where it crosses. */
export function Frame() {
  const right = OG_SIZE.width - FRAME;
  const bottom = OG_SIZE.height - FRAME;
  return (
    <>
      {[FRAME, bottom].map((y) => (
        <div
          key={`h${y}`}
          style={{
            position: 'absolute',
            left: 0,
            top: y,
            width: '100%',
            height: 1,
            background: OG_COLOR.borderSubtle,
          }}
        />
      ))}
      {[FRAME, right].map((x) => (
        <div
          key={`v${x}`}
          style={{
            position: 'absolute',
            top: 0,
            left: x,
            width: 1,
            height: '100%',
            background: OG_COLOR.borderSubtle,
          }}
        />
      ))}
      {[FRAME, right].flatMap((x) =>
        [FRAME, bottom].map((y) => (
          <div
            key={`m${x}-${y}`}
            style={{
              display: 'flex',
              position: 'absolute',
              left: x - 7,
              top: y - 7,
              width: 15,
              height: 15,
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 7,
                top: 0,
                width: 1,
                height: 15,
                background: OG_COLOR.ghost,
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 7,
                width: 15,
                height: 1,
                background: OG_COLOR.ghost,
              }}
            />
          </div>
        )),
      )}
    </>
  );
}

/** My line portrait, standing on the card's bottom edge, over the frame. */
export function Portrait({ src }: { src: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img>
    <img
      src={src}
      alt=""
      width={PORTRAIT.size}
      height={PORTRAIT.size}
      style={{ position: 'absolute', right: PORTRAIT.right, bottom: PORTRAIT.bottom }}
    />
  );
}

/* Content ----------------------------------------------------------------- */

/** My name, then where the card sits ("Projects", a post's date). */
export function NameRow({ crumb, name }: { crumb?: string; name: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, ...OG_TYPE.label }}>
      <div style={{ color: OG_COLOR.foreground }}>{name}</div>
      {crumb ? <div style={{ color: OG_COLOR.ghost }}>/</div> : null}
      {crumb ? <div style={{ color: OG_COLOR.subtle }}>{crumb}</div> : null}
    </div>
  );
}

/** The one big line: ink fading to muted, so the eye starts at the top. */
export function Headline({ children }: { children: string }) {
  // A one-letter word ("I", "a") never ends a line on its own.
  const text = children.replace(/ (\w) /g, ' $1 ');
  return (
    <div
      style={{
        marginTop: SPACE.group,
        ...(children.length > LONG_TITLE ? OG_TYPE.displayLong : OG_TYPE.display),
        color: 'transparent',
        backgroundImage: `linear-gradient(180deg, ${OG_COLOR.strong} 30%, ${OG_COLOR.muted} 115%)`,
        backgroundClip: 'text',
        textWrap: 'balance',
        paddingBottom: 4,
      }}
    >
      {text}
    </div>
  );
}

const MARK_HEIGHT = 20;

/** One real thing behind the headline: a project, a link, a tag. */
export function Chip({
  label,
  mark,
}: {
  label: string;
  mark?: { src: string; width: number; height: number };
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        height: 52,
        padding: mark ? '0 20px 0 16px' : '0 20px',
        borderRadius: 999,
        border: `1px solid ${OG_COLOR.border}`,
        background: OG_COLOR.background,
        boxShadow: `0 1px 2px ${ink(0.04)}, 0 4px 12px -4px ${ink(0.06)}`,
        color: OG_COLOR.foreground,
        ...OG_TYPE.label,
      }}
    >
      {mark ? (
        // eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img>
        <img
          src={mark.src}
          alt=""
          width={(MARK_HEIGHT * mark.width) / mark.height}
          height={MARK_HEIGHT}
        />
      ) : null}
      {label}
    </div>
  );
}
