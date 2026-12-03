// Facts about the site and its owner. Components read from here, so a
// changed handle or URL is a one-line edit.

export const SITE = {
  // Production origin, no trailing slash. Set NEXT_PUBLIC_SITE_URL on preview
  // deploys so canonicals, the sitemap and share cards point at that host.
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://pateldarshil.me').replace(/\/$/, ''),
  name: 'Darshil Patel',
  role: 'AI Engineer',
  // One line about me in the third person, for search engines, answer
  // engines and llms.txt. Facts only, taken from the home page.
  summary:
    'AI engineer who runs Oravity, a design and dev studio, and is building Interwave, an open-source alternative to Intercom, and Root, a private AI agent that works offline by default.',
  email: 'hello@oravity.com',
  locale: 'en_US',
  language: 'en',
} as const;

// The GitHub account behind the profile link, the project repos and the
// contribution graph on /projects.
export const GITHUB_HANDLE = 'darshilptl';

export const SOCIAL = {
  x: 'https://x.com/darshilverse',
  xHandle: '@darshilverse',
  peerlist: 'https://peerlist.io/darshilpatel',
  linkedin: 'https://www.linkedin.com/in/darshil-patel-42307a257/',
  github: `https://github.com/${GITHUB_HANDLE}`,
} as const;

export const PROJECT_LINKS = {
  oravity: 'https://oravity.io',
  oravityStore: 'https://store.oravity.io',
  interwave: 'https://interwave.app',
  root: `https://github.com/${GITHUB_HANDLE}/root`,
  interwaveSource: `https://github.com/${GITHUB_HANDLE}/interwave`,
} as const;

/** A third-party logo in public/icons, used as is. `mono` marks are black
 *  and invert in dark mode; the rest keep their brand colors. */
export interface Logo {
  src: string;
  width: number;
  height: number;
  mono?: boolean;
}

// Service logos. The share cards use the booking mark; the rest are kept
// for when a page shows these services again.
// Files come from Darshil, unedited apart from Peerlist's trimmed canvas.
export const LOGOS = {
  x: { src: '/icons/x.svg', width: 50, height: 45, mono: true },
  peerlist: { src: '/icons/peerlist.png', width: 256, height: 256 },
  linkedin: { src: '/icons/linkedin.png', width: 400, height: 400 },
  github: { src: '/icons/github.svg', width: 98, height: 96, mono: true },
  email: { src: '/icons/gmail.svg', width: 800, height: 636 },
  booking: { src: '/icons/cal-com.svg', width: 213, height: 44, mono: true },
} satisfies Record<string, Logo>;

// Cal.com event behind "Book a call" on /contact. The embed opens it in a
// modal; the url is the fallback when the embed can't load.
export const BOOKING = {
  namespace: 'hire-me-as-a-freelancer',
  calLink: 'darshilpatelwork/hire-me-as-a-freelancer',
  url: 'https://cal.com/darshilpatelwork/hire-me-as-a-freelancer',
} as const;

// My photo: the navbar, the favicon and structured data.
export const AVATAR = '/images/profile/avatar.jpg';

// My line portrait (Darshil's illustration), black ink on transparent,
// for the share cards.
export const AVATAR_LINE = '/images/profile/avatar-line.png';
