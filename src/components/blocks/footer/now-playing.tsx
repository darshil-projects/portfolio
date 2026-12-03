import Image from 'next/image';
import { IconBrandSpotifyFilled } from '@tabler/icons-react';

// The old footer's Spotify line as a transparent pill: the Spotify mark on a
// small round tile of the macOS wallpaper, then "Spotify • Not playing".
// Static on purpose; nothing in it moves or plays.
export function NowPlaying() {
  return (
    <p className="now-playing flex w-fit items-center gap-2.5 rounded-full py-1 pr-4 pl-1 text-body-sm">
      <span aria-hidden className="relative grid size-8 shrink-0 place-items-center">
        <Image
          src="/images/wallpapers/dusk.jpg"
          alt=""
          width={32}
          height={32}
          className="absolute inset-0 size-full rounded-full object-cover outline -outline-offset-1 outline-image-outline"
        />
        <IconBrandSpotifyFilled size={18} className="now-playing-mark relative text-on-image" />
      </span>
      <span className="text-foreground-secondary">Spotify</span>
      <span aria-hidden className="text-foreground-ghost">
        &bull;
      </span>
      <span className="text-foreground-muted">Not playing</span>
    </p>
  );
}
