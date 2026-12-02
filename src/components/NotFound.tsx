import { MissingPath } from '@/components/blocks/not-found/missing-path';
import { PageRow } from '@/components/blocks/not-found/page-row';

// Each page with the line its own header uses, so the list reads like the
// site's table of contents.
const PAGES = [
  { href: '/', page: 'home', name: 'Home', description: 'Who I am and what I’m building.' },
  {
    href: '/projects',
    page: 'projects',
    name: 'Projects',
    description: 'Built in public. Judged by what ships.',
  },
  {
    href: '/writing',
    page: 'writing',
    name: 'Writing',
    description: 'Some things I figured out. Worth writing down.',
  },
  {
    href: '/contact',
    page: 'contact',
    name: 'Contact',
    description: 'Have something worth building? I read every message.',
  },
] as const;

// The 404 page, in the same rhythm as every other page: a title and one
// line, then one labelled list built like the post rows, each with a
// tiny sketch of the page it leads to. The line names the address that missed;
// the list offers every page that exists.
export function NotFound() {
  return (
    <div className="flex flex-col gap-14">
      <header className="flex flex-col gap-1.5">
        <h1 className="text-heading-sm font-medium">Page not found</h1>
        <p className="text-body text-foreground-muted">
          Nothing lives at <MissingPath />. It may have moved, or the address has a typo.
        </p>
      </header>

      <section aria-labelledby="pages-heading" className="flex flex-col gap-4">
        <h2 id="pages-heading" className="section-label">
          Try one of these
        </h2>
        <ul className="flex flex-col gap-0.5">
          {PAGES.map((page) => (
            <li key={page.href}>
              <PageRow {...page} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
