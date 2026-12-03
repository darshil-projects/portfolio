import fs from 'node:fs';
import path from 'node:path';
import { cache } from 'react';
import matter from 'gray-matter';
import { postPath, type PageInfo } from '@/data/pages';

export type PostFrontmatter = {
  title: string;
  /** YYYY-MM-DD */
  publishedAt: string;
  /** Set when a post changes after publishing. Feeds dateModified and the sitemap. */
  updatedAt?: string;
  summary: string;
  tags?: string[];
  draft?: boolean;
};

export type PostMeta = PostFrontmatter & {
  slug: string;
};

export type Post = PostMeta & {
  content: string;
};

// Posts are MDX files in content/writing, one per slug. Drafts show in dev
// and stay out of production builds. Frontmatter is checked on read, so a
// typo fails the build with the file and field named, not somewhere later.
const CONTENT_DIR = path.join(process.cwd(), 'content', 'writing');
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

function parseFrontmatter(data: Record<string, unknown>, file: string): PostFrontmatter {
  const fail = (field: string, rule: string): never => {
    throw new Error(`content/writing/${file}: "${field}" ${rule}`);
  };

  const text = (field: string) => {
    const value = data[field];
    return typeof value === 'string' && value.trim() ? value.trim() : fail(field, 'must be text');
  };

  // YAML reads an unquoted 2026-02-11 as a Date; accept both spellings.
  const date = (field: string) => {
    const value = data[field];
    const iso = value instanceof Date ? value.toISOString().slice(0, 10) : value;
    return typeof iso === 'string' && DATE.test(iso) ? iso : fail(field, 'must be YYYY-MM-DD');
  };

  const { tags, draft, updatedAt } = data;
  if (tags !== undefined && !(Array.isArray(tags) && tags.every((t) => typeof t === 'string'))) {
    fail('tags', 'must be a list of text');
  }
  if (draft !== undefined && typeof draft !== 'boolean') fail('draft', 'must be true or false');

  return {
    title: text('title'),
    publishedAt: date('publishedAt'),
    ...(updatedAt !== undefined && { updatedAt: date('updatedAt') }),
    summary: text('summary'),
    ...(tags !== undefined && { tags: tags as string[] }),
    ...(typeof draft === 'boolean' && { draft }),
  };
}

// One read per file per render, however many pages ask for the list.
const readPost = cache((slug: string): { meta: PostMeta; content: string } => {
  const file = `${slug}.mdx`;
  const { data, content } = matter(fs.readFileSync(path.join(CONTENT_DIR, file), 'utf8'));
  return {
    meta: { ...parseFrontmatter(data, file), slug },
    content: content.replace(/<!--[\s\S]*?-->/g, '').trim(),
  };
});

const isVisible = (meta: PostMeta) => !meta.draft || process.env.NODE_ENV !== 'production';

function getPostSlugs(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  const slugs = fs
    .readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => file.slice(0, -'.mdx'.length));
  const bad = slugs.find((slug) => !SLUG.test(slug));
  if (bad) throw new Error(`content/writing/${bad}.mdx: name files in lowercase-words-with-dashes`);
  return slugs;
}

// Every visible post, newest first, without the body.
export function getAllPosts(): PostMeta[] {
  return getPostSlugs()
    .map((slug) => readPost(slug).meta)
    .filter(isVisible)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getPost(slug: string): Post | null {
  if (!SLUG.test(slug) || !fs.existsSync(path.join(CONTENT_DIR, `${slug}.mdx`))) return null;
  const { meta, content } = readPost(slug);
  return isVisible(meta) ? { ...meta, content } : null;
}

// A post as a page, for metadata, structured data and share cards.
export function postPage(post: PostMeta): PageInfo {
  return {
    path: postPath(post.slug),
    title: post.title,
    description: post.summary,
  };
}
