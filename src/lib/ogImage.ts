// Renders a 1200×630 share image for an article or tool in the site's Ink look.
// Text is drawn as outlines (opentype.js) so output does not depend on installed fonts, as in scripts/make-assets.mjs.
import sharp from 'sharp';
import opentype from 'opentype.js';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const load = (n: string) => {
  const b = readFileSync(resolve(`public/fonts/${n}.ttf`));
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
};
const xb = load('bricolage_grotesque_extrabold');
const body = load('instrument_sans_semibold');
const PAPER = '#F2EFE7', INK = '#131211', RED = '#E2361F', OCHRE = '#EFB23B', SOFT = '#5B5852';

const width = (font: opentype.Font, str: string, size: number, track: number) =>
  [...str].reduce((w, ch) => w + font.charToGlyph(ch).advanceWidth! * size / font.unitsPerEm + track, 0);

const text = (font: opentype.Font, str: string, x: number, y: number, size: number, fill: string, track = 0, anchor = 'start') => {
  let cx = anchor === 'middle' ? x - width(font, str, size, track) / 2 : x;
  let d = '';
  for (const ch of str) {
    const g = font.charToGlyph(ch);
    d += g.getPath(cx, y, size).toPathData(2);
    cx += g.advanceWidth! * size / font.unitsPerEm + track;
  }
  return `<path d="${d}" fill="${fill}"/>`;
};

const wrap = (str: string, size: number, track: number, max: number) => {
  const lines: string[] = [];
  let line = '';
  for (const word of str.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && width(xb, next, size, track) > max) { lines.push(line); line = word; } else line = next;
  }
  if (line) lines.push(line);
  return lines;
};

/** Picks the largest title size (72 down to 48) that fits in four lines. */
const fitTitle = (title: string, max: number) => {
  for (let size = 72; size >= 48; size -= 4) {
    const lines = wrap(title, size, -2, max);
    if (lines.length <= 4) return { size, lines };
  }
  return { size: 48, lines: wrap(title, 48, -2, max).slice(0, 4) };
};

export async function renderOgImage(title: string, kicker: string): Promise<Buffer> {
  const { size, lines } = fitTitle(title, 720);
  const lh = size * 1.08;
  const top = 330 - (lines.length * lh) / 2 + size * 0.8;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="${PAPER}"/>
${text(xb, 'two', 80, 112, 56, INK, -3)}
${text(body, kicker.toUpperCase(), 80, 172, 22, SOFT, 3)}
${lines.map((l, i) => text(xb, l, 76, top + i * lh, size, INK, -2)).join('\n')}
${text(body, 'trytwo.app', 80, 566, 26, SOFT)}
<rect x="906" y="112" width="220" height="320" fill="${INK}"/>
<rect x="890" y="96" width="220" height="320" fill="${RED}" stroke="${INK}" stroke-width="4"/>
${text(xb, '2', 1000, 360, 300, '#FFF4EF', -8, 'middle')}
<rect x="906" y="462" width="220" height="68" fill="${OCHRE}"/>
<rect x="890" y="446" width="220" height="68" fill="${INK}"/>
${text(body, 'Free app', 1000, 489, 28, PAPER, 0, 'middle')}
</svg>`;
  return sharp(Buffer.from(svg)).png().toBuffer();
}
