import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// shadcn's class helper. Only files in components/ui import it; app code
// composes classes with plain strings (see AGENTS.md).
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
