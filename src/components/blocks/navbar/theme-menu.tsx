'use client';

import { useState, useSyncExternalStore } from 'react';
import { IconSettings } from '@tabler/icons-react';
import { Popover } from '@base-ui/react/popover';
import { Radio } from '@base-ui/react/radio';
import { RadioGroup } from '@base-ui/react/radio-group';
import {
  DEFAULT_THEME,
  THEMES,
  type Theme,
  currentTheme,
  setTheme,
  subscribeTheme,
} from '@/lib/theme';

const LABELS: Record<Theme, string> = {
  dark: 'Dark',
  light: 'Light',
  sky: 'Sky',
  rose: 'Rose',
  mint: 'Mint',
};

// A gear at the end of the navbar. It opens a small panel with the five
// themes as swatches: a radio group, so one Tab stop and arrow keys move
// between them. Picking one applies it at once and leaves the panel open,
// so themes can be compared; Escape or a click outside closes it. The
// label names the swatch under the pointer, or the current theme.
//
// Which swatch is current comes from CSS (<html data-theme>), so it is
// right before hydration. React's value feeds aria-checked and the label.
export function ThemeMenu() {
  const theme = useSyncExternalStore(subscribeTheme, currentTheme, () => DEFAULT_THEME);
  const [hovered, setHovered] = useState<Theme | null>(null);

  return (
    <Popover.Root onOpenChange={(open) => !open && setHovered(null)}>
      <Popover.Trigger
        aria-label="Theme"
        className="theme-trigger -m-1.5 grid size-9 shrink-0 place-items-center rounded-lg text-foreground-subtle"
      >
        <IconSettings size={18} stroke={1.5} className="theme-gear" aria-hidden />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner side="bottom" align="end" sideOffset={8} className="z-(--z-popover)">
          <Popover.Popup className="theme-popup flex flex-col gap-3 rounded-xl border border-border bg-popover p-3 shadow-lg outline-none">
            <div className="flex items-baseline justify-between gap-6 px-0.5">
              <Popover.Title className="text-caption text-foreground-subtle">Theme</Popover.Title>
              <span aria-hidden className="text-caption text-foreground">
                {LABELS[hovered ?? theme]}
              </span>
            </div>
            <RadioGroup
              aria-label="Color theme"
              value={theme}
              onValueChange={(value) => setTheme(value as Theme)}
              onPointerLeave={() => setHovered(null)}
              className="-m-1 flex"
            >
              {THEMES.map((name) => (
                <Radio.Root
                  key={name}
                  value={name}
                  aria-label={LABELS[name]}
                  onPointerEnter={() => setHovered(name)}
                  onFocus={() => setHovered(name)}
                  className="theme-swatch grid size-8 place-items-center rounded-full outline-offset-0"
                >
                  <span aria-hidden className="theme-dot" data-swatch={name} />
                </Radio.Root>
              ))}
            </RadioGroup>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
