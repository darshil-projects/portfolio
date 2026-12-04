'use client';

import { useEffect, useRef } from 'react';
import { IconSearch } from '@tabler/icons-react';
import posthog from 'posthog-js';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Kbd } from '@/components/ui/kbd';

// The old site's search field: a pill inside a ringed frame. "/" anywhere
// on the page focuses it; Escape clears it.
export function PostSearch({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement;
      const typing = target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName);
      if (event.key === '/' && !typing && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        ref.current?.focus();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="search-frame rounded-3xl border border-border bg-background p-1.5">
      <InputGroup className="h-11 rounded-full border-transparent bg-background-elevated has-[[data-slot=input-group-control]:focus-visible]:border-transparent has-[[data-slot=input-group-control]:focus-visible]:ring-0">
        <InputGroupAddon className="pl-4 text-foreground-subtle">
          <IconSearch size={16} stroke={2} />
        </InputGroupAddon>
        <InputGroupInput
          ref={ref}
          type="text"
          enterKeyHint="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && value.trim()) {
              posthog.capture('writing_search_performed');
            }
            if (event.key === 'Escape') {
              onChange('');
              event.currentTarget.blur();
            }
          }}
          placeholder="Search posts"
          aria-label="Search posts"
          aria-keyshortcuts="/"
          className="text-body text-foreground placeholder:text-foreground-ghost"
        />
        <InputGroupAddon align="inline-end" className="pr-3">
          <Kbd className="h-6 min-w-6 rounded-md bg-background font-mono text-caption text-foreground-subtle shadow-[var(--shadow-border)] in-data-[slot=input-group]:bg-background">
            /
          </Kbd>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}
