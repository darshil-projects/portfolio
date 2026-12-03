import type { MDXRemoteProps } from 'next-mdx-remote/rsc';
import * as multipleGitAccountsOneMachine from '@/components/blocks/writing/posts/multiple-git-accounts-one-machine';

// Components that belong to one post only (its diagrams, demos, widgets),
// keyed by the post's slug. Each post gets a folder here named after its
// MDX file, one file per component, and an index.ts whose exports become
// the tags that post can use.
// Shared tags (<Note>, code blocks, links) live in ../mdx/mdx-components.
export const POST_COMPONENTS: Record<string, MDXRemoteProps['components']> = {
  'multiple-git-accounts-one-machine': multipleGitAccountsOneMachine,
};
