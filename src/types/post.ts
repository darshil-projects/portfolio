export type PostFrontmatter = {
  title: string;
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
