import type { ProjectStage } from '@/data/projects';

const STAGE_CLASS: Record<ProjectStage, string> = {
  Live: 'bg-brand-muted text-brand-muted-foreground',
  Building: 'stage-badge-building text-foreground-muted',
};

// Where a project stands. Live takes the brand wash; Building stays neutral.
export function StageBadge({ stage }: { stage: ProjectStage }) {
  return (
    <span
      className={`inline-flex h-5.5 shrink-0 items-center rounded-full px-2 text-caption font-medium whitespace-nowrap ${STAGE_CLASS[stage]}`}
    >
      {stage}
    </span>
  );
}
