'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IconArrowUpRight } from '@tabler/icons-react';
import { PROJECT_LINKS } from '@/lib/site';

type Item = { label: string; href: string };

const PAGES: Item[] = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Writing', href: '/writing' },
  { label: 'Contact', href: '/contact' },
];

const PRODUCTS: Item[] = [
  { label: 'Oravity', href: PROJECT_LINKS.oravity },
  { label: 'Oravity Store', href: PROJECT_LINKS.oravityStore },
  { label: 'Interwave', href: PROJECT_LINKS.interwave },
  { label: 'Root', href: PROJECT_LINKS.root },
];

const linkClass =
  'group -mx-1 flex w-fit items-center gap-1 rounded-md px-1 py-0.5 text-body-sm transition-colors duration-150 ease-out hover:text-foreground-strong';

const isCurrent = (pathname: string, href: string) =>
  href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

function Column({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <nav aria-labelledby={id} className="flex flex-col gap-3">
      <h2 id={id} className="text-caption text-foreground-subtle">
        {title}
      </h2>
      <ul className="flex flex-col gap-1">{children}</ul>
    </nav>
  );
}

function ExternalLink({ label, href }: Item) {
  return (
    <li>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${linkClass} text-foreground-muted`}
      >
        {label}
        <IconArrowUpRight
          aria-hidden
          size={13}
          stroke={2}
          className="footer-arrow text-foreground-subtle"
        />
      </a>
    </li>
  );
}

// Two short columns: the site's pages, then the products. The page you are on is marked with a dot and stronger text; links
// that leave the site get an arrow that slides in on hover or focus.
export function FooterLinks() {
  const pathname = usePathname();

  return (
    <div className="flex gap-16">
      <Column id="footer-pages" title="Pages">
        {PAGES.map((page) => {
          const current = isCurrent(pathname, page.href);
          return (
            <li key={page.href}>
              <Link
                href={page.href}
                aria-current={current ? 'page' : undefined}
                className={`${linkClass} ${current ? 'text-foreground-strong' : 'text-foreground-muted'}`}
              >
                {page.label}
                {current && (
                  <span aria-hidden className="ms-1 size-1 rounded-full bg-foreground-subtle" />
                )}
              </Link>
            </li>
          );
        })}
      </Column>
      <Column id="footer-products" title="Products">
        {PRODUCTS.map((item) => (
          <ExternalLink key={item.href} {...item} />
        ))}
      </Column>
    </div>
  );
}
