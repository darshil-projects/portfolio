import { IconInfoCircle } from '@tabler/icons-react';

// An aside in a post: a fact worth knowing that would break the flow of the
// paragraph around it.
export function Note({ children }: { children: React.ReactNode }) {
  return (
    <aside className="post-note flex gap-3 rounded-xl bg-background-elevated p-4">
      <IconInfoCircle
        aria-hidden
        size={18}
        stroke={2}
        className="mt-[3px] shrink-0 text-foreground-subtle"
      />
      <div className="text-body-md text-foreground-muted [&>p+p]:mt-2">{children}</div>
    </aside>
  );
}
