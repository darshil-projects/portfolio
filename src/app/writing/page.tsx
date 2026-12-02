import type { Metadata } from 'next';
import { WritingIndex } from '@/components/Writing';
import { JsonLd } from '@/components/blocks/json-ld';
import { PAGES } from '@/lib/pages';
import { getAllPosts } from '@/lib/posts';
import { pageMetadata } from '@/lib/seo';
import { blogFields, pageGraph } from '@/lib/structured-data';

export const metadata: Metadata = pageMetadata(PAGES.writing);

export default function WritingPage() {
  const posts = getAllPosts();
  return (
    <>
      <JsonLd data={pageGraph({ type: 'Blog', page: PAGES.writing, fields: blogFields(posts) })} />
      <WritingIndex posts={posts} />
    </>
  );
}
