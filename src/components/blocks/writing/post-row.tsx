import { ViewTransition } from 'react';
import Link from 'next/link';
import { SketchTile } from '@/components/blocks/sketch-tile';
import { postPath } from '@/data/pages';
import { formatDate } from '@/lib/format';
import type { PostMeta } from '@/lib/posts';

// A post as a list row: its tile, then title over date, in the project
// rows' type (15px, medium name, neutral text). Used on home, /writing and
// under each post. The title carries a view-transition name, so it grows
// into the post's heading when the row is opened.
export function PostRow({ slug, title, publishedAt }: PostMeta) {
  return (
    <Link
      href={postPath(slug)}
      transitionTypes={['nav-forward']}
      className="sketch-row group -mx-3 flex items-center gap-4 rounded-2xl p-3"
    >
      <SketchTile motif="post" />
      <div className="flex min-w-0 flex-col gap-0.5">
        <ViewTransition name={`post-title-${slug}`} share="morph" default="none">
          <p className="w-fit text-body-md font-medium text-foreground-secondary transition-colors duration-150 ease-out group-hover:text-foreground">
            {title}
          </p>
        </ViewTransition>
        <time dateTime={publishedAt} className="text-caption text-foreground-subtle tabular-nums">
          {formatDate(publishedAt)}
        </time>
      </div>
    </Link>
  );
}
