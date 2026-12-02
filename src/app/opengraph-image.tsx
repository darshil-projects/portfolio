import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/components/blocks/og-image';
import { PAGES } from '@/lib/pages';
import { SITE } from '@/lib/site';

export const alt = `${SITE.name}, ${SITE.role}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: SITE.role,
    title: SITE.name,
    description: PAGES.home.description,
  });
}
