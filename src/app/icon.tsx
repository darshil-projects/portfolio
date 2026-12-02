import { renderAvatarIcon } from '@/components/blocks/og-image';

// 48px multiples are what Google asks for in search results.
export const size = { width: 96, height: 96 };
export const contentType = 'image/png';

export default function Icon() {
  return renderAvatarIcon(size.width, 22);
}
