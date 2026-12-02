import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { SITE } from '@/lib/site';

// The share card every route's opengraph-image.tsx renders: avatar and host
// on top, then an eyebrow, the title and the description. Rendered once at
// build time, in the default dark theme.
//
// Satori can't read CSS variables or oklch, so the dark tokens from
// globals.css are copied here as sRGB. Keep them in step with `.dark`.
const DARK = {
  background: '#040404', // --background            oklch(0.105 0 0)
  strong: '#ebebeb', //     --foreground-strong     oklch(0.94 0 0)
  muted: '#8f8f8f', //      --foreground-muted      oklch(0.65 0 0)
  outline: 'rgba(255, 255, 255, 0.10)', // --image-outline
} as const;

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = 'image/png';

// Satori takes ttf/otf, not woff2, so the card carries a static Inter Medium
// (the site's top weight). Both reads happen once per build.
const interMedium = readFile(path.join(process.cwd(), 'src/fonts/Inter-Medium.ttf'));
const avatar = readFile(path.join(process.cwd(), 'public/images/avatar.jpg')).then(
  (file) => `data:image/jpeg;base64,${file.toString('base64')}`,
);

const host = new URL(SITE.url).host;

interface OgCardProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export async function renderOgImage({ eyebrow, title, description }: OgCardProps) {
  const [font, avatarSrc] = await Promise.all([interMedium, avatar]);
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        background: DARK.background,
        fontFamily: 'Inter',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img> */}
        <img
          src={avatarSrc}
          alt=""
          width={72}
          height={72}
          style={{
            borderRadius: 18,
            objectFit: 'cover',
            border: `1px solid ${DARK.outline}`,
          }}
        />
        <div style={{ fontSize: 26, color: DARK.muted }}>{host}</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ fontSize: 26, color: DARK.muted }}>{eyebrow}</div>
        <div
          style={{
            fontSize: title.length > 40 ? 60 : 72,
            lineHeight: 1.1,
            letterSpacing: '-0.025em',
            color: DARK.strong,
            textWrap: 'balance',
          }}
        >
          {title}
        </div>
        {description ? (
          <div
            style={{
              display: 'block',
              fontSize: 28,
              lineHeight: 1.45,
              color: DARK.muted,
              maxWidth: 1000,
              lineClamp: 3,
            }}
          >
            {description}
          </div>
        ) : null}
      </div>
    </div>,
    {
      ...OG_SIZE,
      fonts: [{ name: 'Inter', data: font, weight: 500, style: 'normal' }],
    },
  );
}

// The favicon and Apple touch icon. avatar.jpg (768×1024) is a full-length
// photo, which turns to a blur at 16–32px, so the icons crop to head and
// shoulders. CROP is that square in the photo's own pixels.
const PHOTO = { width: 768, height: 1024 };
const CROP = { x: 235, y: 385, side: 290 };

export async function renderAvatarIcon(size: number, radius: number) {
  const avatarSrc = await avatar;
  const scale = size / CROP.side;
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        position: 'relative',
        overflow: 'hidden',
        borderRadius: radius,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img> */}
      <img
        src={avatarSrc}
        alt=""
        width={PHOTO.width * scale}
        height={PHOTO.height * scale}
        style={{ position: 'absolute', left: -CROP.x * scale, top: -CROP.y * scale }}
      />
    </div>,
    { width: size, height: size },
  );
}
