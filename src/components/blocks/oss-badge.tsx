import { CornerDownRight } from 'lucide-react';
import { IconTriangleFilled } from '@tabler/icons-react';

// The Interwave open-source tag, carried over from the old portfolio as is.
// The 11px and 10.5px sizes are kept on purpose: they are the old badge's
// exact values. /projects shows it beside the page title.
export function OssTag() {
  return (
    <div className="flex items-center gap-3">
      <div aria-hidden className="rounded-sm bg-foreground p-1.5">
        <IconTriangleFilled size={13} className="text-background" />
      </div>
      <div className="leading-none">
        <p className="text-[11px] font-semibold tracking-widest text-foreground uppercase">
          Interwave<span className="font-normal text-foreground-subtle">{'// 2026'}</span>
        </p>
        <p className="mt-1.5 text-[10.5px] tracking-widest text-foreground-subtle uppercase">
          Open source · Intercom
        </p>
      </div>
    </div>
  );
}

// The same tag as a callout under the Interwave card on home.
export function OssBadge() {
  return (
    <div className="ms-6 flex items-start gap-6 p-2 text-foreground-muted">
      <CornerDownRight aria-hidden className="relative top-2 size-4" />
      <OssTag />
    </div>
  );
}
