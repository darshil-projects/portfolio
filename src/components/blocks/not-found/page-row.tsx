import Link from 'next/link';
import { SketchRowContent, sketchRowClass } from '@/components/blocks/sketch-row';
import { PAGES, type PageKey } from '@/data/pages';

// A page as a list row, built like a post row: the page's tile, then its
// name over its own header line.
export function PageRow({ page }: { page: PageKey }) {
  const { path, title, tagline } = PAGES[page];
  return (
    <Link href={path} className={sketchRowClass}>
      <SketchRowContent motif={page} name={title}>
        <p className="text-caption text-foreground-subtle">{tagline}</p>
      </SketchRowContent>
    </Link>
  );
}
