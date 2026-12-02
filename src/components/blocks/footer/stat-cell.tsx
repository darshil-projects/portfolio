import type { Icon as TablerIcon } from '@tabler/icons-react';

type StatCellProps = {
  icon: TablerIcon;
  label: string;
  note: string;
  value: React.ReactNode;
  aside?: React.ReactNode;
  children: React.ReactNode;
};

// One cell of the stats panel: label and a short note on top, a small
// picture of the number in the middle, then the number, with room beside
// it for a detail. The picture is decoration; the label and number carry
// the meaning.
export function StatCell({ icon: Icon, label, note, value, aside, children }: StatCellProps) {
  return (
    <div className="stat-cell flex flex-col gap-5 p-5">
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2 text-body-sm text-foreground-secondary">
          <Icon size={16} stroke={1.75} className="text-foreground-subtle" />
          {label}
        </span>
        <span className="text-caption text-foreground-subtle">{note}</span>
      </div>
      <div aria-hidden className="flex h-20 flex-col justify-end">
        {children}
      </div>
      <div className="flex items-end justify-between gap-3">
        <p className="text-heading-md font-normal text-foreground-secondary">{value}</p>
        {aside}
      </div>
    </div>
  );
}
