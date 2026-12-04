import { SketchTile } from '@/components/blocks/sketch-tile';
import { TrackedProjectLink } from '@/components/blocks/projects/tracked-project-link';
import type { Project } from '@/data/projects';

// A project as a list row, built like a post row: the project's tile,
// then its name over its one line. Shares the post row's hover and press
// (globals.css, .sketch-row).
export function ProjectRow({ id, name, tagline, href }: Project) {
  return (
    <TrackedProjectLink
      href={href}
      projectId={id}
      surface="row"
      className="sketch-row group -mx-3 flex items-center gap-4 rounded-2xl p-3"
    >
      <SketchTile motif={id} />
      <div className="flex min-w-0 flex-col gap-0.5">
        <p className="w-fit text-body-md font-medium text-foreground-secondary transition-colors duration-150 ease-out group-hover:text-foreground">
          {name}
        </p>
        <p className="text-caption text-foreground-subtle">{tagline}</p>
      </div>
    </TrackedProjectLink>
  );
}
