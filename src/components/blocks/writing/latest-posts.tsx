import { MoreLink } from '@/components/blocks/more-link';
import { PostRow } from '@/components/blocks/writing/post-row';
import { PAGES } from '@/data/pages';
import type { PostMeta } from '@/lib/posts';

const SHOWN = 3;

// Home: the latest posts and a link to the rest. Hidden until the first
// post is published. Past three posts, the fourth fades out under the page
// color, leading into "See all writing". That row is decoration only:
// hidden from screen readers and out of the tab order.
export function LatestPosts({ posts }: { posts: PostMeta[] }) {
  if (posts.length === 0) return null;

  const faded = posts[SHOWN];

  return (
    <section
      aria-labelledby="writing-heading"
      data-section={PAGES.writing.title}
      className="flex flex-col gap-4"
    >
      <h2 id="writing-heading" className="section-label">
        Things I&rsquo;ve written
      </h2>
      <ul className="flex flex-col gap-0.5">
        {posts.slice(0, SHOWN).map((post) => (
          <li key={post.slug}>
            <PostRow {...post} />
          </li>
        ))}
        {faded && (
          <li aria-hidden inert className="post-fade">
            <PostRow {...faded} morph={false} />
          </li>
        )}
      </ul>
      <div className={faded ? '-mt-6' : 'mt-1'}>
        <MoreLink href={PAGES.writing.path}>See all writing</MoreLink>
      </div>
    </section>
  );
}
