import { IconBookmark } from '@tabler/icons-react';
import { MDXRemote } from 'next-mdx-remote/rsc';
import rehypePrettyCode from 'rehype-pretty-code';
import { MoreLink } from '@/components/blocks/more-link';
import { PostRow } from '@/components/blocks/post-row';
import { mdxComponents } from '@/components/blocks/writing/mdx-components';
import { PostContents } from '@/components/blocks/writing/post-contents';
import { PostFilter } from '@/components/blocks/writing/post-filter';
import { PostHeader } from '@/components/blocks/writing/post-header';
import { NoteDivider } from '@/components/layout/note-divider';
import type { Post, PostMeta } from '@/types/post';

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
        <MoreLink href="/writing">See all writing</MoreLink>
      </div>
    </section>
  );
}

// /writing: title and the old page's line, laid out like the /projects
// header, then why I write, then search over every post, grouped by year.
export function WritingIndex({ posts }: { posts: PostMeta[] }) {
  return (
    <div className="flex flex-col gap-12">
      <header className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-heading-sm font-medium">Writing</h1>
          <p className="text-body text-foreground-muted">
            Some things I figured out. Worth writing down.
          </p>
        </div>
        <p className="text-body text-foreground-muted">
          I write when something clicks hard enough that it would be a waste not to. Each post
          explains one thing the way I wish someone had explained it to me.
        </p>
      </header>
      <PostFilter posts={posts} />
    </div>
  );
}

// /writing/[slug], top to bottom: header (back link, date and tags,
// title, summary), the sections as a contents list, the post, a closing
// note, more posts, and the way back. Code is highlighted
// at build time in VS Code's light and dark palettes; globals.css picks one
// per theme.
export function WritingArticle({ post, more }: { post: Post; more: PostMeta[] }) {
  return (
    <article className="flex flex-col gap-12">
      <PostHeader {...post} />
      <PostContents content={post.content} />
      <div className="post-prose">
        <MDXRemote
          source={post.content}
          components={mdxComponents}
          options={{
            mdxOptions: {
              rehypePlugins: [
                [
                  rehypePrettyCode,
                  { theme: { light: 'light-plus', dark: 'dark-plus' }, keepBackground: false },
                ],
              ],
            },
          }}
        />
      </div>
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
          <MoreLink href="/writing" back>
            Read more writing
          </MoreLink>
        </div>
      </footer>
    </article>
  );
}
