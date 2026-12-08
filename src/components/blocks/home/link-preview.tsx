'use client';

import { PreviewCard } from '@base-ui/react/preview-card';
import { inlineLinkClass } from '@/components/blocks/inline-link';
import { PreviewPopup } from '@/components/blocks/preview-popup';
import { track } from '@/lib/track';

// An inline link that shows a preview of where it goes on hover or keyboard
// focus: a screenshot, or a repo's GitHub card. The caller renders the
// preview, so a server component (RepoCard) can sit inside this client one.
export function LinkPreview({
  href,
  preview,
  children,
}: {
  href: string;
  preview: React.ReactNode;
  children: React.ReactNode;
}) {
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
      <PreviewPopup>
        <div className="w-[360px] max-w-[calc(100vw-2rem)]">{preview}</div>
      </PreviewPopup>
    </PreviewCard.Root>
  );
}
