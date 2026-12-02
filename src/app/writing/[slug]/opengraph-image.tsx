import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/components/blocks/og-image';
import { formatDate } from '@/lib/format-date';
import { getAllPosts, getPost } from '@/lib/posts';

export const alt = 'Post from Darshil Patel’s writing';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) return new Response('Not found', { status: 404 });
  return renderOgImage({
    eyebrow: formatDate(post.publishedAt),
    title: post.title,
    description: post.summary,
  });
}
