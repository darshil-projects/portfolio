import Image from 'next/image';
import type { ProjectMark } from '@/data/projects';

const SIZES = {
  md: { tile: 'size-10 rounded-[10px]', mark: 'size-5.5' },
  sm: { tile: 'size-7 rounded-[8px]', mark: 'size-4' },
} as const;

// The tile a project's mark sits in. Edge, lift and top highlight come
// from `.icon-tile` in globals.css. Marks are black on transparent, so
// dark mode inverts them.
export function ProjectIcon({
  mark,
  size = 'md',
}: {
  mark: ProjectMark;
  size?: keyof typeof SIZES;
}) {
  return (
    <span aria-hidden className={`icon-tile grid shrink-0 place-items-center ${SIZES[size].tile}`}>
      <Image
        src={mark.src}
        alt=""
        width={22}
        height={22}
        style={{ scale: mark.scale }}
        className={`${SIZES[size].mark} object-contain dark:invert`}
      />
    </span>
  );
}
