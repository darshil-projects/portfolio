import { IconBrandGithub } from '@tabler/icons-react';
import { PROJECT_LINKS } from '@/data/site';

// "Interwave is open source", carried over from the old projects page as
// is: GitHub mark in a tile, then name and one line on the same line.
export function OssHighlight() {
  return (
    <a
      href={PROJECT_LINKS.interwaveSource}
      target="_blank"
      rel="noopener noreferrer"
      className="group -mx-1.5 flex w-fit items-center gap-3 rounded-xl px-1.5 py-1"
    >
      <span
        aria-hidden
        className="icon-tile grid size-10 shrink-0 place-items-center rounded-[10px]"
      >
        <IconBrandGithub
          size={20}
          stroke={2}
          className="text-foreground-muted transition-colors duration-150 ease-out group-hover:text-foreground-strong"
        />
      </span>
      <p className="min-w-0 text-body text-foreground-muted">
        <span className="font-medium transition-colors duration-150 ease-out group-hover:text-foreground-strong">
          Interwave is open source
        </span>
        <span aria-hidden className="mx-1.5">
          &bull;
        </span>
        Architecture is public. First PR welcome.
      </p>
    </a>
  );
}
