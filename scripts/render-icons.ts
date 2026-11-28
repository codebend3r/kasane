// Renders every icon in `assets/` from the logo's definition below, so the
// images are never edited by hand. Needs network access for the Noto Sans JP
// glyph and the Playwright Chromium from `bun run e2e:install`.
//
//   bun run icons:render
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { chromium } from "@playwright/test";
import { COLOR } from "@/theme";

const OUT_DIR = "assets";
const GLYPH = "重";
const FONT_FAMILY = "Noto Sans JP";
const FONT_URL =
  "https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@900&display=swap";
// The glyph sits low in its em box; this lifts it to the optical centre.
const LIFT_EM = -0.038;
const FULL = 1024;

const CYAN = COLOR.sideAnime;
const CORAL = COLOR.sideManga;
const WHITE = COLOR.textPrimary;
const BLACK = COLOR.background;

const SPLIT_FILL = `linear-gradient(135deg, ${CYAN} 0%, ${CYAN} 40%, ${WHITE} 40%, ${WHITE} 60%, ${CORAL} 60%, ${CORAL} 100%)`;
const SPLIT_GROUND = `linear-gradient(135deg, ${CYAN} 0%, ${CYAN} 50%, ${CORAL} 50%, ${CORAL} 100%)`;

type Frame = { size: number; background: string; radius: number; mark: string };
type Icon = Frame & { file: string };
type Overlap = { px: number; shift: number };

const lifted = (style: string) =>
  `<span style="display:inline-block;transform:translateY(${LIFT_EM}em);${style}">${GLYPH}</span>`;

/** The primary mark: one glyph filled with the three colours on the diagonal. */
const layeredMark = (px: number) =>
  lifted(
    `font-size:${px}px;color:transparent;background-image:${SPLIT_FILL};-webkit-background-clip:text;background-clip:text`,
  );

const solidMark = (px: number) => lifted(`font-size:${px}px;color:${BLACK}`);

/** Two offset glyphs, black where they overlap. */
const overlapMark = ({ px, shift }: Overlap) => {
  const near = FULL / 2 - shift;
  const far = FULL / 2 + shift;
  const at = (xy: number) =>
    `x="${xy}" y="${xy}" text-anchor="middle" dominant-baseline="central"`;
  return `<svg viewBox="0 0 ${FULL} ${FULL}" width="${FULL}" height="${FULL}" style="font-size:${px}px">
<defs><clipPath id="near"><text ${at(near)}>${GLYPH}</text></clipPath></defs>
<g transform="translate(0,${LIFT_EM * px})">
<text ${at(near)} fill="${CYAN}">${GLYPH}</text>
<text ${at(far)} fill="${CORAL}">${GLYPH}</text>
<text ${at(far)} fill="${BLACK}" clip-path="url(#near)">${GLYPH}</text>
</g>
</svg>`;
};

const TRANSPARENT = "transparent";

// Android masks an adaptive foreground to roughly its middle two thirds, so
// the foreground marks are drawn smaller than their full-bleed counterparts.
const ICONS: readonly Icon[] = [
  {
    file: "icon.png",
    size: FULL,
    background: BLACK,
    radius: 0,
    mark: layeredMark(640),
  },
  {
    file: "adaptive-icon.png",
    size: FULL,
    background: TRANSPARENT,
    radius: 0,
    mark: layeredMark(420),
  },
  {
    file: "splash-icon.png",
    size: FULL,
    background: TRANSPARENT,
    radius: 0,
    mark: layeredMark(560),
  },
  // The mark alone, cropped close, for the in-app header.
  {
    file: "logo-mark.png",
    size: 512,
    background: TRANSPARENT,
    radius: 0,
    mark: layeredMark(540),
  },
  {
    file: "favicon.png",
    size: 256,
    background: BLACK,
    radius: 56,
    mark: layeredMark(168),
  },
  {
    file: "icons/icon-split.png",
    size: FULL,
    background: SPLIT_GROUND,
    radius: 0,
    mark: solidMark(600),
  },
  {
    file: "icons/icon-split-foreground.png",
    size: FULL,
    background: SPLIT_GROUND,
    radius: 0,
    mark: solidMark(400),
  },
  {
    file: "icons/icon-light.png",
    size: FULL,
    background: WHITE,
    radius: 0,
    mark: overlapMark({ px: 600, shift: 28 }),
  },
  {
    file: "icons/icon-light-foreground.png",
    size: FULL,
    background: TRANSPARENT,
    radius: 0,
    mark: overlapMark({ px: 390, shift: 18 }),
  },
];

const html = ({ size, background, radius, mark }: Frame) =>
  `<!doctype html><html lang="ja"><head><meta charset="utf-8">
<link rel="stylesheet" href="${FONT_URL}">
<style>html,body{margin:0;background:transparent}body{font-family:'${FONT_FAMILY}',sans-serif;font-weight:900;line-height:1}</style>
</head><body><div style="width:${size}px;height:${size}px;background:${background};border-radius:${radius}px;display:grid;place-items:center;overflow:hidden">${mark}</div></body></html>`;

const browser = await chromium.launch();

// One page at a time: every icon waits on the same web font, and a shared
// browser keeps it cached after the first.
await ICONS.reduce(async (previous, icon) => {
  await previous;
  const path = join(OUT_DIR, icon.file);
  mkdirSync(dirname(path), { recursive: true });
  const page = await browser.newPage({
    viewport: { width: icon.size, height: icon.size },
    deviceScaleFactor: 1,
  });
  await page.setContent(html(icon), { waitUntil: "networkidle" });
  const hasFont = await page.evaluate(
    async ({ family, glyph }) => {
      const font = `900 100px '${family}'`;
      await document.fonts.load(font, glyph);
      return document.fonts.check(font, glyph);
    },
    { family: FONT_FAMILY, glyph: GLYPH },
  );
  if (!hasFont) {
    throw new Error(`${FONT_FAMILY} did not load; ${icon.file} not rendered`);
  }
  await page.screenshot({
    path,
    omitBackground: icon.background === TRANSPARENT,
    clip: { x: 0, y: 0, width: icon.size, height: icon.size },
  });
  await page.close();
  console.log(`rendered ${path}`);
}, Promise.resolve());

await browser.close();
