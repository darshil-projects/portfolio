import Image from 'next/image';
import {
  IconArrowLeft,
  IconArrowRight,
  IconDotsVertical,
  IconLock,
  IconPlus,
  IconRefresh,
  IconX,
} from '@tabler/icons-react';
import type { ProjectMark } from '@/data/projects';

const LIGHTS = ['bg-traffic-close', 'bg-traffic-minimize', 'bg-traffic-zoom'] as const;

// A macOS Chrome window, drawn small. Tab strip: traffic lights, the
// active tab (mark, title, close) with flared feet, the new-tab plus.
// Toolbar: back, forward, reload, the address bar, the menu. Then the
// page. It's a picture, so it's hidden from screen readers and the card's
// name labels the link. Sizes live in `.browser-*` in globals.css.
export function BrowserWindow({
  title,
  mark,
  url,
  children,
}: {
  title: string;
  mark: ProjectMark;
  /** Shown in the address bar without the protocol */
  url: string;
  children: React.ReactNode;
}) {
  return (
    <div aria-hidden className="browser-window">
      <div className="browser-tabs">
        <div className="browser-lights">
          {LIGHTS.map((color) => (
            <span key={color} className={`browser-light ${color}`} />
          ))}
        </div>
        <div className="browser-tab">
          <Image
            src={mark.src}
            alt=""
            width={12}
            height={12}
            style={{ scale: mark.scale }}
            className="size-[2.4cqw] shrink-0 object-contain dark:invert"
          />
          <span className="min-w-0 flex-1 truncate">{title}</span>
          <IconX stroke={2} className="text-foreground-subtle" />
        </div>
        <IconPlus stroke={2} />
      </div>

      <div className="browser-toolbar">
        <IconArrowLeft stroke={2} />
        <IconArrowRight stroke={2} className="opacity-50" />
        <IconRefresh stroke={2} />
        <div className="browser-omnibox">
          <IconLock stroke={2} className="shrink-0" />
          <span className="min-w-0 flex-1 truncate">{url}</span>
        </div>
        <IconDotsVertical stroke={2} />
      </div>

      <div className="relative aspect-[1650/885] overflow-hidden bg-background">{children}</div>
    </div>
  );
}
