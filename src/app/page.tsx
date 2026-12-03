import type { Metadata } from 'next';
import { HomeSection } from '@/components/Home';
import { ProjectsSection } from '@/components/Projects';
import { WritingSection } from '@/components/Writing';
import { JsonLd } from '@/lib/seo/json-ld';
import { NoteDivider } from '@/components/layout/note-divider';
import { SectionDivider } from '@/components/layout/section-divider';
import { PAGES } from '@/data/pages';
import { getAllPosts } from '@/lib/posts';
import { DEFAULT_TITLE, pageMetadata } from '@/lib/seo/metadata';
import { pageGraph, profileFields } from '@/lib/seo/structured-data';

export const metadata: Metadata = pageMetadata({
  ...PAGES.home,
  title: DEFAULT_TITLE,
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={pageGraph({ type: 'ProfilePage', page: PAGES.home, fields: profileFields() })}
      />
      <HomeSection />
      <SectionDivider />
      <ProjectsSection showAllLink />
      <NoteDivider />
      <WritingSection posts={getAllPosts().slice(0, 3)} />
    </>
  );
}
