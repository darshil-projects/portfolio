// Every page on the site, once. Metadata, Open Graph images, the sitemap,
// llms.txt, the navbar, the footer, each page's header and the 404 list all
// read from here, so a new page is one entry.

export interface PageInfo {
  path: string;
  /** Shown before " – Darshil Patel" in the tab, and as the link label. */
  title: string;
  /** For search results and share previews: one short line, under ~100 characters. */
  description: string;
}

export interface SitePage extends PageInfo {
  /** The one line under the page's h1, reused by the 404 list. */
  tagline: string;
}

export const PAGES = {
  home: {
    path: '/',
    title: 'Home',
    tagline: 'Who I am and what I’m building.',
    description: 'AI engineer building a private AI agent and an open-source Intercom alternative.',
  },
  projects: {
    path: '/projects',
    title: 'Projects',
    tagline: 'Built in public. Judged by what ships.',
    description:
      'What I build and run: an open-source Intercom, a private AI agent, and a design studio.',
  },
  writing: {
    path: '/writing',
    title: 'Writing',
    tagline: 'Some things I figured out. Worth writing down.',
    description: 'Notes on AI, design, and building software. One idea per post.',
  },
  contact: {
    path: '/contact',
    title: 'Contact',
    tagline: 'Have something worth building? I read every message.',
    description: 'Book a call or send a message about a role or a project. I read every one.',
  },
} as const satisfies Record<string, SitePage>;

export type PageKey = keyof typeof PAGES;

/** The 404 page. Kept out of PAGES so the sitemap and llms.txt skip it. */
export const NOT_FOUND = {
  title: 'Page not found',
  description: 'Nothing lives at this address.',
} as const;

/** Pages in the navbar, the footer and the 404 list, in that order. */
export const NAV: readonly PageKey[] = ['home', 'projects', 'writing', 'contact'];

export const FEED_PATH = `${PAGES.writing.path}/feed.xml`;

export const postPath = (slug: string) => `${PAGES.writing.path}/${slug}`;

// Home matches only itself; every other page also matches the pages under
// it, so Writing stays current on a post.
export function isCurrentPath(pathname: string, path: string): boolean {
  return path === '/' ? pathname === '/' : pathname === path || pathname.startsWith(`${path}/`);
}
