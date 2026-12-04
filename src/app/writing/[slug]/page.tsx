import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { WritingArticle } from '@/components/Writing';
import { JsonLd } from '@/lib/seo/json-ld';
import { PAGES } from '@/data/pages';
import { getAllPosts, getPost, postPage } from '@/lib/posts';
import { pageMetadata } from '@/lib/seo/metadata';
import { pageGraph, postFields } from '@/lib/seo/structured-data';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/writing/[slug]'>): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return pageMetadata({
    ...postPage(post),
    article: { publishedTime: post.publishedAt, modifiedTime: post.updatedAt, tags: post.tags },
  });
}

export default async function PostPage({ params }: PageProps<'/writing/[slug]'>) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const more = getAllPosts()
    .filter((other) => other.slug !== post.slug)
    .slice(0, 3);
  return (
    <>
      <JsonLd
        data={pageGraph({
          type: 'BlogPosting',
          page: postPage(post),
          parents: [PAGES.writing],
          fields: postFields(post),
        })}
      />
      <WritingArticle post={post} more={more} />
    </>
  );
}
