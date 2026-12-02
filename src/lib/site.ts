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

export const SOCIAL = {
  x: 'https://x.com/darshilverse',
  xHandle: '@darshilverse',
  peerlist: 'https://peerlist.io/darshilpatel',
  linkedin: 'https://www.linkedin.com/in/darshil-patel-42307a257/',
  github: 'https://github.com/darshilptl',
} as const;

export const PROJECT_LINKS = {
  oravity: 'https://oravity.io',
  oravityStore: 'https://store.oravity.io',
  interwave: 'https://interwave.app',
  root: 'https://github.com/darshilptl/root',
  interwaveSource: 'https://github.com/darshilptl/interwave',
} as const;

// The GitHub account whose contribution graph /projects shows.
export const GITHUB_HANDLE = 'darshilptl';

// Cal.com event behind "Book a call" on /contact. The embed opens it in a
// modal; the url is the fallback when the embed can't load.
export const BOOKING = {
  namespace: 'hire-me-as-a-freelancer',
  calLink: 'darshilpatelwork/hire-me-as-a-freelancer',
  url: 'https://cal.com/darshilpatelwork/hire-me-as-a-freelancer',
} as const;
