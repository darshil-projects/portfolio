'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { handlePanelKeys, notchItemClass } from '@/components/blocks/notch/notch-shell';
import { NAV, PAGES, isCurrentPath } from '@/data/pages';

// The site's pages, opened from the section name in the notch. A nav list
// of links, not a menu: each one is a real link, the current page is
// marked, and arrow keys move between them like the theme menu.
export function PageMenu({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const items = ref.current?.querySelectorAll<HTMLElement>('[data-notch-item]');
    const current = ref.current?.querySelector<HTMLElement>('[aria-current="page"]');
    (current ?? items?.[0])?.focus();
  }, []);

  return (
    <nav ref={ref} aria-label="Pages" onKeyDown={handlePanelKeys} className="p-2">
      <ul className="flex flex-col gap-1">
        {NAV.map((key, i) => {
          const { path, title } = PAGES[key];
          const current = isCurrentPath(pathname, path);
          return (
            <li key={key}>
              <Link
                href={path}
                data-notch-item
                aria-current={current ? 'page' : undefined}
                onClick={onNavigate}
                style={{ '--i': i } as React.CSSProperties}
                className={notchItemClass}
              >
                {title}
                {current && (
                  <span
                    aria-hidden
                    className="size-1.5 shrink-0 rounded-full bg-foreground-strong"
                  />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
