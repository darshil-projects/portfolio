import type { ProjectDetail } from '@/data/projects';

// A project's case, set under its card: the problem, the approach and where
// it stands. Each label sits over its answer, inset to line up with the
// card's inner edge, so card and text read as one unit.
export function ProjectBrief({ brief }: Pick<ProjectDetail, 'brief'>) {
  return (
    <dl className="flex flex-col gap-4 px-2">
      {brief.map(({ label, text }) => (
        <div key={label} className="flex flex-col gap-1">
          <dt className="text-caption text-foreground-subtle">{label}</dt>
          <dd className="text-body-sm text-foreground-muted">{text}</dd>
        </div>
      ))}
    </dl>
  );
}
