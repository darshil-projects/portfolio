'use client';

import Image from 'next/image';
import { PreviewCard } from '@base-ui/react/preview-card';

// Inline link inside prose. The dotted underline says "this word goes
// somewhere"; hovering darkens it.
export const inlineLinkClass =
  'text-foreground underline decoration-foreground-ghost decoration-dotted decoration-[1.5px] underline-offset-[0.2em] transition-[text-decoration-color] duration-150 ease-out hover:decoration-foreground-subtle focus-visible:rounded-sm';

// An inline link that shows a preview image on hover or keyboard focus.
// Every link uses the same placeholder image for now (public/images/link-preview.jpg).
// The open and close motion lives in globals.css (.link-preview-popup).
export function LinkPreview({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <PreviewCard.Root>
      <PreviewCard.Trigger
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        delay={150}
        closeDelay={100}
        className={inlineLinkClass}
      >
        {children}
      </PreviewCard.Trigger>
      <PreviewCard.Portal>
        <PreviewCard.Positioner side="top" sideOffset={8} className="z-(--z-popover)">
          <PreviewCard.Popup className="link-preview-popup rounded-[13px] border border-border bg-popover p-1 shadow-lg">
            <div className="overflow-hidden rounded-lg outline -outline-offset-1 outline-image-outline">
              <Image
                src="/images/link-preview.jpg"
                alt=""
                width={240}
                height={150}
                className="link-preview-image block h-[150px] w-[240px] object-cover"
              />
            </div>
          </PreviewCard.Popup>
        </PreviewCard.Positioner>
      </PreviewCard.Portal>
    </PreviewCard.Root>
  );
}
