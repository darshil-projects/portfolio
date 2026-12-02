import type { Metadata } from 'next';
import { ContactSection } from '@/components/Contact';
import { JsonLd } from '@/components/blocks/json-ld';
import { PAGES } from '@/lib/pages';
import { pageMetadata } from '@/lib/seo';
import { contactFields, pageGraph } from '@/lib/structured-data';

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
