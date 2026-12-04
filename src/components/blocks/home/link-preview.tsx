'use client';

import Image from 'next/image';
import { PreviewCard } from '@base-ui/react/preview-card';
import { inlineLinkClass } from '@/components/blocks/inline-link';
import { track } from '@/lib/track';

// An inline link that shows a preview image on hover or keyboard focus.
// Every link uses the same placeholder image for now (public/images/placeholders/link-preview.jpg).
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
        onClick={() => track('outbound_link_opened', { href })}
        className={inlineLinkClass}
      >
        {children}
      </PreviewCard.Trigger>
      <PreviewCard.Portal>
        <PreviewCard.Positioner side="top" sideOffset={8} className="z-(--z-popover)">
          <PreviewCard.Popup className="link-preview-popup rounded-popover border border-border bg-popover p-1 shadow-lg">
            <div className="overflow-hidden rounded-lg outline -outline-offset-1 outline-image-outline">
              <Image
                src="/images/placeholders/link-preview.jpg"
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
