'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/writing', label: 'Writing' },
  { href: '/contact', label: 'Contact' },
] as const;

// Home only matches itself; every other link also matches the pages under
// it, so Writing stays current on a post.
const isCurrent = (pathname: string, href: string) =>
  href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

// Plain text links, nothing around them. The current page is the strong
// color; the rest are muted and step up to it on hover. Each link's padding
// is its hit area, pulled back by the list's negative margin so the first
// word lines up with the column. On the narrowest phones the row wraps.
export function NavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main">
      <ul className="-mx-2 flex flex-wrap">
        {LINKS.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={isCurrent(pathname, href) ? 'page' : undefined}
              className="nav-link block px-2 py-1 text-body-sm"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
