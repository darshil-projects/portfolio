import { FEED_PATH, PAGES } from '@/data/pages';
import { escapeHtml } from '@/lib/format';
import { getAllPosts, postPage } from '@/lib/posts';
import { absoluteUrl } from '@/lib/seo/metadata';
import { SITE } from '@/data/site';

// RSS 2.0 for /writing. Readers, aggregators and answer engines pick up new
// posts from here without crawling the site.

// RSS wants RFC 822 dates; frontmatter dates are YYYY-MM-DD, read as UTC.
const rfc822 = (iso: string) => new Date(iso).toUTCString();

export function writingFeed(): string {
  const posts = getAllPosts();
  const items = posts
    .map((post) => {
      const url = absoluteUrl(postPage(post).path);
      const categories = (post.tags ?? [])
        .map((tag) => `      <category>${escapeHtml(tag)}</category>`)
        .join('\n');
      return [
        '    <item>',
        `      <title>${escapeHtml(post.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <pubDate>${rfc822(post.publishedAt)}</pubDate>`,
        `      <description>${escapeHtml(post.summary)}</description>`,
        categories,
        '    </item>',
      ]
        .filter(Boolean)
        .join('\n');
    })
    .join('\n');

  const latest = posts[0] && rfc822(posts[0].updatedAt ?? posts[0].publishedAt);

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeHtml(`Writing – ${SITE.name}`)}</title>
    <link>${absoluteUrl(PAGES.writing.path)}</link>
    <description>${escapeHtml(PAGES.writing.description)}</description>
    <language>${SITE.language}</language>
    <atom:link href="${absoluteUrl(FEED_PATH)}" rel="self" type="application/rss+xml" />${latest ? `\n    <lastBuildDate>${latest}</lastBuildDate>` : ''}
${items}
  </channel>
</rss>
`;
}
