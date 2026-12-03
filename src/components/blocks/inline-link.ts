// Classes for links inside prose. They live outside link-preview.tsx
// because that file is a client module: a string exported from it reaches
// server components as a client reference, not as the string.

// Inline link inside prose. The dotted underline says "this word goes
// somewhere"; hovering darkens it.
export const inlineLinkClass =
  'text-foreground underline decoration-foreground-ghost decoration-dotted decoration-[1.5px] underline-offset-[0.2em] transition-[text-decoration-color] duration-150 ease-out hover:decoration-foreground-subtle focus-visible:rounded-sm';
