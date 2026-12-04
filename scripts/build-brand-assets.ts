import fs from "node:fs";
import path from "node:path";
import * as fontkit from "fontkit";
import sharp from "sharp";
import { logoPalette } from "../src/components/brand/logo-colors";
import {
  LOGO_FULL,
  LOGO_MARK,
  type LockupGeometry,
} from "../src/components/brand/logo-geometry";

const ROOT = process.cwd();
const BOLD_FONT = path.join(
  ROOT,
  "node_modules/@fontsource/playfair-display/files/playfair-display-latin-700-normal.woff2",
);

const font = fontkit.openSync(BOLD_FONT);

type TextBlock = {
  text: string;
  x: number;
  y: number;
  size: number;
  length: number;
};

/** Convert a line of text into SVG path data, distributing tracking to hit `length`. */
function outlinedText({ text, x, y, size, length }: TextBlock, fill: string): string {
  const run = font.layout(text);
  const scale = size / font.unitsPerEm;
  const advances = run.glyphs.map((glyph) => glyph.advanceWidth * scale);
  const natural = advances.reduce((total, advance) => total + advance, 0);
  const gaps = Math.max(1, run.glyphs.length - 1);
  const extra = (length - natural) / gaps;

  let cursor = x;
  let combined = "";

  run.glyphs.forEach((glyph, index) => {
    const svgPath = glyph.path.scale(scale, -scale).translate(cursor, y).toSVG();
    const d = svgPath.replace(/^<path d="/, "").replace(/"\/>$/, "");
    if (d) combined += `${d} `;
    cursor += (advances[index] ?? 0) + extra;
  });

  return `<path d="${combined.trim()}" fill="${fill}"/>`;
}

function lockupMarkup(geometry: LockupGeometry, onDark: boolean, outlined: boolean): string {
  const p = logoPalette(onDark);
  const { line, leftDot, node, wires, earth } = geometry;
  const textFill = p.name;

  const textBlocks = [geometry.name, geometry.subtitle].filter(
    (block): block is NonNullable<typeof block> => Boolean(block),
  );

  const text =
    textFill &&
    textBlocks
      .map((block) =>
        outlined
          ? outlinedText(block, textFill)
          : `<text x="${block.x}" y="${block.y}" font-size="${block.size}" font-weight="${block.weight}" textLength="${block.length}" lengthAdjust="spacing" font-family="Georgia, 'Times New Roman', serif" fill="${textFill}">${block.text}</text>`,
      )
      .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${geometry.viewBox}" fill="none">
  <title>Phazima Electrical Projects</title>
  <g stroke-linecap="round" stroke-linejoin="round">
    <path d="M${line.x1} ${line.y}H${line.x2}" stroke="${p.line}" stroke-width="${geometry.strokeWidth}"/>
    <path d="M${node.x} ${earth.stemFromY}V${earth.stemToY}" stroke="${p.earth}" stroke-width="${earth.strokeWidth}"/>
    ${earth.bars
      .map(
        (bar) =>
          `<path d="M${node.x - bar.width / 2} ${bar.y}H${node.x + bar.width / 2}" stroke="${p.earth}" stroke-width="${earth.strokeWidth}"/>`,
      )
      .join("\n    ")}
    ${wires
      .map(
        (wire) =>
          `<path d="M${wire.from[0]} ${wire.from[1]}L${wire.to[0]} ${wire.to[1]}" stroke="${p[wire.color]}" stroke-width="${geometry.strokeWidth}"/>`,
      )
      .join("\n    ")}
  </g>
  <circle cx="${leftDot.x}" cy="${leftDot.y}" r="${leftDot.r}" fill="${p.line}"/>
  <circle cx="${node.x}" cy="${node.y}" r="${node.r}" fill="${p.line}"/>
  ${wires
    .map(
      (wire) =>
        `<circle cx="${wire.to[0]}" cy="${wire.to[1]}" r="${wire.dotRadius}" fill="${p[wire.color]}"/>`,
    )
    .join("\n  ")}
  ${text}
</svg>`;
}

/** Mark artwork without the tile, drawn at the top-left of its own 64x64 space. */
function markMarkup(onDark: boolean, { x = 0, y = 0, size = 64 } = {}): string {
  const p = logoPalette(onDark);
  const { line, node, wires, earth, strokeWidth } = LOGO_MARK;
  const scale = size / 64;

  return `<g transform="translate(${x} ${y}) scale(${scale})" stroke-linecap="round" stroke-linejoin="round">
    <path d="M${line.x1} ${line.y}H${line.x2}" stroke="${p.line}" stroke-width="${strokeWidth}"/>
    <path d="M${node.x} ${earth.stemFromY}V${earth.stemToY}" stroke="${p.earth}" stroke-width="${earth.strokeWidth}"/>
    ${earth.bars
      .map(
        (bar) =>
          `<path d="M${node.x - bar.width / 2} ${bar.y}H${node.x + bar.width / 2}" stroke="${p.earth}" stroke-width="${earth.strokeWidth}"/>`,
      )
      .join("\n    ")}
    ${wires
      .map(
        (wire) =>
          `<path d="M${wire.from[0]} ${wire.from[1]}L${wire.to[0]} ${wire.to[1]}" stroke="${p[wire.color]}" stroke-width="${strokeWidth}"/>`,
      )
      .join("\n    ")}
    <circle cx="${node.x}" cy="${node.y}" r="${node.r}" fill="${p.line}"/>
    ${wires
      .map(
        (wire) =>
          `<circle cx="${wire.to[0]}" cy="${wire.to[1]}" r="${wire.dotRadius}" fill="${p[wire.color]}"/>`,
      )
      .join("\n    ")}
  </g>`;
}

function tileSvg({
  size,
  radius,
  markSize,
}: {
  size: number;
  radius: number;
  markSize: number;
}): string {
  const inset = (size - markSize) / 2;
  // White tile keeps the black busbar and brown earth of the original card.
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="${radius}" fill="#FFFFFF"/>
  ${markMarkup(false, { x: inset, y: inset, size: markSize })}
</svg>`;
}

