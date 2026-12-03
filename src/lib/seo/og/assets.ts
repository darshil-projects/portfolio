import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { AVATAR, AVATAR_LINE } from '@/data/site';

// Files the share cards draw, each read once per build and handed to
// Satori as data URLs.

// Each read is scoped to its folder, so the build traces only that folder.
const readPublic = (file: string) => readFile(path.join(process.cwd(), 'public', file));
const dataUrl = (type: string) => (file: Buffer) =>
  `data:${type};base64,${file.toString('base64')}`;

// Satori takes ttf/otf, not woff2, so the cards carry a static Inter Medium
// (the site's top weight).
export const interMedium = readFile(path.join(process.cwd(), 'src/fonts/Inter-Medium.ttf'));

/** My photo, for the favicon and Apple touch icon. */
export const avatarPhoto = readPublic(AVATAR).then(dataUrl('image/jpeg'));

/** My line portrait, black ink on transparent. */
export const portrait = readPublic(AVATAR_LINE).then(dataUrl('image/png'));

/** A mark from public/ (project or service logo), cached across cards. */
const marks = new Map<string, Promise<string>>();
export function markUrl(src: string) {
  if (!marks.has(src)) {
    const type = src.endsWith('.svg') ? 'image/svg+xml' : 'image/png';
    marks.set(src, readPublic(src).then(dataUrl(type)));
  }
  return marks.get(src)!;
}
