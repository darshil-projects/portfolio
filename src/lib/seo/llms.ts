import { PROJECTS } from '@/data/projects';
import { formatDate } from '@/lib/format';
import { FEED_PATH, PAGES } from '@/data/pages';
import { getAllPosts, getPost, postPage } from '@/lib/posts';
import { absoluteUrl } from '@/lib/seo/metadata';
import { BOOKING, SITE, SOCIAL } from '@/data/site';

// /llms.txt and /llms-full.txt (llmstxt.org): the site as Markdown for
// answer engines and agents. Built from the same data as the pages, so it
// never drifts from what visitors see.

function index(): string {
  const pages = Object.values(PAGES)
    .map((page) => `- [${page.title}](${absoluteUrl(page.path)}): ${page.description}`)
    .join('\n');

  const projects = PROJECTS.map((project) => {
    const brief = project.brief.map((line) => `${line.label}: ${line.text}`).join(' ');
    return `- [${project.name}](${project.href}) (${project.stage}): ${brief}`;
  }).join('\n');

  const posts = getAllPosts()
    .map((post) => {
      const url = absoluteUrl(postPage(post).path);
      return `- [${post.title}](${url}) (${formatDate(post.publishedAt)}): ${post.summary}`;
    })
    .join('\n');

  return [
    `# ${SITE.name}`,
    `> ${SITE.summary}`,
    `This is ${SITE.name}’s personal site. Each page below has a one-line description. The full text of every post is at ${absoluteUrl('/llms-full.txt')}, and new posts appear in the RSS feed at ${absoluteUrl(FEED_PATH)}.`,
    `## Pages\n\n${pages}`,
    `## Projects\n\n${projects}`,
    posts && `## Writing\n\n${posts}`,
    [
      '## Contact',
      '',
      `- Email: ${SITE.email}`,
      `- Book a call: ${BOOKING.url}`,
      `- X: ${SOCIAL.x}`,
      `- LinkedIn: ${SOCIAL.linkedin}`,
      `- GitHub: ${SOCIAL.github}`,
      `- Peerlist: ${SOCIAL.peerlist}`,
    ].join('\n'),
  ]
    .filter(Boolean)
    .join('\n\n');
}

// MDX to plain Markdown: <Note> asides become blockquotes, and components
// with no text of their own (the diagrams) are dropped. The prose around
// each diagram already says what it shows.
function toMarkdown(mdx: string): string {
  return mdx
    .replace(/<Note>\s*([\s\S]*?)\s*<\/Note>/g, (_, body: string) =>
      body
        .split('\n')
        .map((line) => `> ${line.trim()}`)
        .join('\n'),
    )
    .replace(/^<[A-Z][\w.]*[^>]*\/>\s*$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function llmsIndex(): string {
  return `${index()}\n`;
}

export function llmsFull(): string {
  const posts = getAllPosts()
    .map(({ slug }) => getPost(slug))
    .filter((post) => post !== null)
    .map((post) =>
      [
        `# ${post.title}`,
        `URL: ${absoluteUrl(postPage(post).path)}\nPublished: ${formatDate(post.publishedAt)}`,
        `> ${post.summary}`,
        toMarkdown(post.content),
      ].join('\n\n'),
    );
  return `${[index(), ...posts].join('\n\n---\n\n')}\n`;
}
