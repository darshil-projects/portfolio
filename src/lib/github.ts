import { GITHUB_HANDLE } from '@/data/site';

export interface ContributionDay {
  /** ISO date, YYYY-MM-DD */
  date: string;
  count: number;
  /** GitHub's own 0–4 intensity bucket */
  level: number;
}

export interface ContributionCalendar {
  total: number;
  /** Week columns, Sunday first. Days before the first date are null. */
  weeks: (ContributionDay | null)[][];
}

const DAY_CELL = /<td\b[^>]*\bdata-date="([\d-]+)"[^>]*>/g;
const TOOLTIP = /<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g;
const attr = (tag: string, name: string) => tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];

// GitHub's public contribution calendar for the last year, the same HTML the
// profile page loads. No token needed. Fetched at build and refreshed once a
// day. Returns null when GitHub is unreachable or the markup changes, and
// the page then links to the profile instead of drawing a graph.
export async function getContributions(): Promise<ContributionCalendar | null> {
  try {
    const response = await fetch(`https://github.com/users/${GITHUB_HANDLE}/contributions`, {
      next: { revalidate: 86_400 },
      signal: AbortSignal.timeout(8_000),
    });
    if (!response.ok) return null;
    return parseCalendar(await response.text());
  } catch {
    return null;
  }
}

function parseCalendar(html: string): ContributionCalendar | null {
  // Counts live in each cell's tooltip: "3 contributions on March 15th."
  const counts = new Map<string, number>();
  for (const [, id, text] of html.matchAll(TOOLTIP)) {
    const count = Number.parseInt(text, 10);
    counts.set(id, Number.isNaN(count) ? 0 : count);
  }

  const days: ContributionDay[] = [];
  for (const [tag, date] of html.matchAll(DAY_CELL)) {
    const id = attr(tag, 'id') ?? '';
    days.push({ date, count: counts.get(id) ?? 0, level: Number(attr(tag, 'data-level') ?? 0) });
  }
  if (days.length === 0) return null;

  days.sort((a, b) => a.date.localeCompare(b.date));

  // Pad the first week so every column starts on Sunday.
  const firstWeekday = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const cells: (ContributionDay | null)[] = [...Array(firstWeekday).fill(null), ...days];
  const weeks: (ContributionDay | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));

  const total = days.reduce((sum, day) => sum + day.count, 0);
  return { total, weeks };
}

export interface RepoStats {
  description: string | null;
  stars: number;
  forks: number;
  issues: number;
}

// Public numbers for one repository ("owner/name") from the GitHub REST
// API. No token: the unauthenticated limit is plenty for one fetch a day.
// Returns null when GitHub is unreachable, and the card then shows the
// description from data/projects.ts without the numbers.
export async function getRepoStats(repo: string): Promise<RepoStats | null> {
  try {
    const response = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: { Accept: 'application/vnd.github+json' },
      next: { revalidate: 86_400 },
      signal: AbortSignal.timeout(8_000),
    });
    if (!response.ok) return null;
    const data = (await response.json()) as {
      description: string | null;
      stargazers_count: number;
      forks_count: number;
      open_issues_count: number;
    };
    return {
      description: data.description,
      stars: data.stargazers_count,
      forks: data.forks_count,
      issues: data.open_issues_count,
    };
  } catch {
    return null;
  }
}

export interface ProfileStats {
  bio: string | null;
  repos: number;
  /** Across every public repo that isn't a fork */
  stars: number;
}

// My GitHub bio and public totals, refreshed once a day like the repo
// numbers. Returns null when GitHub is unreachable, and the card then shows
// the bio from data/site.ts without the numbers.
export async function getProfileStats(): Promise<ProfileStats | null> {
  const get = async (path: string) => {
    const response = await fetch(`https://api.github.com/users/${GITHUB_HANDLE}${path}`, {
      headers: { Accept: 'application/vnd.github+json' },
      next: { revalidate: 86_400 },
      signal: AbortSignal.timeout(8_000),
    });
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
    return response.json();
  };

  try {
    const [user, repos] = (await Promise.all([get(''), get('/repos?per_page=100')])) as [
      { bio: string | null; public_repos: number },
      { fork: boolean; stargazers_count: number }[],
    ];
    return {
      bio: user.bio?.trim() || null,
      repos: user.public_repos,
      stars: repos.reduce((sum, repo) => (repo.fork ? sum : sum + repo.stargazers_count), 0),
    };
  } catch {
    return null;
  }
}
