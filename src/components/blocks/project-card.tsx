import { ProjectIcon } from '@/components/blocks/project-icon';
import type { ProjectItem } from '@/data/projects';

// A project as a card: a transparent outer frame with its own border, and
// the card inside it. Mark centered in the upper area, name and one line
// below. Outer radius = inner 12px + 8px padding + 1px border. The whole
// card is the link.
export function ProjectCard({ name, mark, description, href }: ProjectItem) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="project-frame block rounded-[21px] border border-border p-2"
    >
      <div className="project-card flex min-h-60 flex-col rounded-xl bg-background">
        <div className="flex flex-1 items-center justify-center">
          <ProjectIcon mark={mark} />
        </div>
        <div className="flex flex-col gap-0.5 px-5 pb-5">
          <h3 className="text-body-sm font-semibold text-foreground-muted">{name}</h3>
          <p className="text-body-sm text-foreground-muted">{description}</p>
        </div>
      </div>
    </a>
  );
}
