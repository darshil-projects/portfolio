import { MissingPath } from '@/components/blocks/not-found/missing-path';
import { PageRow } from '@/components/blocks/not-found/page-row';
import { PageHeader } from '@/components/layout/page-header';
import { NAV, NOT_FOUND, PAGES } from '@/data/pages';

// The 404 page, in the same rhythm as every other page: a title and one
// line, then one labelled list built like the post rows, each with a tiny
// sketch of the page it leads to and that page's own header line, so the
// list reads like the site's table of contents. The line names the address
// that missed; the list offers every page that exists.
export function NotFound() {
  return (
    <div className="flex flex-col gap-14">
      <PageHeader
        title={NOT_FOUND.title}
        tagline={
          <>
            Nothing lives at <MissingPath />. It may have moved, or the address has a typo.
          </>
        }
      />

      <section aria-labelledby="pages-heading" className="flex flex-col gap-4">
        <h2 id="pages-heading" className="section-label">
          Try one of these
        </h2>
        <ul className="flex flex-col gap-0.5">
          {NAV.map((key) => (
            <li key={key}>
              <PageRow
                href={PAGES[key].path}
                page={key}
                name={PAGES[key].title}
                description={PAGES[key].tagline}
              />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
