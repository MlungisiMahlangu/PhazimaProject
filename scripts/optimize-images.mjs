import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const defaultSourceDir = path.resolve("_source/picss");
const outDir = path.resolve("public/images");
const iconsDir = path.resolve("public/icons");
await fs.mkdir(outDir, { recursive: true });
await fs.mkdir(iconsDir, { recursive: true });

const map = [
  {
    dir: "_source/picss2/pics2",
    file: "Electrician Servicing Industrial Control Panel.png",
    slug: "about-electrician-control-panel",
    maxWidth: 1800,
    quality: 82,
  },
  {
    file: "Sunset Substation with Dark Sky Space.png",
    slug: "substation-sunset-hero",
    maxWidth: 2048,
  },
  {
    file: "Golden Hour Power Substation.png",
    slug: "substation-golden-hour",
    maxWidth: 2048,
  },
  {
    file: "WhatsApp Image 2026-12-02 at 09.47.17.jpeg",
    slug: "standby-generator-canopy",
    maxWidth: 1200,
  },
  {
    file: "WhatsApp Image 2026-12-02 at 09.47.18.jpeg",
    slug: "standby-generator-open",
    maxWidth: 1600,
  },
  {
    file: "WhatsApp Image 2026-12-02 at 09.47.19.jpeg",
    slug: "generator-control-panel",
    maxWidth: 900,
  },
  {
    file: "WhatsApp Image 2026-12-02 at 09.47.19 (1).jpeg",
    slug: "generator-control-panel-detail",
    maxWidth: 900,
  },
  {
    file: "WhatsApp Image 2026-12-02 at 09.47.20.jpeg",
    slug: "generator-compound",
    maxWidth: 1600,
  },
  {
    file: "p1.png",
    slug: "silent-generator-commercial",
    maxWidth: 412,
    quality: 82,
  },
  {
    file: "p2.png",
    slug: "silent-generator-forklift",
    maxWidth: 976,
  },
  {
    file: "p3.png",
    slug: "lv-switchgear-team",
    maxWidth: 330,
    quality: 84,
  },
  {
    file: "WhatsApp Image 2026-12-02 at 09.50.09.jpeg",
    slug: "overhead-line-pole",
    maxWidth: 780,
  },
  {
    file: "WhatsApp Image 2026-12-02 at 09.50.11.jpeg",
    slug: "overhead-line-linemen",
    maxWidth: 780,
  },
  {
    file: "WhatsApp Image 2026-12-02 at 09.50.11 (1).jpeg",
    slug: "overhead-line-ladder",
    maxWidth: 780,
  },
  {
    file: "WhatsApp Image 2026-12-02 at 10.03.59.jpeg",
    slug: "solar-inverter-wall",
    maxWidth: 1600,
  },
  {
    file: "WhatsApp Image 2026-12-02 at 10.04.00.jpeg",
    slug: "battery-rack",
    maxWidth: 738,
  },
  {
    file: "WhatsApp Image 2026-12-02 at 10.04.00 (1).jpeg",
    slug: "hybrid-inverter-battery",
    maxWidth: 900,
  },
  {
    file: "WhatsApp Image 2026-12-02 at 10.04.00 (2).jpeg",
    slug: "inverter-display",
    maxWidth: 900,
  },
  {
    file: "WhatsApp Image 2026-12-02 at 10.04.02.jpeg",
    slug: "inverter-clamp-meter",
    maxWidth: 1200,
  },
  {
    file: "WhatsApp Image 2026-12-02 at 10.04.02 (1).jpeg",
    slug: "technician-battery-rack",
    maxWidth: 1200,
  },
  {
    file: "WhatsApp Image 2026-12-02 at 10.10.40.jpeg",
    slug: "electrician-distribution-board",
    maxWidth: 900,
  },
  {
    file: "WhatsApp Image 2026-12-02 at 10.10.40 (1).jpeg",
    slug: "distribution-boards-industrial",
    maxWidth: 900,
  },
  {
    file: "WhatsApp Image 2026-12-02 at 10.10.41.jpeg",
    slug: "switchboard-rewiring",
    maxWidth: 863,
  },
  {
    file: "WhatsApp Image 2026-12-02 at 10.10.41 (1).jpeg",
    slug: "industrial-workshop-installation",
    maxWidth: 1200,
  },
  {
    file: "WhatsApp Image 2026-12-02 at 10.10.42.jpeg",
    slug: "cable-trench",
    maxWidth: 1200,
    quality: 70,
  },
  {
    file: "WhatsApp Image 2026-12-02 at 10.10.42 (1).jpeg",
    slug: "cable-trench-workers",
    maxWidth: 1200,
    quality: 70,
  },
  {
    file: "WhatsApp Image 2026-12-02 at 10.10.42 (2).jpeg",
    slug: "kiosk-installation",
    maxWidth: 900,
  },
];

const manifest = {};

for (const item of map) {
  const sourceDir = item.dir ? path.resolve(item.dir) : defaultSourceDir;
  const input = path.join(sourceDir, item.file);
  const output = path.join(outDir, `${item.slug}.webp`);
  const quality = item.quality ?? 80;

  const info = await sharp(input)
    .rotate()
    .resize({ width: item.maxWidth, withoutEnlargement: true })
    .webp({ quality, effort: 5 })
    .toFile(output);

  const blurBuffer = await sharp(input)
    .rotate()
    .resize({ width: 24 })
    .webp({ quality: 38 })
    .toBuffer();

  manifest[item.slug] = {
    src: `/images/${item.slug}.webp`,
    width: info.width,
    height: info.height,
    blurDataURL: `data:image/webp;base64,${blurBuffer.toString("base64")}`,
  };

  const sizeKb = Math.round((await fs.stat(output)).size / 1024);
  console.log(`${item.slug}: ${info.width}x${info.height} (${sizeKb} KB)`);
}

await fs.writeFile(
  path.resolve("src/data/image-manifest.json"),
  `${JSON.stringify(manifest, null, 2)}\n`,
);

const markSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#0a1b3d"/>
  <g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.6">
    <path d="M8 40h22.5" stroke="#ffffff"/>
    <path d="M32 43.4V47M24 49.5h16M27 53.5h10M29.5 57.5h5" stroke="#ffffff"/>
    <path d="M32 38.8 18 16" stroke="#d7263d"/>
    <path d="M32 39V12.5" stroke="#f5c518"/>
    <path d="M32 38.8 46 16" stroke="#2f5bea"/>
  </g>
  <circle cx="32" cy="40" r="3.4" fill="#ffffff"/>
  <circle cx="18" cy="16" r="2.6" fill="#d7263d"/>
  <circle cx="32" cy="12.5" r="2.6" fill="#f5c518"/>
  <circle cx="46" cy="16" r="2.6" fill="#2f5bea"/>
</svg>`;

await fs.writeFile(path.resolve("src/app/icon.svg"), markSvg);
for (const size of [192, 512]) {
  await sharp(Buffer.from(markSvg)).resize(size, size).png().toFile(path.join(iconsDir, `icon-${size}.png`));
}
await sharp(Buffer.from(markSvg)).resize(180, 180).png().toFile(path.resolve("src/app/apple-icon.png"));

console.log("Manifest and icons generated.");
