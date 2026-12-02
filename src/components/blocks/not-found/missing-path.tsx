'use client';

import { usePathname } from 'next/navigation';
import { useSyncExternalStore } from 'react';

const noop = () => () => {};

// The address that missed, in mono, so the reader can spot a typo. The
// 404 is prerendered once for every address, so the server can't know
// it: the server and hydration say "this address", then the client swaps
// in the real path. Long paths break anywhere instead of pushing the
// column wide.
export function MissingPath() {
  const pathname = usePathname();
  const hydrated = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );

  if (!hydrated) return 'this address';

  return (
    <code className="rounded-md bg-background-hover px-1.5 py-0.5 font-mono text-code break-all text-foreground-secondary">
      {pathname}
    </code>
  );
}
