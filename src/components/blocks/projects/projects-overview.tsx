import { MoreLink } from '@/components/blocks/more-link';
import { OssBadge } from '@/components/blocks/projects/oss-badge';
import { ProjectCard } from '@/components/blocks/projects/project-card';
import { ProjectRow } from '@/components/blocks/projects/project-row';
import { PAGES } from '@/data/pages';
import { projectsIn } from '@/data/projects';

// Home: what I build and what I do, then a link to /projects.
export function ProjectsOverview() {
  return (
    <section
      aria-label="Projects"
      data-section={PAGES.projects.title}
      className="flex flex-col gap-10"
    >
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

      <MoreLink href={PAGES.projects.path}>See all projects</MoreLink>
    </section>
  );
}
