import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// Our type scale (globals.css @theme) names sizes like text-body and
// text-caption. tailwind-merge reads unknown text-* classes as colors, so
// without this it drops the size when a color sits beside it and keeps
// shadcn's default size instead.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        {
          text: [
            'heading-xl',
            'heading-lg',
            'heading-md',
            'heading-sm',
            'body-lg',
            'body',
            'body-md',
            'body-sm',
            'caption',
            'code',
          ],
        },
      ],
    },
  },
});

// shadcn's class helper. Only files in components/ui import it; app code
// composes classes with plain strings (see AGENTS.md).
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
