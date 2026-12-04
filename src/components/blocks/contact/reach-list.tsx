import { IconInbox, IconVideo } from '@tabler/icons-react';
import { BookCall } from '@/components/blocks/contact/book-call';
import { ContactRow, contactRowClass } from '@/components/blocks/contact/contact-row';
import { PROJECT_LINKS } from '@/data/site';

// Ways to reach me on /contact: book a call in the Cal.com modal, or hire
// the studio.
export function ReachList() {
  return (
    <ul className="flex flex-col gap-3">
      <li>
        <BookCall className={contactRowClass}>
          <ContactRow
            icon={IconVideo}
            name="Book a call"
            description="Paid time with me. Bring whatever you’re stuck on."
          />
        </BookCall>
      </li>
      <li>
        <a
          href={PROJECT_LINKS.oravity}
          target="_blank"
          rel="noopener noreferrer"
          className={contactRowClass}
        >
          <ContactRow
            icon={IconInbox}
            name="Hire me and my team"
            description="My studio, Oravity, builds for founders and startups."
          />
        </a>
      </li>
    </ul>
  );
}
