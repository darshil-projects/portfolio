// "Clone through the alias" → "clone-through-the-alias". Post headings and
// the table of contents both use it, so their ids always match.
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

// Strips a leading step number: "3. Clone through the alias" → step 3.
export function splitStep(text: string): { step: string | null; label: string } {
  const match = text.match(/^(\d+)\.\s+(.*)$/);
  return match ? { step: match[1]!, label: match[2]! } : { step: null, label: text };
}
