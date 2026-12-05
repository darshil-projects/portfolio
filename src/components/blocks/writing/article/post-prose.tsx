'use client';

import { useEffect, useRef } from 'react';

const BLOCKS = ':scope > :is(.code-figure, .diagram, .post-note)';

// The post body. Code cards, notes, and diagrams arrive once each, as they
// scroll into view: a short fade up out of a light blur (globals.css,
// [data-reveal]); a diagram's boxes and lines then follow in order. The
// server renders every block visible, so the post reads in full without
// JS, and blocks already on screen at load are left alone.
export function PostProse({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.reveal = 'shown';
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    for (const block of root.querySelectorAll<HTMLElement>(BLOCKS)) {
      if (block.getBoundingClientRect().top < innerHeight) continue;
      block.dataset.reveal = 'ready';
      observer.observe(block);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="post-prose">
      {children}
    </div>
  );
}
