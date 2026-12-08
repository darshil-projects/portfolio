import { SITE } from '@/data/site';
import { getAllPosts, getPost } from '@/lib/posts';
import { postOgImage } from '@/lib/seo/og-image';

export { contentType, size } from '@/lib/seo/og-image';
export const alt = `Post from ${SITE.name}’s writing`;

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) return new Response('Not found', { status: 404 });
  return postOgImage(post);
}
