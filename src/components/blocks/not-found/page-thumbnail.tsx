// A tiny wireframe of the page a row links to, drawn like a post's mini
// page (same tile, size and palette): a ghost line for the title, hairlines
// for text, soft blocks for cards. Each one sketches that page's real
// layout, so the list previews where it leads. The tile crops at the
// bottom, like a page that keeps going. Its row lifts and tilts it on
// hover (globals.css, .post-thumb).

export type ThumbnailPage = 'home' | 'projects' | 'writing' | 'contact';

const title = 'h-[3px] w-2/5 shrink-0 rounded-full bg-foreground-ghost';
const text = 'h-0.5 shrink-0 rounded-full bg-border-strong';
const block = 'rounded-[2px] bg-background-hover';

// Profile, the about paragraph, then the two project cards.
function Home() {
  return (
    <>
      <span className="flex items-center gap-1">
        <span className="size-2 shrink-0 rounded-full bg-foreground-ghost" />
        <span className="h-[3px] w-1/2 rounded-full bg-foreground-ghost" />
      </span>
      <span className="flex flex-col gap-1">
        <span className={`${text} w-full`} />
        <span className={`${text} w-full`} />
        <span className={`${text} w-3/4`} />
      </span>
      <span className="grid grid-cols-2 gap-1">
        <span className={`${block} h-3`} />
        <span className={`${block} h-3`} />
      </span>
    </>
  );
}

// Contribution graph cells in a few strengths, for the GitHub graph.
const CELLS = [0, 1, 0, 2, 1, 0, 1, 2, 0, 1, 2, 1] as const;
const CELL_TONE = ['bg-background-hover', 'bg-border-strong', 'bg-foreground-ghost'] as const;

// Title, the contribution graph, then the 2×2 showcase cards.
function Projects() {
  return (
    <>
      <span className={title} />
      <span className="grid grid-cols-6 gap-px">
        {CELLS.map((tone, i) => (
          <span key={i} className={`aspect-square rounded-[1px] ${CELL_TONE[tone]}`} />
        ))}
      </span>
      <span className="grid grid-cols-2 gap-1">
        <span className={`${block} h-2`} />
        <span className={`${block} h-2`} />
        <span className={`${block} h-2`} />
        <span className={`${block} h-2`} />
      </span>
    </>
  );
}

// Title, the search pill, then post rows with their own tiny pages.
function Writing() {
  return (
    <>
      <span className={title} />
      <span className="h-1.5 w-full shrink-0 rounded-full bg-background-hover" />
      <span className="flex flex-col gap-1">
        {['w-full', 'w-3/4', 'w-5/6'].map((width) => (
          <span key={width} className="flex items-center gap-1">
            <span className={`${block} h-1.5 w-1 shrink-0 rounded-[1px]`} />
            <span className="min-w-0 flex-1">
              <span className={`${text} block ${width}`} />
            </span>
          </span>
        ))}
      </span>
    </>
  );
}

// Title, the ways-to-reach rows, then the message card: field and send.
function Contact() {
  return (
    <>
      <span className={title} />
      <span className="flex flex-col gap-[3px]">
        {['w-4/5', 'w-3/5'].map((width) => (
          <span key={width} className="flex items-center gap-1">
            <span className={`${block} size-1 shrink-0 rounded-[1px]`} />
            <span className="min-w-0 flex-1">
              <span className={`${text} block ${width}`} />
            </span>
          </span>
        ))}
      </span>
      <span className={`${block} flex flex-col gap-[3px] p-1`}>
        <span className="h-2 rounded-[1px] bg-background-popover" />
        <span className="h-1 w-1/3 rounded-[1px] bg-foreground-ghost" />
      </span>
    </>
  );
}

const PAGES = { home: Home, projects: Projects, writing: Writing, contact: Contact };

export function PageThumbnail({ page }: { page: ThumbnailPage }) {
  const Sketch = PAGES[page];

  return (
    <span
      aria-hidden
      className="post-thumb icon-tile flex h-16 w-[52px] shrink-0 flex-col gap-1.5 overflow-hidden rounded-[10px] px-2 pt-2.5"
    >
      <Sketch />
    </span>
  );
}
