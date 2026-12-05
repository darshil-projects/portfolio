import Link from 'next/link';
import { PAGES } from '@/data/pages';
import { SITE } from '@/data/site';

// The footer's mark: the name as a large signature (the old footer's
// Dancing Script, at a medium weight) over the role. Links home. It writes
// itself in from the left as it scrolls into view (globals.css, .signature).
export function Signature() {
  return (
    <div className="flex flex-col gap-1">
      <Link
        href={PAGES.home.path}
        className="signature -mx-1 w-fit rounded-xl px-1 font-signature text-heading-lg font-medium text-foreground-secondary transition-colors duration-150 ease-out hover:text-foreground-strong"
      >
        {SITE.name}
      </Link>
      <p className="text-body-sm text-foreground-subtle">{SITE.role}</p>
    </div>
  );
}