async function writePng(svg: string, file: string, width: number, height?: number) {
  const target = path.join(ROOT, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  await sharp(Buffer.from(svg), { density: 300 })
    .resize({ width, height, fit: "contain" })
    .png()
    .toFile(target);
  console.log(`wrote ${file}`);
}

async function main() {
  // Static lockups: outlined paths so no font is needed by consumers.
  const fullLight = lockupMarkup(LOGO_FULL, false, true);
  const fullDark = lockupMarkup(LOGO_FULL, true, true);
  for (const [file, svg] of [
    ["public/brand/logo-full.svg", fullLight],
    ["public/brand/logo-full-on-dark.svg", fullDark],
  ] as const) {
    const target = path.join(ROOT, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, `${svg}\n`);
    console.log(`wrote ${file}`);
  }

  await writePng(fullLight, "public/brand/logo-full.png", 1600);
  await writePng(fullDark, "public/brand/logo-full-on-dark.png", 1600);

  const markSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${markMarkup(false)}</svg>`;
  await writePng(markSvg, "public/brand/logo-mark.png", 512);

  // App icons: rounded white tile for "any", full-bleed for maskable.
  fs.writeFileSync(
    path.join(ROOT, "src/app/icon.svg"),
    `${tileSvg({ size: 64, radius: 14, markSize: 52 })}\n`,
  );
  console.log("wrote src/app/icon.svg");

  await writePng(tileSvg({ size: 180, radius: 0, markSize: 138 }), "src/app/apple-icon.png", 180);
  await writePng(tileSvg({ size: 192, radius: 42, markSize: 156 }), "public/icons/icon-192.png", 192);
  await writePng(tileSvg({ size: 512, radius: 112, markSize: 416 }), "public/icons/icon-512.png", 512);
  await writePng(
    tileSvg({ size: 512, radius: 0, markSize: 320 }),
    "public/icons/icon-maskable-512.png",
    512,
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
