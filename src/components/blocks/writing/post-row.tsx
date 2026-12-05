import Link from 'next/link';
import { SketchRowContent, sketchRowClass } from '@/components/blocks/sketch-row';
import { postPath } from '@/data/pages';
import { formatDate } from '@/lib/format';
import type { PostMeta } from '@/lib/posts';

// A post as a list row: its tile, then title over date. Used on home,
// /writing and under each post. The title carries a view-transition name,
// so it grows into the post's heading when the row is opened, unless
// `morph` is off (the home list's faded row, which can't be opened).
export function PostRow({
  slug,
  title,
  publishedAt,
  morph = true,
}: PostMeta & { morph?: boolean }) {
  return (
    <Link href={postPath(slug)} transitionTypes={['nav-forward']} className={sketchRowClass}>
      <SketchRowContent motif="post" name={title} morph={morph ? `post-title-${slug}` : undefined}>
        <time dateTime={publishedAt} className="text-caption text-foreground-subtle tabular-nums">
          {formatDate(publishedAt)}
        </time>
      </SketchRowContent>
    </Link>
  );
}
