import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { AVATAR, AVATAR_ILLUSTRATION } from '@/data/site';

// Files the share cards draw, each read once per build and handed to
// Satori as data URLs.

// Each read is scoped to its folder, so the build traces only that folder.
const readPublic = (file: string) => readFile(path.join(process.cwd(), 'public', file));
const dataUrl = (type: string) => (file: Buffer) =>
  `data:${type};base64,${file.toString('base64')}`;

// Satori takes ttf/otf, not woff2, so the cards carry a static Inter Medium
// (the site's top weight).
export const interMedium = readFile(path.join(process.cwd(), 'src/fonts/Inter-Medium.ttf'));

/** My photo, for the favicon and the Apple touch icon. */
export const avatarPhoto = readPublic(AVATAR).then(dataUrl('image/jpeg'));

/** My illustrated avatar, for the cards' name row. */
export const avatarIllustration = readPublic(AVATAR_ILLUSTRATION).then(dataUrl('image/jpeg'));

/** A card's art from public/, cached across cards that share it. */
const arts = new Map<string, Promise<string>>();
export function artUrl(src: string) {
  if (!arts.has(src)) arts.set(src, readPublic(src).then(dataUrl('image/png')));
  return arts.get(src)!;
}
