import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import opentype, { type Font } from 'opentype.js';
import sharp from 'sharp';

/**
 * Builds 1200x630 Open Graph images for social cards.
 *
 * Text is converted to vector outlines with the site's own Cinzel file instead of being
 * rendered as SVG <text>, because sharp's renderer can't load web fonts and would fall back
 * to whatever serif the build machine happens to have installed.
 */

export interface OgInput {
  /** Small gold line above the title. */
  kicker: string;
  title: string;
  /** Only the homepage passes this; it switches to the hero layout. */
  subtitle?: string;
  /**
   * Inner markup of a page emblem from src/assets/emblems, without its outer <svg>. When given
   * it replaces the generic swords ring, and the title wraps narrower to leave room for it.
   */
  emblem?: string;
}

const WIDTH = 1200;
const HEIGHT = 630;
const MARGIN = 84;
/** Keeps three-line titles clear of the emblem in the bottom-right corner. */
const TITLE_WIDTH = 872;
const TITLE_WIDTH_BESIDE_EMBLEM = 690;
/** Page emblems are 480 units square; this is where one sits on the card. */
const EMBLEM = { x: 810, y: 135, size: 360 };

const C = {
  bg: '#0f0e0b',
  ink: '#ece4d3',
  ink2: '#b8af9d',
  gold: '#d8a94a',
  ready: '#86b4e3',
  sand: '#ddb95f',
  blood: '#d44b41',
} as const;

const toArrayBuffer = (buffer: Buffer): ArrayBuffer => new Uint8Array(buffer).buffer;

/** Walks up from the working directory until a matching node_modules file is found. */
function readPackageFile(...segments: string[]): Buffer {
  let dir = process.cwd();
  for (;;) {
    const candidate = join(dir, 'node_modules', ...segments);
    if (existsSync(candidate)) return readFileSync(candidate);
    const parent = dirname(dir);
    if (parent === dir) {
      throw new Error(`Could not locate ${segments.join('/')}; run the build from the project root.`);
    }
    dir = parent;
  }
}

let cached: { bold: Font; semibold: Font } | undefined;

function loadFonts(): { bold: Font; semibold: Font } {
  if (!cached) {
    cached = {
      bold: opentype.parse(
        toArrayBuffer(readPackageFile('@fontsource', 'cinzel', 'files', 'cinzel-latin-700-normal.woff')),
      ),
      semibold: opentype.parse(
        toArrayBuffer(readPackageFile('@fontsource', 'cinzel', 'files', 'cinzel-latin-600-normal.woff')),
      ),
    };
  }
  return cached;
}

/** Returns a filled <path> for one line of text. `tracking` is in em. */
function outline(font: Font, value: string, x: number, y: number, size: number, tracking = 0): string {
  const d = font.getPath(value, x, y, size, { letterSpacing: tracking }).toPathData(1);
  return `<path d="${d}"/>`;
}

