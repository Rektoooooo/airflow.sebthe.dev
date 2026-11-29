// Derives the web images from Airflow's screenshots. Run: node scripts/make-assets.mjs <Airflow/screenshots>
// Every screenshot is a 2x capture, so each one gets a 2x WebP and a half-size 1x WebP. The settings shots are
// cropped to the part a card shows (no sidebar), so the files stay small and the text stays at its real size.
import sharp from "sharp";
import { mkdirSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2];
if (!dir) throw new Error("usage: node scripts/make-assets.mjs <screenshots dir>");
const out = "src/assets";
mkdirSync(out, { recursive: true });
for (const f of readdirSync(out)) if (/\.(webp|png)$/.test(f)) rmSync(join(out, f));

/** name: [source, crop or null] */
const shots = {
  "popover-auto": ["1-popover-auto.png", null],
  "popover-full-blast": ["2-popover-full-blast-dark.png", null],
  "fan-strip": ["3-fan-animation-and-menu-bar.png", null],
  presets: ["7-settings-presets.png", { left: 296, top: 186, width: 1344, height: 1014 }],
  sensors: ["8-settings-sensors-dark.png", { left: 296, top: 186, width: 1344, height: 1014 }],
  helper: ["9-settings-helper.png", { left: 296, top: 186, width: 1344, height: 762 }],
};

for (const [name, [file, crop]] of Object.entries(shots)) {
  const base = crop ? sharp(join(dir, file)).extract(crop) : sharp(join(dir, file));
  const buf = await base.png().toBuffer();
  const { width } = await sharp(buf).metadata();
  await sharp(buf).webp({ quality: 84, effort: 6 }).toFile(`${out}/${name}@2x.webp`);
  await sharp(buf)
    .resize({ width: Math.round(width / 2) })
    .webp({ quality: 86, effort: 6 })
    .toFile(`${out}/${name}.webp`);
}

const icon = join(dir, "10-app-icon.png");
for (const size of [64, 128, 224]) {
  await sharp(icon).resize(size).webp({ quality: 90, effort: 6 }).toFile(`${out}/icon-${size}.webp`);
}
await sharp(icon).resize(64).png().toFile("public/favicon.png");
await sharp(icon).resize(180).png().toFile("public/apple-touch-icon.png");
// public/og-image.jpg is rendered from scripts/og.html (see README).
