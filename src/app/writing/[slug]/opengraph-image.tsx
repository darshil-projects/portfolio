import { SITE } from '@/data/site';
import { formatDate } from '@/lib/format';
import { getAllPosts, getPost } from '@/lib/posts';
import { renderOgImage } from '@/lib/seo/og-image';

export { contentType, size } from '@/lib/seo/og-image';
export const alt = `Post from ${SITE.name}’s writing`;

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) return new Response('Not found', { status: 404 });
  return renderOgImage({
    crumb: formatDate(post.publishedAt),
    title: post.title,
    chips: (post.tags ?? []).map((label) => ({ label })),
  });
}
