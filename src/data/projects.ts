import { GITHUB_HANDLE, PROJECT_LINKS } from '@/data/site';

/** A mark in public/icons, black on transparent. `scale` evens out
 *  marks drawn edge to edge against ones with padding in the file. */
export interface ProjectMark {
  src: string;
  scale?: number;
}

const MARKS = {
  interwave: { src: '/icons/interwave.png' },
  root: { src: '/icons/root.png' },
  oravity: { src: '/icons/oravity.png', scale: 0.82 },
} satisfies Record<string, ProjectMark>;

/** Home splits projects into the ones I build and the ones I run. */
export type ProjectGroup = 'built' | 'run';

export type ProjectStage = 'Building' | 'Live';

/** The two wallpapers in public/images/wallpapers. Each card picks one and a crop. */
export type Wallpaper = 'dusk' | 'dawn';

export interface ProjectBrief {
  label: 'Problem' | 'Approach' | 'Status';
  text: string;
}

/** What the browser window on a /projects card shows: a screenshot of the
 *  live site, or a repo social card for projects without a site yet. */
export type ProjectPreview =
  | { kind: 'site'; src: string }
  | {
      kind: 'repo';
      /** "owner/name" on GitHub */
      repo: string;
      /** Shown when the GitHub API doesn't answer */
      description: string;
    };

export type ProjectId = 'interwave' | 'root' | 'oravity' | 'oravity-store';

export interface Project {
  /** Stable key, in-page anchor on /projects, and which sketch marks it */
  id: ProjectId;
  name: string;
  /** Logo on the /projects showcase and share-card chips. Oravity Store shares Oravity's. */
  mark: ProjectMark;
  href: string;
  group: ProjectGroup;
  /** The short line on home and in the 404 list. */
  tagline: string;
  stage: ProjectStage;
  wallpaper: Wallpaper;
  /** CSS object-position, so cards sharing a wallpaper show different parts of it */
  crop: string;
  preview: ProjectPreview;
  brief: ProjectBrief[];
}

// Every project, in home and /projects order. Taglines and the Interwave
// and Root briefs come from the old site; Oravity and Oravity Store carry no
// problem line until Darshil writes one. Wallpapers alternate in a
// checkerboard across the 2×2 grid on /projects.
export const PROJECTS: Project[] = [
  {
    id: 'interwave',
    name: 'Interwave',
    mark: MARKS.interwave,
    href: PROJECT_LINKS.interwave,
    group: 'built',
    tagline: 'The open-source Intercom. For developers.',
    stage: 'Building',
    wallpaper: 'dawn',
    crop: '50% 40%',
    preview: {
      kind: 'repo',
      repo: `${GITHUB_HANDLE}/interwave`,
      description: 'The open-source Intercom. Built for developers. Free to self-host.',
    },
    brief: [
      {
        label: 'Problem',
        text: 'Intercom’s pricing doesn’t scale down, and its AI costs extra on top. There’s no MCP server, and the interface gets in the way.',
      },
      {
        label: 'Approach',
        text: 'Open-source customer support you host yourself. It ships with MCP, an SDK, and AI trained on your product, in an interface held to Linear’s standard.',
      },
      {
        label: 'Status',
        text: 'The architecture is done: Postgres underneath, deployable with one command, and MCP and SDK ready. Features are going in now.',
      },
    ],
  },
  {
    id: 'root',
    name: 'Root',
    mark: MARKS.root,
    href: PROJECT_LINKS.root,
    group: 'built',
    tagline: 'OS-level AI agent. Local. Offline\u00a0by\u00a0default. Yours.',
    stage: 'Building',
    wallpaper: 'dusk',
    crop: '45% 55%',
    preview: {
      kind: 'repo',
      repo: `${GITHUB_HANDLE}/root`,
      description:
        'Root is an OS-level autonomous AI agent. Local. Offline\u00a0by\u00a0default. Yours completely.',
    },
    brief: [
      {
        label: 'Problem',
        text: 'Every AI assistant forgets you when you close the tab. It doesn’t know your work, your context, or how you think.',
      },
      {
        label: 'Approach',
        text: 'Root lives on your computer and works offline by default. It carries out tasks, remembers what matters, and learns from your feedback. A separate Rust security layer checks, sandboxes, and signs every action, so it only does what you’ve allowed.',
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
    group: 'run',
    tagline: 'Design and dev studio for founders and startups.',
    stage: 'Live',
    wallpaper: 'dusk',
    crop: '70% 25%',
    preview: { kind: 'site', src: '/images/screenshots/oravity.png' },
    brief: [
      {
        label: 'Approach',
        text: 'A studio where I design and build products for founders, startups, and developers. Most of what ships from it goes into Oravity Store.',
      },
      { label: 'Status', text: `Live at ${displayUrl(PROJECT_LINKS.oravity)}.` },
    ],
  },
  {
    id: 'oravity-store',
    name: 'Oravity Store',
    mark: MARKS.oravity,
    href: PROJECT_LINKS.oravityStore,
    group: 'run',
    tagline: 'The product library for founders. Just deploy.',
    stage: 'Live',
    wallpaper: 'dawn',
    crop: '30% 75%',
    preview: { kind: 'site', src: '/images/screenshots/oravity-store.png' },
    brief: [
      {
        label: 'Approach',
        text: 'A library of ready-to-deploy products. Buy one, host it, and move on.',
      },
      { label: 'Status', text: `Live at ${displayUrl(PROJECT_LINKS.oravityStore)}.` },
    ],
  },
];

export const projectsIn = (group: ProjectGroup) =>
  PROJECTS.filter((project) => project.group === group);

/** Where a project's preview points, as the address bar shows it. */
export function previewUrl({ href, preview }: Pick<Project, 'href' | 'preview'>): string {
  return preview.kind === 'repo' ? `github.com/${preview.repo}` : displayUrl(href);
}

// "https://store.oravity.io/" → "store.oravity.io"
function displayUrl(url: string): string {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}
