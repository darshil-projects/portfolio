import {
  IconAppWindow,
  IconGitBranch,
  IconInbox,
  IconPictureInPicture,
  IconVideo,
} from '@tabler/icons-react';
import { BookCall } from '@/components/blocks/contact/book-call';
import { ContactRow, HelpItem, contactRowClass } from '@/components/blocks/contact/contact-row';
import { MessageCard } from '@/components/blocks/contact/message-card';
import { PROJECT_LINKS } from '@/lib/site';

const HELP = [
  {
    icon: IconPictureInPicture,
    name: 'Design engineering and taste',
    description:
      'Component systems and interfaces that look intentional and hold up in production.',
  },
  {
    icon: IconGitBranch,
    name: 'AI tools, workflows and processes',
    description: 'Agents, automations and tools built into real workflows.',
  },
  {
    icon: IconAppWindow,
    name: 'SaaS and product development',
    description:
      'End-to-end product builds, from zero to something founders can sell and users trust.',
  },
] as const;

// The /contact page, in the projects page's rhythm: a title and one line,
// then three labelled blocks. Ways to reach me come first, then the
// message form, then what I can help with. Each label sits right above
// its block, so the page reads as a list of what's here. The form card
// shares the wider media edge /projects uses; text keeps the column.
export function ContactSection() {
  return (
    <div className="flex flex-col gap-14">
      <header className="flex flex-col gap-1.5">
        <h1 className="text-heading-sm font-medium">Contact</h1>
        <p className="text-body text-foreground-muted">
          Have something worth building? I read every message.
        </p>
      </header>

      <section aria-labelledby="reach-heading" className="flex flex-col gap-4">
        <h2 id="reach-heading" className="section-label">
          Ways to reach me
        </h2>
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
                description="Let’s build a world class website for your business."
              />
            </a>
          </li>
        </ul>
      </section>

      <section aria-labelledby="message-heading" className="flex flex-col gap-4">
        <h2 id="message-heading" className="section-label">
          Or message me directly
        </h2>
        <div className="lg:-mx-12">
          <MessageCard />
        </div>
      </section>

      <section aria-labelledby="help-heading" className="flex flex-col gap-4">
        <h2 id="help-heading" className="section-label">
          Where I can help
        </h2>
        <ul className="flex flex-col gap-6">
          {HELP.map((item) => (
            <HelpItem key={item.name} {...item} />
          ))}
        </ul>
      </section>
    </div>
  );
}
