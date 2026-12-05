import { Profile } from '@/components/blocks/navbar/profile';

// The header on every page: who this is, linking home. Pages and the color
// theme live in the notch at the bottom (Notch.tsx). It holds still
// through page transitions (.site-header in globals.css).
export function Navbar() {
  return (
    <header className="site-header">
      <Profile />
    </header>
  );
}
