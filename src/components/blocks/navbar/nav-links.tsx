'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV, PAGES, isCurrentPath } from '@/data/pages';

// Plain text links, nothing around them. The current page is the strong
// color; the rest are muted and step up to it on hover. Each link's padding
// is its hit area, pulled back by the list's negative margin so the first
// word lines up with the column. On the narrowest phones the row wraps.
export function NavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main">
      <ul className="-mx-2 flex flex-wrap">
        {NAV.map((key) => {
          const { path, title } = PAGES[key];
          return (
            <li key={path}>
              <Link
                href={path}
                aria-current={isCurrentPath(pathname, path) ? 'page' : undefined}
                className="nav-link block px-2 py-1 text-body-sm"
              >
                {title}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
