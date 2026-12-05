import { slugify, splitStep } from '@/lib/format';

// Gives every h2 in a post its id while the MDX compiles, and hands the list
// to `collect` for the "In this post" contents. One pass means the contents
// links and the heading ids can't disagree: text inside `code` or a link
// counts, ## lines inside code blocks don't, and a repeated heading gets
// -2, -3 on the end. "3. Clone through the alias" becomes step 3 with the
// number taken out of the heading's text; PostHeading draws it in a tile.

export interface PostSection {
  id: string;
  step: string | null;
  label: string;
}

type Node = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: Node[];
};

const textOf = (node: Node): string =>
  node.type === 'text' ? (node.value ?? '') : (node.children ?? []).map(textOf).join('');

function firstText(node: Node): Node | undefined {
  if (node.type === 'text') return node;
  for (const child of node.children ?? []) {
    const found = firstText(child);
    if (found) return found;
  }
}

export function rehypeHeadings(collect: PostSection[]) {
  return () => (tree: Node) => {
    const seen = new Map<string, number>();

    const visit = (node: Node) => {
      if (node.type === 'element' && node.tagName === 'h2') {
        const { step, label } = splitStep(textOf(node).trim());
        const base = slugify(label) || 'section';
        const count = (seen.get(base) ?? 0) + 1;
        seen.set(base, count);
        const id = count === 1 ? base : `${base}-${count}`;

        node.properties = {
          ...node.properties,
          id,
          dataSection: label,
          ...(step && { dataStep: step }),
        };
        if (step) {
          const text = firstText(node);
          if (text?.value) text.value = text.value.replace(/^\s*\d+\.\s+/, '');
        }
        collect.push({ id, step, label });
        return;
      }
      node.children?.forEach(visit);
    };

    visit(tree);
  };
}
