// A small page: a title line, a few lines of text and a code block. The
// mark beside every post, on the same raised tile as the project marks.
// Its row lifts and tilts it a little on hover (globals.css, .post-thumb).
export function PostThumbnail() {
  return (
    <span
      aria-hidden
      className="post-thumb icon-tile flex h-16 w-[52px] shrink-0 flex-col gap-1.5 rounded-[10px] px-2 pt-2.5"
    >
      <span className="h-[3px] w-3/5 rounded-full bg-foreground-ghost" />
      <span className="mt-0.5 h-0.5 w-full rounded-full bg-border-strong" />
      <span className="h-0.5 w-4/5 rounded-full bg-border-strong" />
      <span className="mt-0.5 h-2.5 w-full rounded-[3px] bg-background-hover" />
      <span className="h-0.5 w-2/3 rounded-full bg-border-strong" />
    </span>
  );
}
