import Image from 'next/image';
import { IconAlertCircle, IconGitFork, IconStar } from '@tabler/icons-react';
import { getRepoStats } from '@/lib/github';
import type { ProjectMark } from '@/data/projects';

// The social image GitHub makes for a shared repo link, rebuilt quietly
// for repos that don't get one: owner and name, the description and the
// project's mark on top, live stars, forks and issues below. Numbers come
// from the GitHub API once a day and drop out when it's unreachable.
export async function RepoCard({
  repo,
  description,
  mark,
}: {
  /** "owner/name" */
  repo: string;
  /** Used when GitHub doesn't answer */
  description: string;
  mark: ProjectMark;
}) {
  const stats = await getRepoStats(repo);
  const [owner, name] = repo.split('/');

  const counts = stats && [
    { icon: IconStar, value: stats.stars, label: stats.stars === 1 ? 'Star' : 'Stars' },
    { icon: IconGitFork, value: stats.forks, label: stats.forks === 1 ? 'Fork' : 'Forks' },
    { icon: IconAlertCircle, value: stats.issues, label: stats.issues === 1 ? 'Issue' : 'Issues' },
  ];

  return (
    <div className="repo-card aspect-[1650/885]">
      <div className="repo-card-body">
        <div className="flex items-start justify-between gap-[4cqw]">
          <div className="min-w-0">
            <p className="repo-card-owner">{owner}/</p>
            <p className="repo-card-name">{name}</p>
            <p className="repo-card-description line-clamp-2">
              {stats?.description ?? description}
            </p>
          </div>
          <span className="repo-card-mark icon-tile">
            <Image
              src={mark.src}
              alt=""
              width={32}
              height={32}
              style={{ scale: mark.scale }}
              className="size-1/2 object-contain dark:invert"
            />
          </span>
        </div>

        <ul className="repo-card-stats">
          {counts?.map(({ icon: Icon, value, label }) => (
            <li key={label} className="flex items-center gap-[1.2cqw]">
              <Icon stroke={1.75} />
              <span>
                <span className="repo-card-stat-value">{value}</span> {label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
