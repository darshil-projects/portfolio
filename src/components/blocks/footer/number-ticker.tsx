'use client';

import { useEffect, useRef, useState } from 'react';

const compact = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 });
const minutes = new Intl.NumberFormat('en-US', {
  style: 'unit',
  unit: 'minute',
  unitDisplay: 'short',
  maximumFractionDigits: 0,
});
const seconds = new Intl.NumberFormat('en-US', {
  style: 'unit',
  unit: 'second',
  unitDisplay: 'short',
  maximumFractionDigits: 0,
});

// Each formatter gets the final value too, so the unit is chosen once:
// a 3-minute average counts up in minutes, never "59 sec" then "1 min".
const FORMATS = {
  compact: (n: number) => compact.format(n < 1000 ? Math.round(n) : n),
  duration: (s: number, final: number) => (final < 60 ? seconds.format(s) : minutes.format(s / 60)),
} as const;

const DURATION = 900;
const easeOut = (t: number) => 1 - (1 - t) ** 3;

// A stat that counts up from zero the first time it scrolls into view, over
// 900ms with an ease-out, then rests on the exact value. The server renders
// the final number, so it reads without JS; reduced motion skips the count.
export function NumberTicker({ value, format }: { value: number; format: keyof typeof FORMATS }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const node = ref.current;
    if (!node || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / DURATION, 1);
          setShown(value * easeOut(t));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {FORMATS[format](shown, value)}
    </span>
  );
}
