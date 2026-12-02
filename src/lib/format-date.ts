const postDate = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

// "2026-02-11" → "Feb 11, 2026". Read as UTC so the day never shifts with
// the server's time zone.
export function formatDate(iso: string): string {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? iso : postDate.format(date);
}
