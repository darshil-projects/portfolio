import { GitHubActivity } from '@/components/blocks/projects/github-activity';
import { OssHighlight } from '@/components/blocks/projects/oss-highlight';
import { ProjectBrief } from '@/components/blocks/projects/project-brief';
import { ShowcaseCard } from '@/components/blocks/projects/showcase-card';
import { PAGES } from '@/data/pages';
import { PROJECTS } from '@/data/projects';
import { PageHeader } from '@/components/layout/page-header';

// The /projects page: title, one line and the open-source note, then a
// year of GitHub activity and the four projects, each card with its case
// study underneath. Everything sits on the reading column's edge.
export function ProjectsShowcase() {
  return (
    <div className="flex flex-col gap-14">
      <PageHeader {...PAGES.projects}>
        <OssHighlight />
      </PageHeader>

      <GitHubActivity />

      <section
        aria-label="All projects"
        data-section={PAGES.projects.title}
        className="grid gap-x-5 gap-y-12 sm:grid-cols-2"
      >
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
