import { IconBrandSpotifyFilled } from '@tabler/icons-react';

// The old footer's Spotify line as a transparent pill: the Spotify mark in
// its own green, then "Spotify • Not playing". Static on purpose; nothing in it
// moves or plays.
export function NowPlaying() {
  return (
    <p className="now-playing flex w-fit items-center gap-2.5 rounded-full py-2 pr-4 pl-2 text-body-sm">
      <IconBrandSpotifyFilled aria-hidden size={24} className="shrink-0 text-spotify" />
      <span className="text-foreground-secondary">Spotify</span>
      <span aria-hidden className="text-foreground-ghost">
        &bull;
      </span>
      <span className="text-foreground-muted">Not playing</span>
    </p>
  );
}
