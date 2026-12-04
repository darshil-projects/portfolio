import type { Metadata } from 'next';
import { Home } from '@/components/Home';
import { JsonLd } from '@/lib/seo/json-ld';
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
      <Home posts={getAllPosts().slice(0, 3)} />
    </>
  );
}
