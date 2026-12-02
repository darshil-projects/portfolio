import { renderAvatarIcon } from '@/components/blocks/og-image';

// iOS rounds the corners itself, so the square stays square.
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return renderAvatarIcon(size.width, 0);
}
