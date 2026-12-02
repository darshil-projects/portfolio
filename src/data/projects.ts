import { PROJECT_LINKS } from '@/lib/site';

/** A mark in public/images, black on transparent. `scale` evens out
 *  marks drawn edge to edge against ones with padding in the file. */
export interface ProjectMark {
  src: string;
  scale?: number;
}

const MARKS = {
  interwave: { src: '/images/interwave.png' },
  root: { src: '/images/root.png' },
  oravity: { src: '/images/oravity.png', scale: 0.82 },
} satisfies Record<string, ProjectMark>;

export interface ProjectItem {
  name: string;
  /** Mark shown in the icon tile. Oravity Store shares Oravity's. */
  mark: ProjectMark;
  description: string;
  href: string;
}

// Products I build. Short lines, carried over from the old portfolio.
export const BUILT: ProjectItem[] = [
  {
    name: 'Interwave',
    mark: MARKS.interwave,
    description: 'The open-source Intercom. For developers.',
    href: PROJECT_LINKS.interwave,
  },
  {
    name: 'Root',
    mark: MARKS.root,
    description: 'OS-level AI agent. Local. Offline. Yours.',
    href: PROJECT_LINKS.root,
  },
];

// The studio and its store.
export const RUN: ProjectItem[] = [
  {
    name: 'Oravity',
    mark: MARKS.oravity,
    description: 'Design and dev studio for founders and startups.',
    href: PROJECT_LINKS.oravity,
  },
  {
    name: 'Oravity Store',
    mark: MARKS.oravity,
    description: 'The product library for founders. Just deploy.',
    href: PROJECT_LINKS.oravityStore,
  },
];

// ─── /projects ──────────────────────────────────────────────────────────────

export type ProjectStage = 'Building' | 'Live';

/** The two wallpapers in public/images. Each card picks one and a crop. */
export type Wallpaper = 'dusk' | 'dawn';

export interface ProjectBrief {
  label: 'Problem' | 'Approach' | 'Status';
  text: string;
}

export type ProjectPreview =
  | { kind: 'site'; url: string; src: string }
  | { kind: 'repo'; url: string; repo: string; description: string };

export interface ProjectDetail {
  /** Stable key and in-page anchor */
  id: string;
  name: string;
  mark: ProjectMark;
  href: string;
  stage: ProjectStage;
  wallpaper: Wallpaper;
  /** CSS object-position, so cards sharing a wallpaper show different parts of it */
  crop: string;
  /** What the browser window on the wallpaper shows: a screenshot of the
   *  live site, or a repo social card for projects without a site yet. */
  preview: ProjectPreview;
  brief: ProjectBrief[];
}

// The four projects on /projects. Wallpapers alternate in a checkerboard
// across the 2×2 grid. Interwave and Root briefs come from the old site;
// Oravity and Oravity Store carry no problem line until Darshil writes one.
export const PROJECTS: ProjectDetail[] = [
  {
    id: 'interwave',
    name: 'Interwave',
    mark: MARKS.interwave,
    href: PROJECT_LINKS.interwave,
    stage: 'Building',
    wallpaper: 'dawn',
    preview: {
      kind: 'repo',
      url: 'github.com/darshilptl/interwave',
      repo: 'darshilptl/interwave',
      description: 'The open-source Intercom. Built for developers. Free to self-host.',
    },
    crop: '50% 40%',
    brief: [
      {
        label: 'Problem',
        text: 'Intercom’s pricing doesn’t scale down, and its AI costs extra on top. There’s no MCP server, and the interface gets in the way.',
      },
      {
        label: 'Approach',
        text: 'Open-source customer support you host yourself. It ships with MCP, an SDK and AI trained on your product, in an interface held to Linear’s standard.',
      },
      {
        label: 'Status',
        text: 'The architecture is done: Postgres underneath, deployable with one command, MCP and SDK ready. Features are going in now.',
      },
    ],
  },
  {
    id: 'root',
    name: 'Root',
    mark: MARKS.root,
    href: PROJECT_LINKS.root,
    stage: 'Building',
    wallpaper: 'dusk',
    preview: {
      kind: 'repo',
      url: 'github.com/darshilptl/root',
      repo: 'darshilptl/root',
      description:
        'Root is an OS-level autonomous AI agent. Local. Offline-first. Yours completely.',
    },
    crop: '45% 55%',
    brief: [
      {
        label: 'Problem',
        text: 'Every AI assistant forgets you when you close the tab. It doesn’t know your work, your context or how you think.',
      },
      {
        label: 'Approach',
        text: 'Root lives on your computer and works offline by default. It carries out tasks, remembers what matters and learns from your feedback. A separate Rust security layer checks, sandboxes and signs every action, so it only does what you’ve allowed.',
      },
      {
        label: 'Status',
        text: 'The spec is complete, with layers 0 to 9 designed end to end and the local inference engine defined. Implementation is underway.',
      },
    ],
  },
  {
    id: 'oravity',
    name: 'Oravity',
    mark: MARKS.oravity,
    href: PROJECT_LINKS.oravity,
    stage: 'Live',
    wallpaper: 'dusk',
    preview: { kind: 'site', url: 'oravity.com', src: '/images/oravity-site.png' },
    crop: '70% 25%',
    brief: [
      {
        label: 'Approach',
        text: 'A studio where I design and build products for founders, startups and developers. Most of what ships from it goes into Oravity Store.',
      },
      { label: 'Status', text: 'Live at oravity.com.' },
    ],
  },
  {
    id: 'oravity-store',
    name: 'Oravity Store',
    mark: MARKS.oravity,
    href: PROJECT_LINKS.oravityStore,
    stage: 'Live',
    wallpaper: 'dawn',
    preview: { kind: 'site', url: 'store.oravity.com', src: '/images/oravity-store-site.png' },
    crop: '30% 75%',
    brief: [
      {
        label: 'Approach',
        text: 'A library of ready-to-deploy products. Buy one, host it and move on.',
      },
      { label: 'Status', text: 'Live at store.oravity.com.' },
    ],
  },
];
