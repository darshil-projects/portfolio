'use client';

import { useEffect, useRef } from 'react';
import { getCalApi } from '@calcom/embed-react';
import posthog from 'posthog-js';
import { BOOKING } from '@/data/site';

type CalApi = Awaited<ReturnType<typeof getCalApi>>;

// Opens the Cal.com booking in a modal over the page, themed to match.
// Until the embed loads, or if it can't, the button opens cal.com in a new
// tab instead, so booking always works.
export function BookCall({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const calRef = useRef<CalApi | null>(null);

  useEffect(() => {
    let cancelled = false;
    getCalApi({ namespace: BOOKING.namespace })
      .then((cal) => {
        if (!cancelled) calRef.current = cal;
      })
      .catch(() => {
        // Embed blocked or offline: the click falls back to the link.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  function open() {
    posthog.capture('booking_opened');

    const cal = calRef.current;
    if (!cal) {
      window.open(BOOKING.url, '_blank', 'noopener,noreferrer');
      return;
    }
    const dark = document.documentElement.classList.contains('dark');
    cal('ui', { theme: dark ? 'dark' : 'light', layout: 'month_view' });
    cal('modal', {
      calLink: BOOKING.calLink,
      config: { layout: 'month_view', useSlotsViewOnSmallScreen: 'true' },
    });
  }

  return (
    <button type="button" onClick={open} className={className}>
      {children}
    </button>
  );
}
