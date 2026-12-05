'use client';

import { useSyncExternalStore } from 'react';
import { NotchShell } from '@/components/blocks/notch/notch-shell';
import { PageMenu } from '@/components/blocks/notch/page-menu';
import { SectionStatus } from '@/components/blocks/notch/section-status';
import { ThemeMenu } from '@/components/blocks/notch/theme-menu';
import { ThemePalette } from '@/components/blocks/notch/theme-palette';
import { useActiveSection } from '@/lib/active-section';
import { DEFAULT_THEME, THEME_LABELS, currentTheme, subscribeTheme } from '@/lib/theme';

// The notch on every page, docked at the bottom center. Left: scroll
// progress and the section you are reading, which opens the site's pages.
// Right: the color theme, which opens the five themes. It mounts once the
// section is known, so it never opens empty and then widens.
export function Notch() {
  const section = useActiveSection();
  const theme = useSyncExternalStore(subscribeTheme, currentTheme, () => DEFAULT_THEME);

  if (!section) return null;

  return (
    <NotchShell
      start={{
        id: 'pages',
        label: `Pages, now reading ${section}`,
        trigger: <SectionStatus name={section} />,
        panel: (close) => <PageMenu onNavigate={close} />,
      }}
      end={{
        id: 'theme',
        label: `Color theme: ${THEME_LABELS[theme]}`,
        trigger: (
          <span className="flex items-center gap-1.5">
            <ThemePalette theme={theme} />
            {THEME_LABELS[theme]}
          </span>
        ),
        panel: (close) => <ThemeMenu theme={theme} onPick={close} />,
      }}
    />
  );
}
