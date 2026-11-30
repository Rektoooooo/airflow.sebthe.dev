// Derives the web images from Airflow's screenshots. Run: node scripts/make-assets.mjs <Airflow/screenshots>
// The screenshots are 3x captures (Airflow --render-snapshots <dir> --site --snapshot-scale 3), so each one gets a
// 3x WebP and 2x and 1x WebPs scaled down from it. The settings shots are cropped to the part a card shows (no
// sidebar). UI text and gradients smear at ordinary WebP settings, so these use quality 92 with sharp colour edges.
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
  presets: ["7-settings-presets.png", { left: 444, top: 279, width: 2016, height: 1521 }],
  sensors: ["8-settings-sensors-dark.png", { left: 444, top: 279, width: 2016, height: 1521 }],
  helper: ["9-settings-helper.png", { left: 444, top: 279, width: 2016, height: 1143 }],
};

for (const [name, [file, crop]] of Object.entries(shots)) {
  const base = crop ? sharp(join(dir, file)).extract(crop) : sharp(join(dir, file));
  const buf = await base.png().toBuffer();
  const { width } = await sharp(buf).metadata();
  const webp = { quality: 92, smartSubsample: true, effort: 6 };
  await sharp(buf).webp(webp).toFile(`${out}/${name}@3x.webp`);
  for (const [suffix, scale] of [
    ["@2x", 2],
    ["", 1],
  ]) {
    await sharp(buf)
      .resize({ width: Math.round((width * scale) / 3), kernel: "lanczos3" })
      .webp(webp)
      .toFile(`${out}/${name}${suffix}.webp`);
  }
}

const icon = join(dir, "10-app-icon.png");
for (const size of [64, 128, 224]) {
  await sharp(icon).resize(size).webp({ quality: 90, effort: 6 }).toFile(`${out}/icon-${size}.webp`);
}
await sharp(icon).resize(64).png().toFile("public/favicon.png");
await sharp(icon).resize(180).png().toFile("public/apple-touch-icon.png");
// public/og-image.jpg is rendered from scripts/og.html (see README).
