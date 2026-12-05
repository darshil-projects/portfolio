import { ViewTransition } from 'react';
import { SketchTile, type Motif } from '@/components/blocks/sketch-tile';

// A list row led by a sketch tile: posts, the projects I run, and the 404's
// pages all read as one kind of list. The caller owns the link (a post, an
// outbound project, a page) and gives it `sketchRowClass`; this is what sits
// inside it. Hover and press live in globals.css (.sketch-row).

export const sketchRowClass = 'sketch-row group -mx-3 flex items-center gap-4 rounded-2xl p-3';

export function SketchRowContent({
  motif,
  name,
  morph,
  children,
}: {
  motif: Motif;
  name: string;
  /** A view-transition name, so the name grows into the page it opens. */
  morph?: string;
  /** The quiet line under the name. */
  children: React.ReactNode;
}) {
  const title = (
    <p className="w-fit text-body-md font-medium text-foreground-secondary transition-colors duration-150 ease-out group-hover:text-foreground">
      {name}
    </p>
  );

  return (
    <>
      <SketchTile motif={motif} />
      <div className="flex min-w-0 flex-col gap-0.5">
        {morph ? (
          <ViewTransition name={morph} share="morph" default="none">
            {title}
          </ViewTransition>
        ) : (
          title
        )}
        {children}
      </div>
    </>
  );
}
