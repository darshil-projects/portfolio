import { SketchTile } from '@/components/blocks/sketch-tile';
import { TrackedProjectLink } from '@/components/blocks/projects/tracked-project-link';
import type { Project } from '@/data/projects';

// A project as a card: a transparent outer frame with its own border, and
// the card inside it. The project's sketch centered in the upper area, name
// and one line below; hovering the card lifts and tilts the sketch. Outer
// radius = inner 12px + 8px padding + 1px border. The whole card is the link.
export function ProjectCard({ id, name, tagline, href }: Project) {
  return (
    <TrackedProjectLink
      href={href}
      projectId={id}
      surface="card"
      className="project-frame block rounded-[21px] border border-border p-2"
    >
      <div className="project-card flex min-h-60 flex-col rounded-xl bg-background">
        <div className="flex flex-1 items-center justify-center">
          <SketchTile motif={id} />
        </div>
        <div className="flex flex-col gap-0.5 px-5 pb-5">
          <h3 className="text-body-sm font-semibold text-foreground-muted">{name}</h3>
          <p className="text-body-sm text-foreground-muted">{tagline}</p>
        </div>
      </div>
    </TrackedProjectLink>
  );
}
