import { PAGES, type PageKey, type SitePage } from '@/data/pages';
import { PROJECTS } from '@/data/projects';
import { LOGOS, SITE } from '@/data/site';
import { renderOgImage, type OgCard, type OgChip } from '@/lib/seo/og/card';

// What each page's share card says. Headlines are the pages' own lines;
// home's comes from the about text ("People call me a design engineer, an
// AI engineer, and sometimes both"), AI engineer first.

// Oravity Store shares Oravity's mark and sits under it, so the card names
// the three marks: one row that stays clear of the platform's title label.
const projectChips: OgChip[] = PROJECTS.filter(({ id }) => id !== 'oravity-store').map(
  ({ name, mark }) => ({
    label: name,
    mark: { src: mark.src, width: 1, height: 1 }, // project marks are square
  }),
);

const CARDS: Record<PageKey, OgCard> = {
  home: { title: 'AI engineer. Design engineer. Sometimes both.' },
  projects: { crumb: PAGES.projects.title, title: PAGES.projects.tagline, chips: projectChips },
  writing: { crumb: PAGES.writing.title, title: PAGES.writing.tagline },
  contact: {
    crumb: PAGES.contact.title,
    title: PAGES.contact.tagline,
    chips: [{ label: 'Book a call', mark: LOGOS.booking }, { label: SITE.email }],
  },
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
