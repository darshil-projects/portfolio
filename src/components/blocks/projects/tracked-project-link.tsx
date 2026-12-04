'use client';

import type { ReactNode } from 'react';
import type { ProjectId } from '@/data/projects';
import { track, type ProjectSurface } from '@/lib/track';

// A project's outbound link. The cards and rows around it stay server
// components; only this link runs in the browser, to record the open.
export function TrackedProjectLink({
  href,
  project,
  surface,
  className,
  children,
}: {
  href: string;
  project: ProjectId;
  surface: ProjectSurface;
  className: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('project_opened', { project, surface })}
      className={className}
    >
      {children}
    </a>
  );
}
