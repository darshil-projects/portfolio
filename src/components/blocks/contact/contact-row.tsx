import type { Icon as TablerIcon } from '@tabler/icons-react';

// Both lists on /contact share the old site's type: 16px names in medium
// weight, 15px descriptions under them, all in the muted body color, with
// a 40px icon tile.

export const contactRowClass =
  '-mx-1.5 flex w-[calc(100%+0.75rem)] items-center gap-3 rounded-xl px-1.5 py-1 text-start transition-colors duration-150 ease-out hover:bg-background-hover';

function IconTile({ icon: Icon }: { icon: TablerIcon }) {
  return (
    <span
      aria-hidden
      className="icon-tile grid size-10 shrink-0 place-items-center rounded-[10px] text-foreground-muted"
    >
      <Icon size={20} stroke={2} />
    </span>
  );
}

// A way to reach me: tile, then name and one line on the same line. The
// caller wraps it in a link or a button.
export function ContactRow({
  icon,
  name,
  description,
}: {
  icon: TablerIcon;
  name: string;
  description: string;
}) {
  return (
    <>
      <IconTile icon={icon} />
      <span className="min-w-0 text-body text-foreground-muted">
        <span className="font-medium">{name}</span>
        <span aria-hidden className="mx-1">
          &bull;
        </span>
        {description}
      </span>
    </>
  );
}

// Something I can help with: tile and name on one line, then the
// description underneath, starting on the tile's left edge.
export function HelpItem({
  icon,
  name,
  description,
}: {
  icon: TablerIcon;
  name: string;
  description: string;
}) {
  return (
    <li className="flex flex-col gap-2.5">
      <div className="flex items-center gap-3">
        <IconTile icon={icon} />
        <h3 className="min-w-0 text-body font-medium text-foreground-muted">{name}</h3>
      </div>
      <p className="text-body-md text-foreground-muted">{description}</p>
    </li>
  );
}
