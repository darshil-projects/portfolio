import { ProjectIcon } from '@/components/blocks/project-icon';
import type { ProjectItem } from '@/data/projects';

// A project as a list row: mark, then name and one line on the same line.
export function ProjectRow({ name, mark, description, href }: ProjectItem) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 rounded-xl px-1.5 py-1"
    >
      <ProjectIcon mark={mark} />
      <p className="min-w-0 text-body-md text-foreground-muted">
        <span className="font-medium">{name}</span>
        <span aria-hidden className="mx-1">
          &bull;
        </span>
        {description}
      </p>
    </a>
  );
}
