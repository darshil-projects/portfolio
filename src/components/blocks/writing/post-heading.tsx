import { Children } from 'react';
import { slugify, splitStep } from '@/lib/slugify';

// A post's h2. "3. Clone through the alias" becomes a numbered step: the
// number sits in a small tile beside the text. Every h2 gets an id from its
// text and links to itself, so a section can be shared.
export function PostHeading({ children }: { children?: React.ReactNode }) {
  const text = Children.toArray(children)
    .filter((child) => typeof child === 'string')
    .join('');
  const { step, label } = splitStep(text);
  const id = slugify(label);

  return (
    <h2 id={id} className={step ? 'post-step' : undefined}>
      <a href={`#${id}`} className="post-anchor">
        {step && (
          <span aria-hidden className="post-step-number icon-tile">
            {step}
          </span>
        )}
        {step && <span className="sr-only">Step {step}: </span>}
        {step ? label : children}
      </a>
    </h2>
  );
}
