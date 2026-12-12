// Generates og.png and apple-touch-icon.png in the app's Ink look. Text is drawn as outlines (opentype.js)
// so the output does not depend on installed fonts.
import sharp from 'sharp';
import opentype from 'opentype.js';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const load = (n) => { const b = readFileSync(resolve(`public/fonts/${n}.ttf`)); return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); };
const xb = load('bricolage_grotesque_extrabold'), body = load('instrument_sans_semibold');
const text = (font, str, x, y, size, fill, track = 0, anchor = 'start') => {
  const glyphs = [...str].map((ch) => font.charToGlyph(ch));
  let width = 0; glyphs.forEach((g, i) => { width += g.advanceWidth * size / font.unitsPerEm + (i < glyphs.length - 1 ? track : 0); });
  let cx = anchor === 'middle' ? x - width / 2 : x, d = '';
  glyphs.forEach((g) => { d += g.getPath(cx, y, size).toPathData(2); cx += g.advanceWidth * size / font.unitsPerEm + track; });
  return `<path d="${d}" fill="${fill}"/>`;
};

const PAPER = '#F2EFE7', INK = '#131211', RED = '#E2361F', OCHRE = '#EFB23B';
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="${PAPER}"/>
${text(xb, 'two', 80, 120, 64, INK, -3)}
${text(xb, 'Drink less.', 76, 340, 128, INK, -5)}
${text(xb, 'Not never.', 76, 468, 128, INK, -5)}
${text(body, 'Two drinks, two days a week, never back to back.', 80, 556, 30, '#5B5852')}
<rect x="906" y="112" width="220" height="320" fill="${INK}"/>
<rect x="890" y="96" width="220" height="320" fill="${RED}" stroke="${INK}" stroke-width="4"/>
${text(xb, '2', 1000, 360, 300, '#FFF4EF', -8, 'middle')}
<rect x="906" y="462" width="220" height="68" fill="${OCHRE}"/>
<rect x="890" y="446" width="220" height="68" fill="${INK}"/>
${text(body, 'Free app', 1000, 489, 28, PAPER, 0, 'middle')}
</svg>`;
await sharp(Buffer.from(og)).png().toFile('public/og.png');

const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180"><rect width="180" height="180" fill="${PAPER}"/>${text(xb, '2', 90, 150, 170, INK, 0, 'middle')}<rect x="38" y="158" width="104" height="8" fill="${RED}"/></svg>`;
await sharp(Buffer.from(icon)).png().toFile('public/apple-touch-icon.png');
console.log('assets written');