function wrap(font: Font, value: string, size: number, maxWidth: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of value.split(' ')) {
    const candidate = line ? `${line} ${word}` : word;
    if (line && font.getAdvanceWidth(candidate, size) > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function background(): string {
  return `
    <defs>
      <radialGradient id="glow" cx="16%" cy="0%" r="78%">
        <stop offset="0" stop-color="${C.gold}" stop-opacity="0.17"/>
        <stop offset="1" stop-color="${C.gold}" stop-opacity="0"/>
      </radialGradient>
      <pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(135)">
        <line x1="0" y1="0" x2="0" y2="9" stroke="#ffffff" stroke-opacity="0.022" stroke-width="2"/>
      </pattern>
    </defs>
    <rect width="${WIDTH}" height="${HEIGHT}" fill="${C.bg}"/>
    <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#glow)"/>
    <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#hatch)"/>
    <rect x="0" y="0" width="400" height="4" fill="${C.ready}"/>
    <rect x="400" y="0" width="400" height="4" fill="${C.sand}"/>
    <rect x="800" y="0" width="400" height="4" fill="${C.blood}"/>`;
}

/** Crossed swords inside a three-part ring, one segment per stance. Used by the homepage. */
function genericEmblem(cx: number, cy: number): string {
  const r = 86;
  const arc = 158;
  const rest = 2 * Math.PI * r - arc;
  const segment = (color: string, rotate: number) =>
    `<circle r="${r}" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${arc.toFixed(2)} ${rest.toFixed(2)}" transform="rotate(${rotate})"/>`;
  return `
    <g transform="translate(${cx} ${cy})">
      ${segment(C.ready, -78)}
      ${segment(C.sand, 42)}
      ${segment(C.blood, 162)}
      <circle r="66" fill="none" stroke="${C.gold}" stroke-opacity="0.28"/>
      <g stroke-linecap="round">
        <line x1="-32" y1="-32" x2="24" y2="24" stroke="${C.ink}" stroke-width="6"/>
        <line x1="32" y1="32" x2="44" y2="44" stroke="${C.gold}" stroke-width="6"/>
        <line x1="18" y1="30" x2="30" y2="18" stroke="${C.gold}" stroke-width="5"/>
        <line x1="32" y1="-32" x2="-24" y2="24" stroke="${C.ink}" stroke-width="6"/>
        <line x1="-32" y1="32" x2="-44" y2="44" stroke="${C.gold}" stroke-width="6"/>
        <line x1="-18" y1="30" x2="-30" y2="18" stroke="${C.gold}" stroke-width="5"/>
      </g>
      <circle r="5" fill="${C.blood}"/>
    </g>`;
}

function footer(font: Font): string {
  const bars = [C.ready, C.sand, C.blood]
    .map((color, i) => `<rect x="${MARGIN + i * 58}" y="530" width="46" height="5" rx="2.5" fill="${color}"/>`)
    .join('');
  return `${bars}<g fill="${C.ink2}">${outline(font, 'poe2duelistbuilds.wiki', MARGIN, 588, 26, 0.04)}</g>`;
}

/** Nests a 480x480 emblem markup at the card position reserved for it. */
function pageEmblem(markup: string): string {
  const scale = EMBLEM.size / 480;
  return `<g transform="translate(${EMBLEM.x} ${EMBLEM.y}) scale(${scale})">${markup}</g>`;
}

export function renderOgSvg({ kicker, title, subtitle, emblem }: OgInput): string {
  const { bold, semibold } = loadFonts();
  const body: string[] = [];
  const titleWidth = emblem ? TITLE_WIDTH_BESIDE_EMBLEM : TITLE_WIDTH;

  body.push(`<g fill="${C.gold}">${outline(semibold, kicker.toUpperCase(), MARGIN, 112, 23, 0.16)}</g>`);

  if (subtitle) {
    body.push(`<g fill="${C.ink}">${outline(bold, title, MARGIN, 240, 92)}</g>`);
    wrap(semibold, subtitle, 40, 860).forEach((line, i) => {
      body.push(`<g fill="${C.ink2}">${outline(semibold, line, MARGIN, 328 + i * 54, 40, 0.02)}</g>`);
    });
  } else {
    // Step the size down until the title fits in two lines at full size, three below that.
    const sizes = [82, 68, 60, 52];
    let size = sizes[sizes.length - 1];
    let lines: string[] = [];
    for (const candidate of sizes) {
      size = candidate;
      lines = wrap(bold, title, size, titleWidth);
      if (lines.length <= (candidate === 82 ? 2 : 3)) break;
    }

    const lineHeight = size * 1.2;
    const capHeight = size * 0.72;
    const blockHeight = (lines.length - 1) * lineHeight + capHeight;
    const top = 150 + (300 - blockHeight) / 2;
    lines.forEach((line, i) => {
      const baseline = top + capHeight + i * lineHeight;
      body.push(`<g fill="${C.ink}">${outline(bold, line, MARGIN, baseline, size)}</g>`);
    });
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">${background()}${emblem ? pageEmblem(emblem) : genericEmblem(1072, 420)}${body.join('')}${footer(semibold)}</svg>`;
}

export async function renderOgPng(input: OgInput): Promise<Buffer> {
  const svg = renderOgSvg(input);
  return sharp(Buffer.from(svg))
    .png({ compressionLevel: 9, palette: true })
    .toBuffer();
}
