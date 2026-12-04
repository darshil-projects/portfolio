import Link from 'next/link';
import { SketchTile } from '@/components/blocks/sketch-tile';
import type { PageKey } from '@/data/pages';

// A page as a list row, built like a post row: the page's tile, then the
// page's name over its own header line. Shares the post row's hover and
// press (globals.css, .sketch-row).
export function PageRow({
  href,
  page,
  name,
  description,
}: {
  href: string;
  page: PageKey;
  name: string;
  description: string;
}) {
  return (
    <Link href={href} className="sketch-row group -mx-3 flex items-center gap-4 rounded-2xl p-3">
      <SketchTile motif={page} />
      <div className="flex min-w-0 flex-col gap-0.5">
        <p className="w-fit text-body-md font-medium text-foreground-secondary transition-colors duration-150 ease-out group-hover:text-foreground">
          {name}
        </p>
        <p className="text-caption text-foreground-subtle">{description}</p>
      </div>
    </Link>
  );
}
