import { SketchRowContent, sketchRowClass } from '@/components/blocks/sketch-row';
import { TrackedProjectLink } from '@/components/blocks/projects/tracked-project-link';
import type { Project } from '@/data/projects';

// A project as a list row, built like a post row: the project's tile, then
// its name over its one line.
export function ProjectRow({ id, name, tagline, href }: Project) {
  return (
    <TrackedProjectLink href={href} project={id} surface="row" className={sketchRowClass}>
      <SketchRowContent motif={id} name={name}>
        <p className="text-caption text-foreground-subtle">{tagline}</p>
      </SketchRowContent>
    </TrackedProjectLink>
  );
}
