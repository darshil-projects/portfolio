// Every indexable page, with the title and description search engines and
// share cards show. Page metadata, Open Graph images, the sitemap and
// llms.txt all read from here, so a new page is one entry.

export interface PageInfo {
  path: string;
  /** Shown before " – Darshil Patel" in the tab. Home uses the site default. */
  title: string;
  description: string;
}

export const PAGES = {
  home: {
    path: '/',
    title: 'Home',
    description:
      'I’m Darshil Patel, an AI engineer. I run Oravity, a design and dev studio, and I’m building Interwave, an open-source Intercom, and Root, a private AI agent.',
  },
  projects: {
    path: '/projects',
    title: 'Projects',
    description:
      'Interwave, Root, Oravity and Oravity Store: what each one is for, how it works and where it stands.',
  },
  writing: {
    path: '/writing',
    title: 'Writing',
    description: 'Things I figured out and wrote down, one idea per post.',
  },
  contact: {
    path: '/contact',
    title: 'Contact',
    description: 'Book a call, hire Oravity for a project or send me a message. I read every one.',
  },
} as const satisfies Record<string, PageInfo>;

export const FEED_PATH = '/writing/feed.xml';
