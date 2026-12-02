import { NavLinks } from '@/components/blocks/navbar/nav-links';
import { ThemeSwatches } from '@/components/blocks/navbar/theme-swatches';
import { Profile } from '@/components/blocks/profile';

// The header on every page: who this is and the theme switcher on one row,
// the page links underneath. It sits in the reading column, so the switcher
// ends where the text ends, and it holds still through page transitions
// (.site-header in globals.css).
export function Navbar() {
  return (
    <header className="site-header flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <Profile />
        <ThemeSwatches />
      </div>
      <NavLinks />
    </header>
  );
}
