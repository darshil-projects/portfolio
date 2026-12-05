'use client';

import { useEffect, useRef } from 'react';
import { handlePanelKeys, notchItemClass } from '@/components/blocks/notch/notch-shell';
import { ThemePalette } from '@/components/blocks/notch/theme-palette';
import { THEME_LABELS, THEMES, type Theme, setTheme } from '@/lib/theme';

// The five color themes, each as its palette and name. A radio menu: the
// current theme is checked and takes focus on open; picking one applies it
// and morphs the notch back.
export function ThemeMenu({ theme, onPick }: { theme: Theme; onPick: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus();
  }, []);

  return (
    <div
      ref={ref}
      role="menu"
      aria-label="Color theme"
      onKeyDown={handlePanelKeys}
      className="flex flex-col gap-1 p-2"
    >
      {THEMES.map((id, i) => {
        const checked = id === theme;
        return (
          <button
            key={id}
            type="button"
            role="menuitemradio"
            data-notch-item
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            onClick={() => {
              setTheme(id);
              onPick();
            }}
            style={{ '--i': i } as React.CSSProperties}
            className={notchItemClass}
          >
            <span className="flex items-center gap-2.5">
              <ThemePalette theme={id} />
              {THEME_LABELS[id]}
            </span>
            {checked && (
              <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-foreground-strong" />
            )}
          </button>
        );
      })}
    </div>
  );
}
