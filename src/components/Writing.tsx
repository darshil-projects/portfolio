import { IconBookmark } from '@tabler/icons-react';
import { MoreLink } from '@/components/blocks/more-link';
import { PostRow } from '@/components/blocks/writing/post-row';
import { compilePost } from '@/components/blocks/writing/article/post-body';
import { PostContents } from '@/components/blocks/writing/article/post-contents';
import { PostFilter } from '@/components/blocks/writing/post-filter';
import { PostHeader } from '@/components/blocks/writing/article/post-header';
import { NoteDivider } from '@/components/layout/note-divider';
import { PageHeader } from '@/components/layout/page-header';
import { PAGES } from '@/data/pages';
import type { Post, PostMeta } from '@/lib/posts';

// Home: the latest posts and a link to the rest. Hidden until the first
// post is published.
export function WritingSection({ posts }: { posts: PostMeta[] }) {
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

// /writing: title and the old page's line, laid out like the /projects
// header, then why I write, then search over every post, grouped by year.
export function WritingIndex({ posts }: { posts: PostMeta[] }) {
  return (
    <div className="flex flex-col gap-12">
      <PageHeader {...PAGES.writing}>
        <p className="text-body text-foreground-muted">
          I write when something clicks hard enough that it would be a waste not to. Each post
          explains one thing the way I wish someone had explained it to me.
        </p>
      </PageHeader>
      <PostFilter posts={posts} />
    </div>
  );
}

// /writing/[slug], top to bottom: header (back link, date and tags,
// title, summary), the sections as a contents list, the post, a closing
// note, more posts, and the way back.
export async function WritingArticle({ post, more }: { post: Post; more: PostMeta[] }) {
  const { body, sections } = await compilePost(post.slug, post.content);

  return (
    <article className="flex flex-col gap-12">
      <PostHeader {...post} />
      <PostContents sections={sections} />
      <div className="post-prose">{body}</div>
      <NoteDivider icon={IconBookmark}>Figured out once. Written down for next time.</NoteDivider>
      <footer className="flex flex-col gap-4">
        {more.length > 0 && (
          <section aria-labelledby="more-heading" className="flex flex-col gap-4">
            <h2 id="more-heading" className="section-label">
              Keep reading
            </h2>
            <ul className="flex flex-col gap-0.5">
              {more.map((next) => (
                <li key={next.slug}>
                  <PostRow {...next} />
                </li>
              ))}
            </ul>
          </section>
        )}
        <div className="mt-1">
          <MoreLink href={PAGES.writing.path} back>
            Read more writing
          </MoreLink>
        </div>
      </footer>
    </article>
  );
}
