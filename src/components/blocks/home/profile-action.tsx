'use client';

import { track } from '@/lib/track';

const VARIANTS = {
  primary: 'bg-foreground-strong text-background hover:bg-foreground-muted',
  secondary:
    'text-foreground-muted inset-ring inset-ring-border-strong hover:bg-background-hover hover:text-foreground',
};

// A profile card's button. It opens the real profile, where following or
// connecting happens, so it's a link with a button's shape.
export function ProfileAction({
  href,
  site,
  variant = 'primary',
  className = '',
  children,
}: {
  href: string;
  /** Finishes the label for screen readers: "Follow on X" */
  site: string;
  variant?: keyof typeof VARIANTS;
  className?: string;
  children: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('outbound_link_opened', { href })}
      className={`inline-flex h-8 shrink-0 items-center justify-center rounded-full px-4 text-caption font-medium transition-colors duration-150 ease-out ${VARIANTS[variant]} ${className}`}
    >
      {children}
      <span className="sr-only"> on {site}</span>
    </a>
  );
}
