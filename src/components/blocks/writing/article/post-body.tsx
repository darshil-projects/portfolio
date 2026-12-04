import { compileMDX } from 'next-mdx-remote/rsc';
import rehypePrettyCode from 'rehype-pretty-code';
import { mdxComponents } from '@/components/blocks/writing/mdx/mdx-components';
import { POST_COMPONENTS } from '@/components/blocks/writing/posts';
import { rehypeHeadings, type PostSection } from '@/lib/rehype-headings';

// Compiles a post's MDX once, at build time: code highlighted in VS Code's
// light and dark palettes (globals.css picks one per theme), and every h2
// given its id. Returns the rendered body and its sections, so the contents
// list and the headings come from the same pass. A post gets the shared
// tags plus its own components from ../posts.
export async function compilePost(slug: string, source: string) {
  const sections: PostSection[] = [];
  const { content } = await compileMDX({
    source,
    components: { ...mdxComponents, ...POST_COMPONENTS[slug] },
    options: {
      mdxOptions: {
        rehypePlugins: [
          [
            rehypePrettyCode,
            { theme: { light: 'light-plus', dark: 'dark-plus' }, keepBackground: false },
          ],
          rehypeHeadings(sections),
        ],
      },
    },
  });
  return { body: content, sections };
}
