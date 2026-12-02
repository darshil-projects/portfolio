import { IconWritingSign, type Icon as TablerIcon } from '@tabler/icons-react';

type NoteDividerProps = {
  icon?: TablerIcon;
  children?: React.ReactNode;
};

// Section divider with a line of text: a small mark over one sentence,
// centered in the column. Closes the projects block on home and /projects,
// and the end of each post with its own mark and line.
export function NoteDivider({
  icon: Icon = IconWritingSign,
  children = 'Some things I built. Some things I thought about.',
}: NoteDividerProps) {
  return (
    <div role="separator" className="flex flex-col items-center gap-3">
      <span aria-hidden className="icon-tile grid size-9 place-items-center rounded-[10px]">
        <Icon size={18} stroke={1.5} className="text-foreground-muted" />
      </span>
      <p className="text-body-sm text-foreground-muted">{children}</p>
    </div>
  );
}
