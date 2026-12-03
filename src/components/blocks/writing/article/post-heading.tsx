// A post's h2. Its id, and its step number when it has one, are set while
// the post compiles (lib/rehype-headings.ts). A step's number sits in a
// small tile beside the text. Every h2 links to itself, so a section can be
// shared.
export function PostHeading({
  id,
  'data-step': step,
  children,
}: {
  id?: string;
  'data-step'?: string;
  children?: React.ReactNode;
}) {
  return (
    <h2 id={id} className={step ? 'post-step' : undefined}>
      <a href={`#${id}`} className="post-anchor">
        {step && (
          <span aria-hidden className="post-step-number icon-tile">
            {step}
          </span>
        )}
        {step && <span className="sr-only">Step {step}: </span>}
        {children}
      </a>
    </h2>
  );
}
