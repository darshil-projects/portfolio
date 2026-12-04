import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/seo/metadata';

// Open to every crawler, search and AI alike: the site exists to be found
// and quoted.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
