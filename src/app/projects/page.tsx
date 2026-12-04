import type { Metadata } from 'next';
import { ProjectsShowcase } from '@/components/Projects';
import { JsonLd } from '@/lib/seo/json-ld';
import { PAGES } from '@/data/pages';
import { pageMetadata } from '@/lib/seo/metadata';
import { pageGraph, projectsFields } from '@/lib/seo/structured-data';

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
