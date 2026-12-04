'use client';

import { useEffect, useRef, useState } from 'react';

// Plays a diagram's entrance once, when most of it has scrolled into view:
// boxes fade up column by column and the connectors draw after them
// (globals.css, .diagram). The server renders the finished diagram, so it
// reads in full without JS, and reduced motion keeps it that way.
export function DiagramReveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'static' | 'ready' | 'shown'>('static');

  useEffect(() => {
    const node = ref.current;
    if (!node || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setState('shown');
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    const frame = requestAnimationFrame(() => {
      setState('ready');
      observer.observe(node);
    });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={ref} data-reveal={state} className="diagram-scroll">
      {children}
    </div>
  );
}
