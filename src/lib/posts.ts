import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { PAGES, type PageInfo } from '@/lib/pages';
import type { Post, PostFrontmatter, PostMeta } from '@/types/post';

// Posts are MDX files in content/blog, one per slug. Drafts show in dev and
// stay out of production builds.
const CONTENT_DIR = path.join(process.cwd(), 'content', 'blog');
function readPost(slug: string): Post {
  const source = fs.readFileSync(path.join(CONTENT_DIR, `${slug}.mdx`), 'utf8');
  const { data, content } = matter(source);
  const body = content.replace(/<!--[\s\S]*?-->/g, '').trim();
  return { ...(data as PostFrontmatter), slug, content: body };
}

function isVisible(post: PostFrontmatter) {
  return !post.draft || process.env.NODE_ENV !== 'production';
}

export function getPostSlugs(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => file.replace(/\.mdx$/, ''));
}

// Newest first, without the body.
export function getAllPosts(): PostMeta[] {
  return getPostSlugs()
    .map(readPost)
    .filter(isVisible)
    .map((post): PostMeta => {
      const { content, ...meta } = post;
      void content;
      return meta;
    })
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getPost(slug: string): Post | null {
  if (!getPostSlugs().includes(slug)) return null;
  const post = readPost(slug);
  return isVisible(post) ? post : null;
}

// A post as a page, for metadata, structured data and share cards.
export function postPage(post: PostMeta): PageInfo {
  return {
    path: `${PAGES.writing.path}/${post.slug}`,
    title: post.title,
    description: post.summary,
  };
}
