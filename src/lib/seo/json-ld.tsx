import type { JsonLdGraph } from '@/lib/seo/structured-data';

// Structured data as a plain <script>: it is data, not code, so next/script
// doesn't apply. "<" is escaped so a string in the data can't close the tag.
export function JsonLd({ data }: { data: JsonLdGraph }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
