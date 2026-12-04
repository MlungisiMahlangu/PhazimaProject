import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

/**
 * Render the LogoMark geometry to a 2x PNG for email headers.
 * The header has a solid navy background, so the mark uses white conductors.
 */
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 64 64" fill="none">
  <g stroke-linecap="round" stroke-linejoin="round" stroke-width="2.6" stroke="#ffffff">
    <path d="M3 40h27.5" />
    <path d="M32 43.4V47" />
    <path d="M24 49.5h16" />
    <path d="M27 53.5h10" />
    <path d="M29.5 57.5h5" />
    <path d="M32 38.8 18 16" stroke="#d7263d" />
    <path d="M32 39V12.5" stroke="#f5c518" />
    <path d="M32 38.8 46 16" stroke="#2f5bea" />
  </g>
  <circle cx="32" cy="40" r="3.4" fill="#ffffff" />
  <circle cx="18" cy="16" r="2.6" fill="#d7263d" />
  <circle cx="32" cy="12.5" r="2.6" fill="#f5c518" />
  <circle cx="46" cy="16" r="2.6" fill="#2f5bea" />
</svg>`;

const output = path.join(process.cwd(), "public", "email", "logo-mark.png");

await mkdir(path.dirname(output), { recursive: true });
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(output);
console.log(`Wrote ${path.relative(process.cwd(), output)}`);
