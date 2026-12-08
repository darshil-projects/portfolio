/* eslint-disable @next/next/no-img-element -- Satori renders plain <img> */
import { ImageResponse } from 'next/og';
import { SITE } from '@/data/site';
import { artUrl, avatarIllustration, interMedium } from '@/lib/seo/og/assets';
import { Mark, NameRow, Rail, Title } from '@/lib/seo/og/parts';
import { ART, OG_COLOR, OG_SIZE, RAIL, SPACE, TEXT } from '@/lib/seo/og/tokens';

// The share card, in the same frame as Oravity's: dotted rails with
// registration marks. My name sits at the top, and a painted scene rises
// out of the white page along the bottom.
//
// Cards are seen at about 360px wide in a feed, and most previews print the
// page's title and description under the card. So a page's card says only
// who and where, and gives the rest to the painting. A post's card keeps
// its title: X shows the image with no title under it.

export interface OgCard {
  /** Where the card sits after my name: "Projects", "Writing". None on home. */
  crumb?: string;
  /** A post's title. With one, the painting is the short band. */
  title?: string;
  /** Pre-dithered art in public/images/illustrations, top edge faded:
   *  1104×384 for a page, 1104×272 for a post. */
  art: string;
}

const CORNERS = [RAIL, OG_SIZE.width - RAIL].flatMap((x) =>
  [RAIL, OG_SIZE.height - RAIL].map((y) => ({ x, y })),
);

export async function renderOgImage({ crumb, title, art }: OgCard) {
  const [font, avatar, artSrc] = await Promise.all([interMedium, avatarIllustration, artUrl(art)]);
  const band = title ? ART.short : ART.tall;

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
      <img
        src={artSrc}
        alt=""
        width={band.width}
        height={band.height}
        style={{ position: 'absolute', left: RAIL, bottom: RAIL }}
      />

      <Rail axis="y" offset={RAIL} />
      <Rail axis="y" offset={OG_SIZE.width - RAIL} />
      <Rail axis="x" offset={RAIL} />
      <Rail axis="x" offset={OG_SIZE.height - RAIL} />
      {CORNERS.map(({ x, y }) => (
        <Mark key={`${x}-${y}`} x={x} y={y} />
      ))}

      <div style={{ position: 'absolute', ...TEXT, display: 'flex', flexDirection: 'column' }}>
        <NameRow avatar={avatar} name={SITE.name} role={SITE.role} crumb={crumb} />
        {title ? (
          <div style={{ display: 'flex', marginTop: SPACE.group }}>
            <Title text={title} />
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
