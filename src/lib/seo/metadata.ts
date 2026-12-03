import type { Metadata } from 'next';
import { FEED_PATH, type PageInfo } from '@/data/pages';
import { SITE, SOCIAL } from '@/data/site';

// Metadata for every route. The root layout sets the defaults; each page
// calls pageMetadata(). Next merges metadata shallowly, so a page that sets
// openGraph, twitter or alternates replaces the layout's whole object. That
// is why the shared parts below are spread into both.

export const DEFAULT_TITLE = `${SITE.name} – ${SITE.role}`;

export function absoluteUrl(path = '/'): string {
  return new URL(path, SITE.url).toString();
}

const FEED_ALTERNATE = {
  'application/rss+xml': [{ url: FEED_PATH, title: `Writing – ${SITE.name}` }],
};

const OPEN_GRAPH = { siteName: SITE.name, locale: SITE.locale } as const;
const TWITTER = { card: 'summary_large_image', creator: SOCIAL.xHandle } as const;

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: DEFAULT_TITLE, template: `%s – ${SITE.name}` },
  description: SITE.summary,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: { types: FEED_ALTERNATE },
  openGraph: { ...OPEN_GRAPH, type: 'website', title: DEFAULT_TITLE, description: SITE.summary },
  twitter: { ...TWITTER, title: DEFAULT_TITLE, description: SITE.summary },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
};

interface PageMetadataOptions extends PageInfo {
  /** Keeps the title out of the " – Darshil Patel" template (home). */
  absoluteTitle?: boolean;
  article?: { publishedTime: string; modifiedTime?: string; tags?: string[] };
}

export function pageMetadata({
  path,
  title,
  description,
  absoluteTitle,
  article,
}: PageMetadataOptions): Metadata {
  const shareTitle = absoluteTitle ? title : `${title} – ${SITE.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path, types: FEED_ALTERNATE },
    openGraph: {
      ...OPEN_GRAPH,
      url: path,
      title: shareTitle,
      description,
      ...(article
        ? {
            type: 'article',
            publishedTime: article.publishedTime,
            modifiedTime: article.modifiedTime ?? article.publishedTime,
            authors: [SITE.url],
            tags: article.tags,
          }
        : { type: 'website' }),
    },
    twitter: { ...TWITTER, title: shareTitle, description },
  };
}
