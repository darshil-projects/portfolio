'use client';

import { useEffect, useRef, useState } from 'react';
import { useElementSize } from '@/lib/use-element-size';

const RING = { size: 14, stroke: 1.5 };
const RADIUS = (RING.size - RING.stroke) / 2;

// How far down the page you are, as a ring that fills clockwise from the
// top. Written straight to the circle on scroll, not through React.
function ScrollRing() {
  const ref = useRef<SVGCircleElement>(null);

  useEffect(() => {
    let frame = 0;
    function draw() {
      frame = 0;
      const room = document.documentElement.scrollHeight - innerHeight;
      const progress = room > 0 ? Math.min(scrollY / room, 1) : 1;
      ref.current?.style.setProperty('stroke-dashoffset', String(1 - progress));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    // The page also grows without a scroll (images, a new page), so watch
    // its height too.
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    addEventListener('scroll', schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      removeEventListener('scroll', schedule);
    };
  }, []);

  const circle = { cx: RING.size / 2, cy: RING.size / 2, r: RADIUS, strokeWidth: RING.stroke };
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${RING.size} ${RING.size}`}
      className="size-3.5 shrink-0 -rotate-90"
    >
      <circle {...circle} fill="none" className="stroke-border-strong" />
      <circle
        ref={ref}
        {...circle}
        fill="none"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1}
        strokeLinecap="round"
        className="stroke-foreground-strong"
      />
    </svg>
  );
}

// The name of the section you are reading. The new name rises 4px out of
// a blur while the old one leaves upward, and the label's width eases to
// the new name so the notch grows or shrinks around it (globals.css,
// .notch-label).
function SectionLabel({ name }: { name: string }) {
  const { ref, size } = useElementSize<HTMLSpanElement>();
  const [shown, setShown] = useState(name);
  const [previous, setPrevious] = useState<string | null>(null);

  // A new name keeps the old one on screen just long enough to leave.
  if (shown !== name) {
    setPrevious(shown);
    setShown(name);
  }

  return (
    <span style={size && { width: size.width }} className="notch-label flex justify-center">
      <span ref={ref} className="relative w-max max-w-[45vw] shrink-0 sm:max-w-72">
        {previous !== null && (
          <span
            key={`out-${previous}`}
            aria-hidden
            onAnimationEnd={() => setPrevious(null)}
            className="notch-text-out absolute inset-x-0 top-0 block truncate"
          >
            {previous}
          </span>
        )}
        <span key={name} className="notch-text-in block truncate">
          {name}
        </span>
      </span>
    </span>
  );
}

// Left trigger of the notch: scroll progress and the current section.
// It isn't a live region: a name that changes on every scroll would talk
// over the page.
export function SectionStatus({ name }: { name: string }) {
  return (
    <>
      <ScrollRing />
      <SectionLabel name={name} />
    </>
  );
}
