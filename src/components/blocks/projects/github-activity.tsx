import { inlineLinkClass } from '@/components/blocks/inline-link';
import { ContributionGraph } from '@/components/blocks/projects/contribution-graph';
import { getContributions } from '@/lib/github';
import { GITHUB_HANDLE, SOCIAL } from '@/data/site';

const linkClass =
  'rounded-sm text-caption text-foreground-muted transition-colors duration-150 ease-out hover:text-foreground-strong';

// The last year of GitHub activity. Fetched on the server; the graph itself
// is a client component only so hovering a day can name it. If GitHub can't
// be reached, the section keeps its heading and points to the profile.
export async function GitHubActivity() {
  const calendar = await getContributions();

  return (
    <section aria-labelledby="github-heading" data-section="GitHub" className="flex flex-col gap-4">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="github-heading" className="section-label">
          On GitHub
        </h2>
        <a href={SOCIAL.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
          @{GITHUB_HANDLE}
        </a>
      </div>

      {calendar ? (
        <ContributionGraph calendar={calendar} />
      ) : (
        <p className="text-body-sm text-foreground-muted">
          The graph didn&rsquo;t load this time.{' '}
          <a
            href={SOCIAL.github}
            target="_blank"
            rel="noopener noreferrer"
            className={inlineLinkClass}
          >
            See my activity on GitHub
          </a>
          .
        </p>
      )}
    </section>
  );
}
