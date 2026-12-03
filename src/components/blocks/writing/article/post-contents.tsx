import type { PostSection } from '@/lib/rehype-headings';

// "In this post": the post's h2s as links, collected while the post
// compiled. Steps keep their number; other sections get a dash. Short posts
// (under three sections) skip it.
export function PostContents({ sections }: { sections: PostSection[] }) {
  if (sections.length < 3) return null;

  return (
    <nav aria-labelledby="contents-heading" className="flex flex-col gap-3">
      <h2 id="contents-heading" className="section-label">
        In this post
      </h2>
      <ol className="flex flex-col gap-1.5">
        {sections.map(({ id, step, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="group -mx-1 flex w-fit items-baseline gap-2.5 rounded-md px-1 text-body-md text-foreground-muted transition-colors duration-150 ease-out hover:text-foreground-secondary"
            >
              <span
                aria-hidden
                className="w-4 shrink-0 font-mono text-caption text-foreground-ghost tabular-nums transition-colors duration-150 ease-out group-hover:text-foreground-subtle"
              >
                {step ?? '–'}
              </span>
              {label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
