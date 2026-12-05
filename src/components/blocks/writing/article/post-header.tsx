import { ViewTransition } from 'react';
import Link from 'next/link';
import { IconArrowLeft } from '@tabler/icons-react';
import { PAGES } from '@/data/pages';
import { formatDate } from '@/lib/format';
import type { PostMeta } from '@/lib/posts';

// Top of a post: a way back to /writing, then the date and tags, the title
// (the same view-transition name as its row, so the row's title grows into
// it) and the summary as a lead.
export function PostHeader({ slug, title, summary, publishedAt, tags = [] }: PostMeta) {
  return (
    <header data-section={title} className="flex flex-col gap-8">
      <Link
        href={PAGES.writing.path}
        transitionTypes={['nav-back']}
        className="group -mx-1 flex w-fit items-center gap-1.5 rounded-md px-1 text-body-sm font-medium text-foreground-muted transition-colors duration-150 ease-out hover:text-foreground-strong"
      >
        <IconArrowLeft
          size={16}
          stroke={2}
          aria-hidden
          className="transition-transform duration-150 ease-out group-hover:-translate-x-0.5"
        />
        Writing
      </Link>
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <time dateTime={publishedAt} className="text-caption text-foreground-subtle tabular-nums">
            {formatDate(publishedAt)}
          </time>
          {tags.length > 0 && (
            <ul aria-label="Tags" className="flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md bg-background-elevated px-1.5 py-0.5 font-mono text-caption text-foreground-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </div>
        <ViewTransition name={`post-title-${slug}`} share="morph" default="none">
          <h1 className="w-fit text-heading-sm font-medium">{title}</h1>
        </ViewTransition>
        <p className="text-body text-foreground-muted">{summary}</p>
      </div>
    </header>
  );
}
