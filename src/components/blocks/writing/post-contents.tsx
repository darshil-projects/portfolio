import { slugify, splitStep } from '@/lib/slugify';

// "In this post": the post's h2s as links, read straight from the MDX
// source. Steps keep their number; other sections get a dash.
export function PostContents({ content }: { content: string }) {
  const sections = [...content.matchAll(/^## (.+)$/gm)].map((match) => splitStep(match[1]!.trim()));
  if (sections.length < 3) return null;

  return (
    <nav aria-labelledby="contents-heading" className="flex flex-col gap-3">
      <h2 id="contents-heading" className="section-label">
        In this post
      </h2>
      <ol className="flex flex-col gap-1.5">
        {sections.map(({ step, label }) => (
          <li key={label}>
            <a
              href={`#${slugify(label)}`}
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
