import { ImageResponse } from 'next/og';
import { avatarPhoto } from '@/lib/seo/og/assets';
import { OG_SIZE } from '@/lib/seo/og/tokens';

// Everything a route's opengraph-image.tsx, icon.tsx or apple-icon.tsx
// imports. The share card itself lives in seo/og/: tokens, assets, parts,
// the card layout and each page's copy.

export { renderOgImage } from '@/lib/seo/og/card';
export { ogAlt, pageOgImage } from '@/lib/seo/og/cards';

// Every share card's size and type. Route files re-export these.
export const size = OG_SIZE;
export const contentType = 'image/png';

// The favicon and Apple touch icon. avatar.jpg (768×1024) is a full-length
// photo, which turns to a blur at 16–32px, so the icons crop to head and
// shoulders. CROP is that square in the photo's own pixels.
const PHOTO = { width: 768, height: 1024 };
const CROP = { x: 235, y: 385, side: 290 };

export async function renderAvatarIcon(size: number, radius: number) {
  const avatarSrc = await avatarPhoto;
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
