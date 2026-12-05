'use client';

import { useEffect, useRef, useState } from 'react';
import { IconCheck, IconCopy } from '@tabler/icons-react';
import { Button } from '@/components/ui/button';
import { track } from '@/lib/track';

// Copies the code of the block it sits in. Reads the text from the <pre>
// at click time, so the server never passes the code down. Both icons stay
// in the DOM and cross-fade (globals.css, .copy-icon).
export function CopyButton() {
  const ref = useRef<HTMLButtonElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    // Every line but the command output (`{n}#out` in the fence).
    const lines = ref.current
      ?.closest('figure')
      ?.querySelectorAll<HTMLElement>('pre [data-line]:not([data-highlighted-line-id="out"])');
    const code = Array.from(lines ?? [], (line) => line.textContent).join('\n');
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      track('code_copied');
      setCopied(true);
    } catch {
      // Clipboard blocked (insecure origin or denied): leave the icon as is.
    }
  }

  return (
    <>
      <Button
        ref={ref}
        variant="ghost"
        size="icon-sm"
        type="button"
        onClick={copy}
        aria-label="Copy code"
        data-copied={copied || undefined}
        className="copy-button relative rounded-lg text-foreground-subtle hover:bg-background-hover hover:text-foreground active:not-aria-[haspopup]:translate-y-0 dark:hover:bg-background-hover"
      >
        <IconCopy size={15} stroke={2} className="copy-icon copy-icon-idle" />
        <IconCheck
          size={15}
          stroke={2}
          className="copy-icon copy-icon-done absolute text-success"
        />
      </Button>
      <span aria-live="polite" className="sr-only">
        {copied ? 'Copied' : ''}
      </span>
    </>
  );
}
