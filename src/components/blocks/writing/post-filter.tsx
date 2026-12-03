'use client';

import { useDeferredValue, useState } from 'react';
import { PostRow } from '@/components/blocks/writing/post-row';
import { PostSearch } from '@/components/blocks/writing/post-search';
import type { PostMeta } from '@/lib/posts';

function matches(post: PostMeta, query: string) {
  const text = [post.title, post.summary, ...(post.tags ?? [])].join(' ').toLowerCase();
  return text.includes(query);
}

// Search over every post, grouped by year, newest first. Matches title,
// summary and tags as you type; an empty result names the query and offers
// a way back.
export function PostFilter({ posts }: { posts: PostMeta[] }) {
  // Hooks first, so the early return below never changes their order.
  const [query, setQuery] = useState('');
  const deferred = useDeferredValue(query).trim().toLowerCase();
  const shown = deferred ? posts.filter((post) => matches(post, deferred)) : posts;
  const years = [...new Set(shown.map((post) => post.publishedAt.slice(0, 4)))];

  if (posts.length === 0) {
    return <p className="text-body-md text-foreground-muted">Nothing published yet.</p>;
  }

  return (
    <div className="flex flex-col gap-12">
      <PostSearch value={query} onChange={setQuery} />

      {shown.length > 0 ? (
        years.map((year) => (
          <section key={year} aria-labelledby={`year-${year}`} className="flex flex-col gap-3">
            <h2 id={`year-${year}`} className="section-label tabular-nums">
              {year}
            </h2>
            <ul className="flex flex-col gap-1">
              {shown
                .filter((post) => post.publishedAt.startsWith(year))
                .map((post) => (
                  <li key={post.slug}>
                    <PostRow {...post} />
                  </li>
                ))}
            </ul>
          </section>
        ))
      ) : (
        <div className="flex flex-col items-start gap-2">
          <p className="text-body-md text-foreground-muted">
            No posts match &ldquo;{query.trim()}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="-mx-1 rounded-md px-1 text-body-sm font-medium text-foreground-muted transition-colors duration-150 ease-out hover:text-foreground-strong"
          >
            Clear search
          </button>
        </div>
      )}
    </div>
  );
}
