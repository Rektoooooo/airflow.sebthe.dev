// One-off: derives the web assets from Airflow's screenshots. Run: node scripts/make-assets.mjs <screenshots dir>
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2];
if (!dir) throw new Error("usage: node scripts/make-assets.mjs <screenshots dir>");
mkdirSync("src/assets", { recursive: true });

const shots = {
  "1-popover-auto": 640,
  "2-popover-full-blast-dark": 640,
  "3-fan-animation-and-menu-bar": 1464,
  "7-settings-presets": 1640,
  "8-settings-sensors-dark": 1640,
  "9-settings-helper": 1640,
  "4-onboarding-welcome": 1120,
};
for (const [name, width] of Object.entries(shots)) {
  await sharp(join(dir, `${name}.png`))
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 86 })
    .toFile(`src/assets/${name}.webp`);
}

const icon = join(dir, "10-app-icon.png");
await sharp(icon).resize(128).png().toFile("src/assets/icon.png");
await sharp(icon).resize(64).png().toFile("public/favicon.png");
await sharp(icon).resize(180).png().toFile("public/apple-touch-icon.png");

const wash = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<defs>
<radialGradient id="a" cx="15%" cy="100%" r="70%"><stop offset="0" stop-color="#f9b6a8"/><stop offset="1" stop-color="#f9b6a8" stop-opacity="0"/></radialGradient>
<radialGradient id="b" cx="85%" cy="100%" r="70%"><stop offset="0" stop-color="#c08cf8"/><stop offset="1" stop-color="#c08cf8" stop-opacity="0"/></radialGradient>
<radialGradient id="c" cx="50%" cy="115%" r="70%"><stop offset="0" stop-color="#8199fb"/><stop offset="1" stop-color="#8199fb" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1200" height="630" fill="#f3f1ff"/><rect width="1200" height="630" fill="url(#a)"/><rect width="1200" height="630" fill="url(#b)"/><rect width="1200" height="630" fill="url(#c)"/></svg>`);
const big = await sharp(icon).resize(300).png().toBuffer();
await sharp(wash)
  .composite([{ input: big, gravity: "center" }])
  .jpeg({ quality: 88 })
  .toFile("public/og-image.jpg");
