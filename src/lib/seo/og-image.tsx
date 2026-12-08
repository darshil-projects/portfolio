import { ImageResponse } from 'next/og';
import { avatarPhoto } from '@/lib/seo/og/assets';
import { AvatarCrop } from '@/lib/seo/og/parts';
import { OG_SIZE } from '@/lib/seo/og/tokens';

// Everything a route's opengraph-image.tsx, icon.tsx or apple-icon.tsx
// imports. The share card itself lives in seo/og/: tokens, assets, parts,
// the card layout and each page's copy.

export { ogAlt, pageOgImage, postOgImage } from '@/lib/seo/og/cards';

// Every share card's size and type. Route files re-export these.
export const size = OG_SIZE;
export const contentType = 'image/png';

/** The favicon and Apple touch icon: my photo, cropped to head and shoulders. */
export async function renderAvatarIcon(size: number, radius: number) {
  const avatarSrc = await avatarPhoto;
  return new ImageResponse(<AvatarCrop src={avatarSrc} size={size} radius={radius} />, {
    width: size,
    height: size,
  });
}
