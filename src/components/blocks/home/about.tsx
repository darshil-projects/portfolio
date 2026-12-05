import Link from 'next/link';
import { inlineLinkClass } from '@/components/blocks/inline-link';
import { LinkPreview } from '@/components/blocks/home/link-preview';
import { PAGES } from '@/data/pages';
import { PROJECT_LINKS, SITE, SOCIAL } from '@/data/site';

// About me. Body text is foreground-muted; links step up to foreground and
// carry a dotted underline, so the names stand out from the sentence around
// them without breaking its rhythm. Hovering one shows its preview.
export function About() {
  return (
    <section aria-labelledby="about-heading" data-section={PAGES.home.title} className="-mt-6">
      {/* The page's only h1, so search engines read the name as its topic. */}
      <h1 id="about-heading" className="sr-only">
        {SITE.name}, {SITE.role}
      </h1>

      <div className="flex flex-col gap-4 text-body text-foreground-muted">
        <p>
          I&rsquo;m a software engineer, equal parts builder and tinkerer. I write code, design
          systems, and stay on a problem until the answer looks obvious in hindsight. People call me
          a design engineer, an AI engineer, and sometimes both.
        </p>

        <p>
          I run <LinkPreview href={PROJECT_LINKS.oravity}>Oravity</LinkPreview>, a studio where I
          design and build for founders and developers. Most of what ships from it goes into{' '}
          <LinkPreview href={PROJECT_LINKS.oravityStore}>Oravity Store</LinkPreview>,
          ready-to-deploy products for startups that want to buy, host, and move on.
        </p>

        <p>
          Right now I&rsquo;m building{' '}
          <LinkPreview href={PROJECT_LINKS.interwave}>Interwave</LinkPreview>, an open-source
          alternative to Intercom for the developers its pricing left out.
        </p>

        <p>
          I&rsquo;m also building <LinkPreview href={PROJECT_LINKS.root}>Root</LinkPreview>, a
          private AI agent that lives on your computer and works offline by default. It carries out
          tasks, remembers what matters, and learns from your feedback, while a separate Rust
          security layer checks, sandboxes, and signs every action it takes.
        </p>

        <p>
          When I&rsquo;m not shipping, I&rsquo;m grinding DSA in Java, experimenting with AI agents
          and automation, or writing about design, AI, and what it takes to build something real.
        </p>

        <p>
          You can find me on <LinkPreview href={SOCIAL.x}>X</LinkPreview> and{' '}
          <LinkPreview href={SOCIAL.peerlist}>Peerlist</LinkPreview>, connect on{' '}
          <LinkPreview href={SOCIAL.linkedin}>LinkedIn</LinkPreview>, read my code on{' '}
          <LinkPreview href={SOCIAL.github}>GitHub</LinkPreview>, or{' '}
          <a href={`mailto:${SITE.email}`} className={inlineLinkClass}>
            email me
          </a>
          . If you&rsquo;d rather talk, book a call on my{' '}
          <Link href={PAGES.contact.path} className={inlineLinkClass}>
            contact page
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
