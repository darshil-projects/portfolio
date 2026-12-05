import { FooterLinks } from '@/components/blocks/footer/footer-links';
import { NowPlaying } from '@/components/blocks/footer/now-playing';
import { Signature } from '@/components/blocks/footer/signature';
import { SiteStats } from '@/components/blocks/footer/site-stats';
import { SectionDivider } from '@/components/layout/section-divider';
import { IconArrowUp } from '@tabler/icons-react';
import { SITE } from '@/data/site';

// Site footer, on every page, in three bands: the stats panel; the main
// band, with the signature and role on the left and the two link columns
// on the right, the signature resting on the line of the last link; then
// a bottom bar under a hairline with the Spotify pill, the copyright and a
// way back up. It keeps the reading column, so it lines up with the
// navbar. On phones each band stacks.
export function Footer() {
  return (
    <footer data-section="Footer" className="flex flex-col gap-14 pt-4">
      <SectionDivider />
      <SiteStats />
      <div className="flex flex-col gap-12 sm:flex-row sm:items-end sm:justify-between">
        <Signature />
        <FooterLinks />
      </div>
      <div className="flex flex-col gap-6 border-t border-border-subtle pt-6 sm:flex-row sm:items-center sm:justify-between">
        <NowPlaying />
        <div className="flex items-center justify-between gap-6 sm:justify-end">
          <p className="text-caption text-foreground-subtle">
            &copy; {new Date().getFullYear()} {SITE.name}
          </p>
          <a
            href="#"
            className="group -mx-1 flex items-center gap-1 rounded-md px-1 py-0.5 text-caption text-foreground-subtle transition-colors duration-150 ease-out hover:text-foreground-strong"
          >
            Back to top
            <IconArrowUp
              aria-hidden
              size={13}
              stroke={2}
              className="transition-transform duration-150 ease-out group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
