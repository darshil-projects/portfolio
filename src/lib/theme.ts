// Themes in swatch order, left to right (navbar theme menu).
// The CSS for each lives in globals.css: light is :root, dark is .dark, and
// the tints are [data-theme='…'].
export const THEMES = ['light', 'dark', 'sky', 'rose', 'mint'] as const;
export type Theme = (typeof THEMES)[number];

// Light until a visitor picks another theme in the navbar menu.
export const DEFAULT_THEME: Theme = 'light';
const STORAGE_KEY = 'theme';

// Runs in <head> before first paint, so a saved theme never flashes the
// default. Kept as a string because it executes before React loads.
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem('${STORAGE_KEY}');if(${JSON.stringify(THEMES)}.indexOf(t)<0)t='${DEFAULT_THEME}';var d=document.documentElement;d.dataset.theme=t;d.classList.toggle('dark',t==='dark');}catch(e){}})();`;

export function currentTheme(): Theme {
  const value = document.documentElement.dataset.theme;
  return (THEMES as readonly string[]).includes(value ?? '') ? (value as Theme) : DEFAULT_THEME;
}

// Every change to <html data-theme> reaches subscribers, so the theme menu
// stay right whichever code set the theme. For useSyncExternalStore.
export function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

// Applies a theme and saves it. Color transitions are switched off for the
// frame the colors change, so every transition on the page doesn't fire at
// once and smear the switch. The theme menu's swatches are exempt: the ring
// fades from the old one to the new one while the page swaps instantly.
export function setTheme(next: Theme) {
  const root = document.documentElement;

  const freeze = document.createElement('style');
  freeze.append(
    document.createTextNode('*:not(.theme-dot),*::before,*::after{transition:none !important}'),
  );
  document.head.append(freeze);

  root.dataset.theme = next;
  root.classList.toggle('dark', next === 'dark');
  void document.body.offsetHeight; // commit the new colors while frozen

  requestAnimationFrame(() => requestAnimationFrame(() => freeze.remove()));

  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Private mode or blocked storage: the theme still applies for this visit.
  }
}
