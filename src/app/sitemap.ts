import type { MetadataRoute } from 'next';
import { PAGES } from '@/data/pages';
import { getAllPosts, postPage } from '@/lib/posts';
import { absoluteUrl } from '@/lib/seo/metadata';

// Every page in PAGES plus every published post. Dates come from post
// frontmatter only; pages without a real date leave lastModified out rather
// than claim a fake one. changefreq and priority are skipped: Google ignores
// them.
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latestPost = posts[0] && (posts[0].updatedAt ?? posts[0].publishedAt);

  const pages = Object.values(PAGES).map((page) => ({
    url: absoluteUrl(page.path),
    ...(page.path === PAGES.writing.path && latestPost ? { lastModified: latestPost } : {}),
  }));

  const articles = posts.map((post) => ({
    url: absoluteUrl(postPage(post).path),
    lastModified: post.updatedAt ?? post.publishedAt,
  }));

  return [...pages, ...articles];
}
