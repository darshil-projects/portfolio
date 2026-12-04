'use client';

import { ViewTransition, useEffect, useLayoutEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

// Every page change, from one place. Keyed by the path, so a navigation
// unmounts the old page and mounts the new one, even between /writing and a
// post under it. The old page leaves through the view transition (blurs and
// fades, `.page-out` in globals.css); the new one is written in from the top
// down by `.page-reveal`, the same animation it plays on first load. The
// wrapper reaches 0.75rem past the column (padding pulls the content back)
// so the reveal's mask doesn't clip hover pads and card rings at the edge.
// Pages themselves carry no transition code.
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  useScrollToTopOnNavigate(pathname);

  return (
    <ViewTransition key={pathname} exit="page-out" enter="none" default="none">
      <div className="page-reveal -mx-3 flex flex-col gap-12 px-3">{children}</div>
    </ViewTransition>
  );
}

// A new page starts at the top, so the reveal plays from the header down.
// Next only scrolls the new page "into view", which from the bottom of a
// long page can leave a short one half scrolled. Runs in the commit, before
// the view transition captures the new page. Back and forward are left to
// the browser, which restores where you were; so is a link to a #section.
function useScrollToTopOnNavigate(pathname: string) {
  const previous = useRef(pathname);
  const fromHistory = useRef(false);

  useEffect(() => {
    const onPopState = () => {
      fromHistory.current = true;
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useLayoutEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    if (fromHistory.current) {
      fromHistory.current = false;
      return;
    }
    if (window.location.hash) return;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
}
