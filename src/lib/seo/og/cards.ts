import { PAGES, type PageKey, type SitePage } from '@/data/pages';
import { SITE } from '@/data/site';
import type { PostMeta } from '@/lib/posts';
import { renderOgImage, type OgCard } from '@/lib/seo/og/card';

// What each share card shows: my name, where it sits, and a painting.
// Paintings from Darshil, dithered into the card's bottom band: 1104×384
// for pages, 1104×272 under a post's title.
const art = (name: string) => `/images/illustrations/share-${name}.png`;

const CARDS: Record<PageKey, OgCard> = {
  home: { art: art('home') },
  projects: { crumb: PAGES.projects.title, art: art('projects') },
  writing: { crumb: PAGES.writing.title, art: art('writing') },
  contact: { crumb: PAGES.contact.title, art: art('contact') },
};

// A page's share card, for the 3-line opengraph-image.tsx in its route:
//   export { size, contentType } from '@/lib/seo/og-image';
//   export const alt = ogAlt(PAGES.x);
//   export default pageOgImage(PAGES.x);
export const ogAlt = (page: SitePage) => `${page.title} – ${SITE.name}`;
export const pageOgImage = (page: SitePage) =>
  function Image() {
    const key = (Object.keys(PAGES) as PageKey[]).find((k) => PAGES[k].path === page.path)!;
    return renderOgImage(CARDS[key]);
  };

// A post's card: its title. The link preview shows the summary under it.
export const postOgImage = ({ title }: PostMeta) =>
  renderOgImage({ crumb: PAGES.writing.title, title, art: art('post') });
