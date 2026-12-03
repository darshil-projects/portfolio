import { IconCornerDownRight, IconTriangleFilled } from '@tabler/icons-react';

// The Interwave open-source tag, carried over from the old portfolio. The
// 11px and 10.5px sizes are kept on purpose: they are the old badge's exact
// values. The triangle sits on the same raised tile as the sketch tiles, in
// a quiet gray, so it reads as one of the site's marks rather than a black
// block. /projects shows it beside the page title.
export function OssTag() {
  return (
    <div className="flex items-center gap-3">
      <div aria-hidden className="icon-tile grid size-6.5 place-items-center rounded-[7px]">
        <IconTriangleFilled size={11} className="text-foreground-subtle" />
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
    <div className="ms-6 flex items-start gap-6 p-2 text-foreground-subtle">
      <IconCornerDownRight aria-hidden size={16} stroke={1.75} className="relative top-1.5" />
      <OssTag />
    </div>
  );
}
