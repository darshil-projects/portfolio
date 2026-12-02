import type { Metadata } from 'next';
import { ProjectsShowcase } from '@/components/Projects';
import { JsonLd } from '@/components/blocks/json-ld';
import { PAGES } from '@/lib/pages';
import { pageMetadata } from '@/lib/seo';
import { pageGraph, projectsFields } from '@/lib/structured-data';

export const metadata: Metadata = pageMetadata(PAGES.projects);

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={pageGraph({ type: 'CollectionPage', page: PAGES.projects, fields: projectsFields() })}
      />
      <ProjectsShowcase />
    </>
  );
}
