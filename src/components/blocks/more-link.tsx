import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

// The quiet "See all …" link that closes a list and points to its page.
export function MoreLink({
  href,
  back = false,
  children,
}: {
  href: string;
  /** Plays the back-navigation view transition, for links that leave a post. */
  back?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      transitionTypes={back ? ['nav-back'] : undefined}
      className="-mx-1 flex w-fit items-center gap-1 rounded-md px-1 text-body-sm font-medium text-foreground-muted transition-colors duration-150 ease-out hover:text-foreground-strong"
    >
      {children}
      <ChevronRight size={16} strokeWidth={2} absoluteStrokeWidth />
    </Link>
  );
}
