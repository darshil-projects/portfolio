import Image from 'next/image';
import type { ProjectMark } from '@/data/projects';

// The small tile a project's mark sits in, beside its name on the /projects
// showcase. Edge, lift and top highlight come from `.icon-tile` in
// globals.css. Marks are black on transparent, so dark mode inverts them.
export function ProjectIcon({ mark }: { mark: ProjectMark }) {
  return (
    <span aria-hidden className="icon-tile grid size-7 shrink-0 place-items-center rounded-lg">
      <Image
        src={mark.src}
        alt=""
        width={16}
        height={16}
        style={{ scale: mark.scale }}
        className="size-4 object-contain dark:invert"
      />
    </span>
  );
}
