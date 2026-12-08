// Facts about the site and its owner. Components read from here, so a
// changed handle or URL is a one-line edit.

export const SITE = {
  // Production origin, no trailing slash. Canonicals, the sitemap, share
  // cards and analytics all build on it, so it must be a host that serves the
  // site. Order: an explicit NEXT_PUBLIC_SITE_URL, then the production domain
  // Vercel reports for this project, then the custom domain.
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL &&
      `https://${process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL}`) ||
    'https://pateldarshil.me'
  ).replace(/\/$/, ''),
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

/** A screenshot in public/images/screenshots, shown whole at its own shape.
 *  Update width and height with the file. */
export interface Screenshot {
  src: string;
  width: number;
  height: number;
}

// What hovering each social link on home shows: my profile on that site.
export const SOCIAL_PREVIEWS = {
  x: { src: '/images/screenshots/x.png', width: 746, height: 461 },
  peerlist: { src: '/images/screenshots/peerlist.png', width: 743, height: 403 },
  linkedin: { src: '/images/screenshots/linkedin.png', width: 911, height: 441 },
  github: { src: '/images/screenshots/github.png', width: 1431, height: 751 },
} satisfies Record<string, Screenshot>;

export const PROJECT_LINKS = {
  oravity: 'https://oravity.vercel.app',
  oravityStore: 'https://store.oravity.vercel.app',
  interwave: `https://github.com/${GITHUB_HANDLE}/interwave`,
  root: `https://github.com/${GITHUB_HANDLE}/root`,
} as const;

// Cal.com event behind "Book a call" on /contact. The embed opens it in a
// modal; the url is the fallback when the embed can't load.
export const BOOKING = {
  namespace: 'hire-me-as-a-freelancer',
  calLink: 'darshilpatelwork/hire-me-as-a-freelancer',
  url: 'https://cal.com/darshilpatelwork/hire-me-as-a-freelancer',
} as const;

// My photo: the navbar, the favicon, the share cards and structured data.
export const AVATAR = '/images/profile/Darshil.png';

// My illustrated avatar (Darshil's drawing), cropped to head and shoulders,
// for the share cards. 160×160.
export const AVATAR_ILLUSTRATION = '/images/profile/avatar-illustration.jpg';
