import { PAGES } from '@/data/pages';
import { ogAlt, pageOgImage } from '@/lib/seo/og-image';

export { contentType, size } from '@/lib/seo/og-image';
export const alt = ogAlt(PAGES.contact);
export default pageOgImage(PAGES.contact);
