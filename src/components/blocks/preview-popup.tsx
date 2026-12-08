'use client';

import { PreviewCard } from '@base-ui/react/preview-card';

// The card a hover preview opens in: a see-through glass frame with a
// 6px gutter around the picture, so it reads as two edges, the frame's and
// the picture's. Used by the navbar's avatar and the home page's links.
// The open and close motion lives in globals.css (.preview-popup).
export function PreviewPopup({
  side = 'top',
  align = 'center',
  children,
}: {
  side?: 'top' | 'bottom';
  align?: 'start' | 'center' | 'end';
  children: React.ReactNode;
}) {
  return (
    <PreviewCard.Portal>
      <PreviewCard.Positioner
        side={side}
        align={align}
        sideOffset={10}
        collisionPadding={16}
        className="z-(--z-popover)"
      >
        <PreviewCard.Popup className="preview-popup">
          <div className="preview-media">{children}</div>
        </PreviewCard.Popup>
      </PreviewCard.Positioner>
    </PreviewCard.Portal>
  );
}
