import { PAGES } from '@/data/pages';
import { SITE } from '@/data/site';
import { pageOgImage } from '@/lib/seo/og-image';

export { contentType, size } from '@/lib/seo/og-image';
export const alt = `${SITE.name}, ${SITE.role}`;
export default pageOgImage(PAGES.home);
