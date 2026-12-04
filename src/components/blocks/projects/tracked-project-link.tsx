'use client';

import type { ReactNode } from 'react';
import posthog from 'posthog-js';

type ProjectSurface = 'card' | 'row' | 'showcase';

export function TrackedProjectLink({
  children,
  className,
  href,
  projectId,
  surface,
}: {
  children: ReactNode;
  className: string;
  href: string;
  projectId: string;
  surface: ProjectSurface;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => posthog.capture('project_opened', { project_id: projectId, surface })}
      className={className}
    >
      {children}
    </a>
  );
}
