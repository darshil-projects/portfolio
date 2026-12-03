import { ImageResponse } from 'next/og';
import { SITE } from '@/data/site';
import { interMedium, markUrl, portrait } from '@/lib/seo/og/assets';
import { Chip, Frame, Glow, Grid, Headline, NameRow, Portrait } from '@/lib/seo/og/parts';
import { FRAME, OG_COLOR, OG_SIZE, PORTRAIT, SPACE } from '@/lib/seo/og/tokens';

// The share card, laid out like a spec sheet on white: graph paper and a
// faint brand wash behind my line portrait, which stands on the bottom
// edge and breaks the hairline frame; on the left, my name, one headline
// in my own words, and the real things behind it as chips.
//
// Cards are seen at about 360px wide in a feed, with X laying the page
// title over the bottom-left corner, so nothing sits below the chips.

/** One real thing under the headline. `mark` is a file in public/. */
export interface OgChip {
  label: string;
  mark?: { src: string; width: number; height: number };
}

export interface OgCard {
  /** Where the card sits after my name: "Projects", a post's date. None on home. */
  crumb?: string;
  title: string;
  chips?: OgChip[];
}

// The text column ends where the portrait's shoulders begin.
const TEXT_WIDTH = OG_SIZE.width - PORTRAIT.size - FRAME - SPACE.inset - SPACE.portrait;

export async function renderOgImage({ crumb, title, chips = [] }: OgCard) {
  const [font, portraitSrc, markSrcs] = await Promise.all([
    interMedium,
    portrait,
    Promise.all(chips.map((chip) => (chip.mark ? markUrl(chip.mark.src) : undefined))),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        position: 'relative',
        background: OG_COLOR.background,
        fontFamily: 'Inter',
      }}
    >
      <Grid />
      <Glow />
      <Frame />
      <Portrait src={portraitSrc} />

      <div
        style={{
          position: 'absolute',
          left: FRAME + SPACE.inset,
          top: FRAME + SPACE.inset,
          width: TEXT_WIDTH,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <NameRow name={SITE.name} crumb={crumb} />
        <Headline>{title}</Headline>
        {chips.length ? (
          <div
            style={{ display: 'flex', flexWrap: 'wrap', gap: SPACE.chip, marginTop: SPACE.within }}
          >
            {chips.map(({ label, mark }, i) => (
              <Chip key={label} label={label} mark={mark && { ...mark, src: markSrcs[i]! }} />
            ))}
          </div>
        ) : null}
      </div>
    </div>,
    {
      ...OG_SIZE,
      fonts: [{ name: 'Inter', data: font, weight: 500, style: 'normal' }],
    },
  );
}
