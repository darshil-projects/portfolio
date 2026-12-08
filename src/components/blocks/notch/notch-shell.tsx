'use client';

import { useEffect, useRef, useState } from 'react';
import { useElementSize } from '@/lib/use-element-size';

/** One side of the notch: a trigger on the bar and the panel it opens. */
export type NotchSide = {
  id: string;
  /** Accessible name of the trigger, e.g. "Color theme: Light". */
  label: string;
  trigger: React.ReactNode;
  /** The open panel. `close` morphs back to the bar and refocuses the trigger. */
  panel: (close: () => void) => React.ReactNode;
};

const PILL =
  'flex items-center justify-center gap-2 rounded-full px-2.5 py-2 text-caption font-medium whitespace-nowrap sm:px-3';

// Arrow keys move between a panel's items; Home and End jump to the ends.
export function handlePanelKeys(event: React.KeyboardEvent<HTMLElement>) {
  const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('[data-notch-item]'));
  const current = items.findIndex((node) => node === document.activeElement);
  const last = items.length - 1;
  const next: Partial<Record<string, number>> = {
    ArrowDown: current >= last ? 0 : current + 1,
    ArrowUp: current <= 0 ? last : current - 1,
    Home: 0,
    End: last,
  };
  const target = next[event.key];
  if (target === undefined) return;
  event.preventDefault();
  items[target]?.focus();
}

/** Classes for a panel row (globals.css, .notch-item). */
export const notchItemClass =
  'notch-item flex w-full items-center justify-between gap-6 px-3 py-2 text-start text-caption font-medium whitespace-nowrap';

function Divider() {
  return <span aria-hidden className="notch-divider mx-0.5 h-5 shrink-0" />;
}

// The notch: a small glass bar docked at the bottom center of every page,
// over a soft blur along the bottom edge. Each side of the bar is a
// trigger. Opening one morphs the bar into its panel in place; picking an
// item, Escape, or a click outside morphs it back and refocuses the
// trigger.
//
// Every view (the bar, each panel) sits on the shell's bottom center, so
// the shell grows up and out from where it rests. The shell measures the
// view it shows and moves its own width and height to match on a spring
// curve; the outgoing view stays on top for a moment and fades out while
// the new one fades in (globals.css, .notch-shell and .notch-view).
export function NotchShell({ start, end }: { start: NotchSide; end: NotchSide }) {
  const shellRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<string | null>(null);
  // The trigger to refocus once its panel has closed (none after a click
  // outside, which moves focus on its own).
  const [returnTo, setReturnTo] = useState<string | null>(null);
  const [leaving, setLeaving] = useState<string | null>(null);
  const [shown, setShown] = useState<string | null>(null);
  const { ref: viewRef, size } = useElementSize<HTMLDivElement>();

  // A view change keeps the old view just long enough to fade out.
  if (shown !== open) {
    setLeaving(shown ?? 'bar');
    setShown(open);
  }

  function close() {
    setReturnTo(open);
    setOpen(null);
  }

  // The fading copy leaves after its 120ms fade, by timer rather than
  // animationend, so a paused or skipped animation can't strand it on top.
  useEffect(() => {
    if (leaving === null) return;
    const timer = setTimeout(() => setLeaving(null), 200);
    return () => clearTimeout(timer);
  }, [leaving]);

  useEffect(() => {
    if (open || !returnTo) return;
    // The live bar, not the copy fading out on top of it.
    shellRef.current
      ?.querySelector<HTMLElement>(`.notch-view-in [data-trigger="${returnTo}"]`)
      ?.focus();
  }, [open, returnTo]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      setReturnTo(open);
      setOpen(null);
    }
    function onPointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !shellRef.current?.contains(event.target)) setOpen(null);
    }
    addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  function trigger(side: NotchSide) {
    return (
      <button
        data-trigger={side.id}
        type="button"
        aria-expanded={false}
        aria-label={side.label}
        onClick={() => {
          setReturnTo(null);
          setOpen(side.id);
        }}
        className={`${PILL} notch-trigger text-foreground-strong`}
      >
        {side.trigger}
      </button>
    );
  }

  function view(key: string, live: boolean) {
    const side = [start, end].find((s) => s.id === key);
    if (side) return side.panel(live ? close : () => {});
    return (
      <div className="flex items-center p-1">
        {trigger(start)}
        <Divider />
        {trigger(end)}
      </div>
    );
  }

  const current = open ?? 'bar';

  return (
    <div className="notch-dock pointer-events-none fixed inset-x-0 bottom-0 z-(--z-sticky) flex justify-center px-4">
      <div aria-hidden className="notch-edge-blur">
        <div />
        <div />
        <div />
      </div>
      <div
        ref={shellRef}
        // Tabbing out of an open panel closes it. A null relatedTarget is a
        // view being swapped out, not focus leaving.
        onBlur={(event) => {
          const next = event.relatedTarget;
          if (open && next instanceof Node && !shellRef.current?.contains(next)) setOpen(null);
        }}
        // The closed bar is a pill: half its own height, in px so the
        // corners can spring to the panel's radius and back.
        style={
          size && {
            width: size.width,
            height: size.height,
            borderRadius: current === 'bar' ? size.height / 2 : undefined,
          }
        }
        className="notch-shell pointer-events-auto relative overflow-hidden"
      >
        {leaving !== null && leaving !== current && (
          <div key={`out-${leaving}`} aria-hidden inert className="notch-view notch-view-out">
            {view(leaving, false)}
          </div>
        )}
        <div key={current} ref={viewRef} className="notch-view notch-view-in">
          {view(current, true)}
        </div>
      </div>
    </div>
  );
}
