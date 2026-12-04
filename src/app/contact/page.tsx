import type { Metadata } from 'next';
import { ContactSection } from '@/components/Contact';
import { JsonLd } from '@/lib/seo/json-ld';
import { PAGES } from '@/data/pages';
import { pageMetadata } from '@/lib/seo/metadata';
import { contactFields, pageGraph } from '@/lib/seo/structured-data';

export const metadata: Metadata = pageMetadata(PAGES.contact);

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={pageGraph({ type: 'ContactPage', page: PAGES.contact, fields: contactFields() })}
      />
      <ContactSection />
    </>
  );
}
