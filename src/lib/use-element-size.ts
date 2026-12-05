'use client';

import { useCallback, useState } from 'react';

export type ElementSize = { width: number; height: number };

// Live layout size of whichever element the returned ref is attached to.
// Measured as soon as the element mounts (before paint) and again on every
// resize, and it follows the ref to a new element when the old one is
// swapped out. Layout size ignores transforms, so an element mid-animation
// reports its real box. The notch reads it to animate its own width and
// height, which CSS can't do for a box that sizes to its content.
export function useElementSize<T extends HTMLElement>() {
  const [size, setSize] = useState<ElementSize>();

  const ref = useCallback((node: T | null) => {
    if (!node) return;
    const measure = () => setSize({ width: node.offsetWidth, height: node.offsetHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, size } as const;
}
