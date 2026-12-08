/* eslint-disable @next/next/no-img-element -- Satori renders plain <img> */
import { AVATAR_SIZE, DOT, OG_COLOR, OG_SIZE, OG_TYPE, SPACE } from '@/lib/seo/og/tokens';

// The pieces a share card is built from. Satori lays out with flexbox only,
// drops tiled gradients and needs display:flex on every multi-child div.

/* Frame -------------------------------------------------------------------- */

/** A dotted rail across the card, drawn dot by dot on the 8px period. */
export function Rail({ axis, offset }: { axis: 'x' | 'y'; offset: number }) {
  const vertical = axis === 'y';
  const length = vertical ? OG_SIZE.height : OG_SIZE.width;
  return (
    <div
      style={{
        position: 'absolute',
        display: 'flex',
        flexDirection: vertical ? 'column' : 'row',
        gap: DOT.period - DOT.size,
        ...(vertical
          ? { left: offset - DOT.size / 2, top: DOT.period / 2 }
          : { top: offset - DOT.size / 2, left: DOT.period / 2 }),
      }}
    >
      {Array.from({ length: Math.floor(length / DOT.period) }, (_, i) => (
        <div
          key={i}
          style={{
            width: DOT.size,
            height: DOT.size,
            borderRadius: DOT.size,
            background: OG_COLOR.borderStrong,
          }}
        />
      ))}
    </div>
  );
}

const MARK = 15;

/** A small cross where two rails meet, like registration marks on a print sheet. */
export function Mark({ x, y }: { x: number; y: number }) {
  const line = { position: 'absolute', background: OG_COLOR.ghost } as const;
  const mid = (MARK - 1) / 2;
  return (
    <div
      style={{
        position: 'absolute',
        display: 'flex',
        left: x - mid,
        top: y - mid,
        width: MARK,
        height: MARK,
      }}
    >
      <div style={{ ...line, left: mid, top: 0, width: 1, height: MARK }} />
      <div style={{ ...line, top: mid, left: 0, width: MARK, height: 1 }} />
    </div>
  );
}

/* Photo -------------------------------------------------------------------- */

// avatar.jpg (768×1024) is a full-length photo, which turns to a blur at
// icon size, so small renders crop to head and shoulders. CROP is that
// square in the photo's own pixels.
const PHOTO = { width: 768, height: 1024 };
const CROP = { x: 235, y: 385, side: 290 };

/** My photo cropped to a square of `size`, rounded by `radius`. */
export function AvatarCrop({ src, size, radius }: { src: string; size: number; radius: number }) {
  const scale = size / CROP.side;
  return (
    <div
      style={{
        width: size,
        height: size,
        display: 'flex',
        position: 'relative',
        overflow: 'hidden',
        borderRadius: radius,
      }}
    >
      <img
        src={src}
        alt=""
        width={PHOTO.width * scale}
        height={PHOTO.height * scale}
        style={{ position: 'absolute', left: -CROP.x * scale, top: -CROP.y * scale }}
      />
    </div>
  );
}

/* Content ------------------------------------------------------------------ */

/** My illustrated avatar, round, with the 1px image outline drawn inside it. */
function Avatar({ src }: { src: string }) {
  return (
    <div style={{ display: 'flex', position: 'relative', width: AVATAR_SIZE, height: AVATAR_SIZE }}>
      <img
        src={src}
        alt=""
        width={AVATAR_SIZE}
        height={AVATAR_SIZE}
        style={{ borderRadius: AVATAR_SIZE }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: AVATAR_SIZE,
          boxShadow: `inset 0 0 0 1px ${OG_COLOR.imageOutline}`,
        }}
      />
    </div>
  );
}

/** My avatar, then my name (and where the card sits: "Projects") over my role. */
export function NameRow({
  avatar,
  name,
  role,
  crumb,
}: {
  avatar: string;
  name: string;
  role: string;
  crumb?: string;
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: SPACE.name }}>
      <Avatar src={avatar} />
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', gap: SPACE.name, ...OG_TYPE.name }}>
          <div style={{ color: OG_COLOR.strong }}>{name}</div>
          {crumb ? <div style={{ color: OG_COLOR.ghost }}>/</div> : null}
          {crumb ? <div style={{ color: OG_COLOR.subtle }}>{crumb}</div> : null}
        </div>
        <div style={{ color: OG_COLOR.subtle, ...OG_TYPE.role }}>{role}</div>
      </div>
    </div>
  );
}

// A one-letter word ("I", "a") never ends a line on its own.
const keepShortWords = (text: string) => text.replace(/ (\w) /g, ' $1\u00a0');

/** A post's title, wrapped balanced. */
export function Title({ text }: { text: string }) {
  return (
    <div
      style={{
        display: 'flex',
        color: OG_COLOR.strong,
        textWrap: 'balance',
        ...OG_TYPE.display,
      }}
    >
      {keepShortWords(text)}
    </div>
  );
}
