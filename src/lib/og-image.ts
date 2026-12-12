import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { create } from 'fontkitten';
import sharp from 'sharp';

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

const COLORS = {
  background: '#0B1220',
  text: '#F8FAFC',
  muted: '#94A3B8',
  accent: '#38BDF8',
  line: '#1E293B',
  node: '#334155',
};

const TEXT_X = 440;
const TEXT_WIDTH = 690;

const FONT_DIR = 'node_modules';
const HEADING_FONT = '@fontsource/space-grotesk/files/space-grotesk-{subset}-600-normal.woff2';
const BODY_FONT = '@fontsource-variable/inter/files/inter-{subset}-wght-normal.woff2';

// Text is drawn as glyph outlines, so the output does not depend on fonts
// installed on the build machine (sharp cannot read WOFF2 files).
// fontkitten cannot change the weight of a variable WOFF2 font: Inter is used at
// its default weight (400) and the heading needs a static 600 file.
async function loadFont(filePattern: string) {
  // The latin-ext file holds the Turkish letters ğ, ş and İ.
  const subsets = await Promise.all(
    ['latin', 'latin-ext'].map(async (subset) => {
      const file = path.resolve(FONT_DIR, filePattern.replace('{subset}', subset));
      const font = create(await readFile(file));
      if (!('glyphForCodePoint' in font)) throw new Error(`Unexpected font collection: ${file}`);
      return font;
    }),
  );

  const glyphs = (text: string) =>
    [...text].map((char) => {
      const codePoint = char.codePointAt(0)!;
      const font = subsets.find((subset) => subset.hasGlyphForCodePoint(codePoint));
      if (!font) throw new Error(`"${char}" in "${text}" is not available in ${filePattern}.`);
      return { glyph: font.glyphForCodePoint(codePoint), unitsPerEm: font.unitsPerEm };
    });

  const width = (text: string, size: number, spacing = 0) =>
    glyphs(text).reduce(
      (sum, { glyph, unitsPerEm }) => sum + (glyph.advanceWidth * size) / unitsPerEm + spacing,
      0,
    );

  const draw = (text: string, x: number, y: number, size: number, color: string, spacing = 0) => {
    let cursor = x;
    const paths = glyphs(text).map(({ glyph, unitsPerEm }) => {
      const scale = size / unitsPerEm;
      const svg = `<path transform="translate(${cursor} ${y}) scale(${scale} ${-scale})" d="${glyph.path.toSVG()}"/>`;
      cursor += glyph.advanceWidth * scale + spacing;
      return svg;
    });
    return `<g fill="${color}">${paths.join('')}</g>`;
  };

  const wrap = (text: string, size: number, maxWidth: number) => {
    const lines: string[] = [];
    for (const word of text.split(/\s+/)) {
      const last = lines.at(-1);
      if (last !== undefined && width(`${last} ${word}`, size) <= maxWidth) {
        lines[lines.length - 1] = `${last} ${word}`;
      } else {
        lines.push(word);
      }
    }
    return lines;
  };

  return { draw, wrap };
}

const fonts = Promise.all([loadFont(HEADING_FONT), loadFont(BODY_FONT)]);

/** Circuit traces from the LinkedIn cover, redrawn for the 1200x630 format. */
const traces = `
  <g fill="none" stroke-width="2">
    <g stroke="${COLORS.line}">
      <path d="M0 120H110L140 150H250L280 120H360"/>
      <path d="M0 390H130L160 360H290L320 390H350"/>
      <path d="M0 510H70L100 480H230L260 510H300"/>
    </g>
    <path d="M0 250H60L90 280H200L230 250H320" stroke="${COLORS.accent}" stroke-opacity="0.65"/>
    <g stroke="${COLORS.node}" fill="${COLORS.background}">
      <circle cx="360" cy="120" r="7"/><circle cx="250" cy="150" r="6"/>
      <circle cx="290" cy="360" r="6"/><circle cx="350" cy="390" r="7"/>
      <circle cx="300" cy="510" r="7"/>
    </g>
  </g>
  <circle cx="320" cy="250" r="9" fill="${COLORS.accent}"/>`;

interface OgImageOptions {
  title: string;
  /** Short topic line above the title. */
  topics?: string;
  footer: string;
}

// Largest size whose wrapped title still fits the line limit.
const TITLE_SIZES = [
  { size: 72, maxLines: 3 },
  { size: 58, maxLines: 4 },
  { size: 46, maxLines: 6 },
];

export async function renderOgImage({ title, topics, footer }: OgImageOptions) {
  const [heading, body] = await fonts;

  const candidates = TITLE_SIZES.map(({ size, maxLines }) => ({
    size,
    maxLines,
    lines: heading.wrap(title, size, TEXT_WIDTH),
  }));
  const fit = candidates.find(({ lines, maxLines }) => lines.length <= maxLines);
  if (!fit) throw new Error(`Title is too long for the Open Graph image: "${title}"`);

  const { size, lines } = fit;
  const lineHeight = size * 1.12;
  const topicsHeight = topics ? 52 : 0;
  const footerHeight = 70;
  const blockHeight = topicsHeight + lines.length * lineHeight + footerHeight;
  const top = (OG_HEIGHT - blockHeight) / 2;
  const titleTop = top + topicsHeight;
  const footerY = titleTop + lines.length * lineHeight + footerHeight - 16;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${OG_WIDTH}" height="${OG_HEIGHT}">
    <rect width="100%" height="100%" fill="${COLORS.background}"/>
    ${traces}
    ${topics ? heading.draw(topics, TEXT_X, top + 22, 22, COLORS.accent, 1.5) : ''}
    ${lines
      .map((line, i) => heading.draw(line, TEXT_X, titleTop + size * 0.9 + i * lineHeight, size, COLORS.text))
      .join('')}
    ${body.draw(footer, TEXT_X, footerY, 24, COLORS.muted)}
  </svg>`;

  return sharp(Buffer.from(svg)).png({ palette: true }).toBuffer();
}
