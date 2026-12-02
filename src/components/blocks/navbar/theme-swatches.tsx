'use client';

import { useSyncExternalStore } from 'react';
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

// Five bare dots, one per theme. The current one is full size and the rest
// sit smaller, so the choice shows without any frame around it. It's a
// radio group: one Tab stop, arrow keys move between themes, and each dot
// is named for screen readers. The row's margin lines the last dot's edge
// up with the end of the about text's first line (the s of "systems,") on
// wider screens, and keeps it just inside the text on phones.
//
// Which dot is current comes from CSS (<html data-theme>), so the saved
// theme shows on first paint. React's value only feeds aria-checked, and
// catches up on hydration.
export function ThemeSwatches() {
  const theme = useSyncExternalStore(subscribeTheme, currentTheme, () => DEFAULT_THEME);

  return (
    <RadioGroup
      aria-label="Color theme"
      value={theme}
      onValueChange={(value) => setTheme(value as Theme)}
      className="-mr-0.5 flex shrink-0 sm:mr-2.25"
    >
      {THEMES.map((name) => (
        <Radio.Root
          key={name}
          value={name}
          aria-label={LABELS[name]}
          className="theme-swatch grid size-6 place-items-center rounded-full max-[22rem]:size-5"
        >
          <span aria-hidden className="theme-dot" data-swatch={name} />
        </Radio.Root>
      ))}
    </RadioGroup>
  );
}
