import Image from 'next/image';
import { ContactForm } from '@/components/blocks/contact/contact-form';

// The form, set beside a painted valley in the same double frame as the
// project cards. Painting and form take equal halves; the form sets the
// height and the painting crops to fill it. The painting is decoration, so
// its alt is empty. Below sm it shrinks to a band above the form.
export function MessageCard() {
  return (
    <div className="rounded-[21px] border border-border p-2">
      <div className="contact-card grid overflow-hidden rounded-xl bg-background sm:grid-cols-2">
        <div className="relative h-40 sm:h-auto">
          <Image
            src="/images/illustrations/valley.jpg"
            alt=""
            width={840}
            height={820}
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 320px, 100vw"
            className="absolute inset-0 size-full object-cover object-[50%_60%]"
          />
        </div>
        <div className="px-5 py-7 sm:px-6 sm:py-9 lg:px-8 lg:py-10">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
