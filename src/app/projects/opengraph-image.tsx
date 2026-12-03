import { PAGES } from '@/data/pages';
import { ogAlt, pageOgImage } from '@/lib/seo/og-image';

export { contentType, size } from '@/lib/seo/og-image';
export const alt = ogAlt(PAGES.projects);
export default pageOgImage(PAGES.projects);
