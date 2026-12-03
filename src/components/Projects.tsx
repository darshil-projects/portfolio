import { MoreLink } from '@/components/blocks/more-link';
import { OssBadge } from '@/components/blocks/projects/oss-badge';
import { ProjectCard } from '@/components/blocks/projects/project-card';
import { ProjectRow } from '@/components/blocks/projects/project-row';
import { GitHubActivity } from '@/components/blocks/projects/github-activity';
import { OssHighlight } from '@/components/blocks/projects/oss-highlight';
import { ProjectBrief } from '@/components/blocks/projects/project-brief';
import { ShowcaseCard } from '@/components/blocks/projects/showcase-card';
import { PAGES } from '@/data/pages';
import { PROJECTS, projectsIn } from '@/data/projects';
import { PageHeader } from '@/components/layout/page-header';

// What I build and what I do. The home page adds a link to /projects;
// the projects page leaves it off.
export function ProjectsSection({ showAllLink = false }: { showAllLink?: boolean }) {
  return (
    <section aria-label="Projects" className="flex flex-col gap-10">
      <div className="flex flex-col gap-4">
        <h2 className="section-label">Things I&rsquo;ve built</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {projectsIn('built').map((project) => (
            <ProjectCard key={project.name} {...project} />
          ))}
        </div>
        <OssBadge />
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="section-label">Things I do</h2>
        <div className="flex flex-col gap-0.5">
          {projectsIn('run').map((project) => (
            <ProjectRow key={project.name} {...project} />
          ))}
        </div>
      </div>

      {showAllLink && <MoreLink href={PAGES.projects.path}>See all projects</MoreLink>}
    </section>
  );
}

// The /projects page: title, one line and the open-source note, then a
// year of GitHub activity and the four projects, each card with its case
// study underneath. Text keeps the reading column; the graph and cards
// share one wider edge on large screens.
export function ProjectsShowcase() {
  return (
    <div className="flex flex-col gap-14">
      <PageHeader {...PAGES.projects}>
        <OssHighlight />
      </PageHeader>

      <div className="lg:-mx-12">
        <GitHubActivity />
      </div>

      <section aria-label="All projects" className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:-mx-12">
        {PROJECTS.map((project) => (
          <article key={project.id} id={project.id} className="flex scroll-mt-10 flex-col gap-5">
            <ShowcaseCard {...project} />
            <ProjectBrief brief={project.brief} />
          </article>
        ))}
      </section>
    </div>
  );
}
