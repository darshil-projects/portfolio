import { PROJECTS } from '@/data/projects';
import { PAGES, type PageInfo } from '@/lib/pages';
import { absoluteUrl, DEFAULT_TITLE } from '@/lib/seo';
import { PROJECT_LINKS, SITE, SOCIAL } from '@/lib/site';
import type { PostMeta } from '@/types/post';

// schema.org JSON-LD. The layout renders siteGraph() on every page: who I
// am and what the site is. Each page adds pageGraph() for itself, pointing
// back at those two nodes by @id, so the facts live in one place.

type Node = Record<string, unknown>;
export type JsonLdGraph = { '@context': 'https://schema.org'; '@graph': Node[] };

const PERSON_ID = absoluteUrl('/#person');
const WEBSITE_ID = absoluteUrl('/#website');
const person = { '@id': PERSON_ID };

const graph = (...nodes: Node[]): JsonLdGraph => ({
  '@context': 'https://schema.org',
  '@graph': nodes,
});

export function siteGraph(): JsonLdGraph {
  return graph(
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: absoluteUrl('/'),
      name: SITE.name,
      description: SITE.summary,
      inLanguage: SITE.language,
      publisher: person,
    },
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: SITE.name,
      url: absoluteUrl('/'),
      image: absoluteUrl('/images/avatar.jpg'),
      jobTitle: SITE.role,
      description: SITE.summary,
      email: `mailto:${SITE.email}`,
      worksFor: { '@type': 'Organization', name: 'Oravity', url: PROJECT_LINKS.oravity },
      sameAs: [SOCIAL.x, SOCIAL.linkedin, SOCIAL.github, SOCIAL.peerlist],
    },
  );
}

type PageType = 'ProfilePage' | 'CollectionPage' | 'ContactPage' | 'Blog' | 'BlogPosting';

interface PageGraphOptions {
  type: PageType;
  page: PageInfo;
  /** Pages between home and this one, for the breadcrumb trail. */
  parents?: PageInfo[];
  /** Fields specific to the page type, merged into the page node. */
  fields?: Node;
}

export function pageGraph({ type, page, parents = [], fields }: PageGraphOptions): JsonLdGraph {
  const url = absoluteUrl(page.path);
  const isHome = page.path === PAGES.home.path;
  const nodes: Node[] = [
    {
      '@type': type,
      '@id': `${url}#page`,
      url,
      name: isHome ? DEFAULT_TITLE : page.title,
      description: page.description,
      inLanguage: SITE.language,
      isPartOf: { '@id': WEBSITE_ID },
      ...(isHome ? {} : { breadcrumb: { '@id': `${url}#breadcrumb` } }),
      ...fields,
    },
  ];
  if (!isHome) {
    const trail = [PAGES.home, ...parents, page];
    nodes.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: trail.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.title,
        item: absoluteUrl(crumb.path),
      })),
    });
  }
  return graph(...nodes);
}

// ─── Page-type fields ───────────────────────────────────────────────────────

export const profileFields = (): Node => ({ mainEntity: person, about: person });

export function projectsFields(): Node {
  return {
    author: person,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: PROJECTS.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': project.preview.kind === 'repo' ? 'SoftwareSourceCode' : 'WebSite',
          name: project.name,
          url: project.href,
          description: project.brief.find((line) => line.label === 'Approach')?.text,
          creator: person,
          ...(project.preview.kind === 'repo'
            ? { codeRepository: `https://${project.preview.url}` }
            : {}),
        },
      })),
    },
  };
}

export const contactFields = (): Node => ({ mainEntity: person });

const postUrl = (slug: string) => absoluteUrl(`${PAGES.writing.path}/${slug}`);

export function blogFields(posts: PostMeta[]): Node {
  return {
    author: person,
    publisher: person,
    blogPost: posts.map((post) => ({
      '@type': 'BlogPosting',
      '@id': `${postUrl(post.slug)}#page`,
      url: postUrl(post.slug),
      headline: post.title,
      datePublished: post.publishedAt,
    })),
  };
}

export function postFields(post: PostMeta): Node {
  const url = postUrl(post.slug);
  return {
    headline: post.title,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    image: `${url}/opengraph-image`,
    keywords: post.tags,
    author: person,
    publisher: person,
    mainEntityOfPage: url,
  };
}
