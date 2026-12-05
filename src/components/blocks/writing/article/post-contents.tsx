'use client';

import { useEffect, useState } from 'react';
import type { PostSection } from '@/lib/rehype-headings';

// How far below the top of the viewport a heading counts as "being read":
// past its own scroll margin (2.5rem), with room for the line under it.
const READ_LINE = 96;

// "In this post": the post's h2s as links, collected while the post
// compiled. Steps keep their number; other sections get a dash. Short posts
// (under three sections) skip it. One list everywhere: below 84rem it sits
// above the post; wider, CSS moves it into the left margin beside the
// column and pins it while you read (globals.css, .post-contents), and the
// section on screen is marked as current.
export function PostContents({ sections }: { sections: PostSection[] }) {
  const [current, setCurrent] = useState<string | null>(null);
  const shown = sections.length >= 3;

  useEffect(() => {
    if (!shown) return;
    const headings = sections
      .map(({ id }) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);
    let frame = 0;

    function measure() {
      frame = 0;
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      const passed = headings.filter((node) => node.getBoundingClientRect().top <= READ_LINE);
      setCurrent((atEnd ? headings.at(-1) : passed.at(-1))?.id ?? null);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }

    measure();
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
    };
  }, [sections, shown]);

  if (!shown) return null;

  return (
    <div className="post-contents">
      <nav aria-labelledby="contents-heading" className="flex flex-col gap-3">
        <h2 id="contents-heading" className="section-label">
          In this post
        </h2>
        <ol className="flex flex-col gap-1.5">
          {sections.map(({ id, step, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={current === id ? 'location' : undefined}
                className="group -mx-1 flex w-fit items-baseline gap-2.5 rounded-md px-1 text-body-md text-pretty text-foreground-muted transition-colors duration-150 ease-out hover:text-foreground-secondary aria-[current]:text-foreground-secondary"
              >
                <span
                  aria-hidden
                  className="w-4 shrink-0 font-mono text-caption text-foreground-ghost tabular-nums transition-colors duration-150 ease-out group-hover:text-foreground-subtle group-aria-[current]:text-foreground-subtle"
                >
                  {step ?? '–'}
                </span>
                {label}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
