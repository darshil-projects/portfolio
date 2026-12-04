import { MoreLink } from '@/components/blocks/more-link';
import { PostRow } from '@/components/blocks/writing/post-row';
import { PAGES } from '@/data/pages';
import type { PostMeta } from '@/lib/posts';

// Home: the latest posts and a link to the rest. Hidden until the first
// post is published.
export function LatestPosts({ posts }: { posts: PostMeta[] }) {
  if (posts.length === 0) return null;

  return (
    <section aria-labelledby="writing-heading" className="flex flex-col gap-4">
      <h2 id="writing-heading" className="section-label">
        Things I&rsquo;ve written
      </h2>
      <ul className="flex flex-col gap-0.5">
        {posts.map((post) => (
          <li key={post.slug}>
            <PostRow {...post} />
          </li>
        ))}
      </ul>
      <div className="mt-1">
        <MoreLink href={PAGES.writing.path}>See all writing</MoreLink>
      </div>
    </section>
  );
}
