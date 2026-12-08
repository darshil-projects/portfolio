// Small text helpers shared by pages, feeds and the server action.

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

// "Clone through the alias" → "clone-through-the-alias". Post headings and
// the table of contents both use it, so their ids always match.
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

// "https://oravity.vercel.app/" → "oravity.vercel.app", as an address bar shows it.
export function displayUrl(url: string): string {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

// Strips a leading step number: "3. Clone through the alias" → step 3.
export function splitStep(text: string): { step: string | null; label: string } {
  const match = text.match(/^(\d+)\.\s+(.*)$/);
  return match ? { step: match[1]!, label: match[2]! } : { step: null, label: text };
}

// Escapes text for HTML and XML, so user input and post titles can't open a
// tag. &#39; is valid in both, unlike &apos;.
export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
