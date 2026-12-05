import { HelpList } from '@/components/blocks/contact/help-list';
import { MessageCard } from '@/components/blocks/contact/message-card';
import { ReachList } from '@/components/blocks/contact/reach-list';
import { PageHeader } from '@/components/layout/page-header';
import { PAGES } from '@/data/pages';

// The /contact page, in the projects page's rhythm: a title and one line,
// then three labelled blocks. Ways to reach me come first, then the
// message form, then what I can help with. Each label sits right above
// its block, so the page reads as a list of what's here.
export function ContactSection() {
  return (
    <div className="flex flex-col gap-14">
      <PageHeader {...PAGES.contact} />

      <section
        aria-labelledby="reach-heading"
        data-section="Reach me"
        className="flex flex-col gap-4"
      >
        <h2 id="reach-heading" className="section-label">
          Ways to reach me
        </h2>
        <ReachList />
      </section>

      <section
        aria-labelledby="message-heading"
        data-section="Message"
        className="flex flex-col gap-4"
      >
        <h2 id="message-heading" className="section-label">
          Or message me directly
        </h2>
        <MessageCard />
      </section>

      <section aria-labelledby="help-heading" data-section="Help" className="flex flex-col gap-4">
        <h2 id="help-heading" className="section-label">
          Where I can help
        </h2>
        <HelpList />
      </section>
    </div>
  );
}
