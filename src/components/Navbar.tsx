import { NavLinks } from '@/components/blocks/navbar/nav-links';
import { ThemeMenu } from '@/components/blocks/navbar/theme-menu';
import { Profile } from '@/components/blocks/navbar/profile';

// The header on every page, in two rows: who this is with the theme gear
// across from it, then the page links. The avatar, the links and the text
// below all start on the column's left edge. It holds still
// through page transitions (.site-header in globals.css).
export function Navbar() {
  return (
    <header className="site-header flex flex-col gap-5">
      <div className="flex items-center justify-between gap-3">
        <Profile />
        <ThemeMenu />
      </div>
      <NavLinks />
    </header>
  );
}
