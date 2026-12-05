'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

// Every element with data-section names a stretch of the page: a page
// header, a home block, the project cards, a post's h2, the footer. The
// notch shows the name of the last one whose top has passed the reading
// line, a third of the way down the viewport (where the eye rests, and
// high enough that a short section like the GitHub graph still gets its
// turn on a phone). A heading marks everything until the next one. At the very top of the
// page the first one counts, even when a short header lets the next
// section already cross the line.
//
// Markers are read on every measure, not once per route: a page streams
// in after its path changes, and a list taken early would miss the parts
// that arrive later.
const MARKERS = '[data-section]';

export function useActiveSection(): string {
  const pathname = usePathname();
  const [name, setName] = useState('');

  useEffect(() => {
    let frame = 0;

    function measure() {
      frame = 0;
      const markers = Array.from(document.querySelectorAll<HTMLElement>(MARKERS));
      const line = innerHeight / 3;
      const passed =
        scrollY < 1 ? [] : markers.filter((node) => node.getBoundingClientRect().top <= line);
      setName((passed.at(-1) ?? markers[0])?.dataset.section ?? '');
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }

    measure();
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    addEventListener('scroll', schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      removeEventListener('scroll', schedule);
    };
  }, [pathname]);

  return name;
}
