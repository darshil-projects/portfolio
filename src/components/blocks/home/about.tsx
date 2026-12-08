import Image from 'next/image';
import Link from 'next/link';
import { inlineLinkClass } from '@/components/blocks/inline-link';
import { LinkPreview } from '@/components/blocks/home/link-preview';
import { ProjectPreview } from '@/components/blocks/project-preview';
import { PAGES } from '@/data/pages';
import { projectById, type ProjectId } from '@/data/projects';
import { SITE, SOCIAL, SOCIAL_PREVIEWS } from '@/data/site';

const PREVIEW_SIZES = '360px';

// A project named in the text: links to it and previews what /projects shows.
function ProjectLink({ id }: { id: ProjectId }) {
  const { href, name, preview, mark } = projectById(id);
  return (
    <LinkPreview
      href={href}
      preview={<ProjectPreview preview={preview} mark={mark} sizes={PREVIEW_SIZES} />}
    >
      {name}
    </LinkPreview>
  );
}

// A social link: previews my profile on that site.
function SocialLink({ site, children }: { site: keyof typeof SOCIAL_PREVIEWS; children: string }) {
  const shot = SOCIAL_PREVIEWS[site];
  return (
    <LinkPreview
      href={SOCIAL[site]}
      preview={
        <Image
          src={shot.src}
          alt=""
          width={shot.width}
          height={shot.height}
          sizes={PREVIEW_SIZES}
          quality={90}
          className="block h-auto w-full"
        />
      }
    >
      {children}
    </LinkPreview>
  );
}

// About me. Body text is foreground-muted; links step up to foreground and
// carry a dotted underline, so the names stand out from the sentence around
// them without breaking its rhythm. Hovering one shows its preview.
export function About() {
  return (
    <section aria-labelledby="about-heading" data-section={PAGES.home.title}>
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
          I run <ProjectLink id="oravity" />, a studio where I design and build for founders and
          developers. Most of what ships from it goes into <ProjectLink id="oravity-store" />,
          ready-to-deploy products for startups that want to buy, host, and move on.
        </p>

        <p>
          Right now I&rsquo;m building <ProjectLink id="interwave" />, an open-source alternative to
          Intercom for the developers its pricing left out.
        </p>

        <p>
          I&rsquo;m also building <ProjectLink id="root" />, a private AI agent that lives on your
          computer and works offline by default. It carries out tasks, remembers what matters, and
          learns from your feedback, while a separate Rust security layer checks, sandboxes, and
          signs every action it takes.
        </p>

        <p>
          When I&rsquo;m not shipping, I&rsquo;m grinding DSA in Java, experimenting with AI agents
          and automation, or writing about design, AI, and what it takes to build something real.
        </p>

        <p>
          You can find me on <SocialLink site="x">X</SocialLink> and{' '}
          <SocialLink site="peerlist">Peerlist</SocialLink>, connect on{' '}
          <SocialLink site="linkedin">LinkedIn</SocialLink>, read my code on{' '}
          <SocialLink site="github">GitHub</SocialLink>, or{' '}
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
