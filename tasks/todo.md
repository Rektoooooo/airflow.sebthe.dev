# Airflow site redesign (2026-11-29)

Goal: the Airflow sales page should read as a sibling of Bow (bowbrowser.sebthe.dev) and home-row
(homerow.sebthe.dev) without copying either. The first draft was a reskin of Bow's layout and type.

## What the family shares (measured from both sources and live pages)

- **A rounded frame for the hero.** Bow: hero card inset 8/16 px, radius 12–24, shadow-xl, nav inside it, a white
  sticky nav takes over once it scrolls away. home-row: the whole page in a 28 px-radius frame, hairline border, soft
  violet drop shadow; the frame drops away on phones.
- **Pastel washes.** Radial blooms of peach (top/bottom left), violet (top right) and periwinkle (centre/bottom)
  over a pale lilac linear base (#EDE9FB → #F3F0FC → white). Bow adds film grain.
- **A product object floating in the hero.** Bow: pre-rendered clouds. home-row: drifting 3D keycaps, blurred by
  depth. Below the hero text, a big product illustration (Bow's window, home-row's typing card over a keyboard).
- **Hero furniture.** Small rounded-full badge with a chevron, big two-line H1, black primary button with an inset
  highlight, a quiet secondary, a muted meta line ("Free · Apple silicon · macOS 13 or later").
- **Rails and bands.** Full-width bands closed by a hairline; content in a centred column with faint vertical
  guide lines (border-x at 6–8 % ink).
- **Intro pattern.** Eyebrow in a narrow left column; large muted display paragraphs whose first sentence is ink.
- **Feature cards.** A pastel-tinted art box (radius 8–18) holding a UI illustration, caption below: ink title
  then muted text.
- **Closing banner.** Lilac base, blooms rising from the bottom edge (periwinkle centre, peach left, violet right),
  a masked white dot grid, centred H2, the black button, the meta line. home-row puts the icon above it.
- **Motion.** One easing, cubic-bezier(.22,1,.36,1); fade-up reveals of 12–14 px with staggered delays; loops pause
  off screen; everything respects reduced motion.
- **Voice.** Calm, sentence case, headings end with a full stop. No exclamation marks.
- **Light only.** Neither site has a dark mode (both set color-scheme: light), so Airflow stays light too.
- **Each product has its own type.** Bow: Geist 450. home-row: Bricolage Grotesque 700 + Atkinson + Plex Mono.

## Airflow's own identity inside the family

- **Type:** Mona Sans (variable width + weight), semi-expanded and 600 for display: calm, engineered, wide like a
  stream. Normal width for body. JetBrains Mono for readouts and status lines. Not Geist, not Bricolage.
- **Motif: streamlines.** The icon's three waves become thin peach → violet → periwinkle lines drifting across the
  hero, like smoke in a wind tunnel. They return in the closing banner instead of Bow's dot grid.
- **Hero composition:** split, not centred. Text left-aligned on the left; on the right the two popover screenshots
  (light Auto, dark Full blast) stand in the stream, with the app's toast cycling "Applying…" → "Full blast ·
  confirmed". On phones: text, then the popovers peeking from the card's bottom edge.
- **Eyebrows as status lines:** mono, small, with a coloured dot, like the app's "Auto · set by you at 19:55".
- **Big tabular readouts** as display moments: 95 °C, $4.99.
- **Failsafe gauge:** the app's overheat bar (60 → 110 °C, resume 85, full speed 95) drawn in CSS, filling on reveal.
- **Buttons:** rounded rectangles like the app's (radius 14–16), not home-row's pills, not Bow's split button.

## Sections

1. Hero (frame + wash + streamlines, split layout, Download free trial + Buy $4.99, meta line)
2. Intro: one helper for the whole Mac (eyebrow left, big muted paragraphs)
3. Features: card row from screenshots (presets, sensors, helper), live readout strip (fan animation), and a
   rows list (honest feedback, warnings, hotkeys and Shortcuts, airflowctl)
4. Safety: failsafe gauge + six rules
5. Pricing: trial, $4.99 once, Polar, one license per Mac; what keeps working vs what needs a license
6. Requirements and privacy: facts as ruled rows; this site's own promise
7. Closing banner with the icon and streamlines
8. Footer: © 2026 Sebastián Kučera · Payments handled by Polar

## Must keep

- [x] `public/CNAME` = airflow.sebthe.dev
- [x] `public/appcast.xml` untouched, valid (xmllint)
- [x] `public/updates/.gitkeep`
- [x] Download → `/Airflow.dmg` (no fake file)
- [x] `export const CHECKOUT_URL = "#";` exact line in `src/lib/config.ts` (later replaced by the Polar link, as asked)
- [x] Deploy workflow publishes `dist/` built from `public/` verbatim

## Steps

- [x] Optimise screenshots to WebP (1x/2x) and the icon; regenerate favicon, touch icon, OG image
- [x] Fonts: Mona Sans + JetBrains Mono via fontsource (self-hosted); drop Geist
- [x] Tokens, layout primitives, buttons, nav (in-hero + sticky glass), reveal
- [x] Streamlines component (SVG, CSS-animated, paused off screen and under reduced motion)
- [x] Sections 1–8
- [x] QA at 1440, 768, 375: every section screenshotted, no horizontal scroll, both hero buttons visible,
      images load, no console errors, no third-party requests
- [x] `npm run build`; dist has CNAME, appcast.xml, updates/; xmllint
- [x] Re-author the two placeholder commits; commit

## Review

- **Checked with** a headless Chromium (Playwright) against `npm run build` + `vite preview`, at 1440 × 900,
  768 × 1024 and 375 × 812, every section scrolled into view and captured. The app's browser pane was hidden, which
  paused its animations, so it could not be used for the captures.
- **Measured at all three widths:** no horizontal scroll; both hero buttons inside the first viewport (at 375 the
  Buy button ends at y = 644 of 812); 9 of 9 images load; no console errors; no request to another origin; no text
  wider than its box (only the visually hidden skip link, by design). The phone menu opens, closes on a link and
  lands the section under the sticky nav.
- **Dark scheme:** pixel-identical to light in five static sections compared (light only, like Bow and Home Row).
  Reduced motion: everything visible from the start, streaks still.
- **Built output:** `dist/` holds `CNAME`, `appcast.xml` (byte-identical to `public/`, xmllint clean) and
  `updates/.gitkeep`. The only absolute URLs are the site's own canonical/OG links and XML namespaces.
- **At 2x density** every image's `currentSrc` is its `@2x` file and loads. A fresh clone builds with `npm ci` (the
  lockfile carries the Linux builds of rolldown, lightningcss, Tailwind's oxide and sharp).
- **Bugs found and fixed on the way:** the dev server served stale Tailwind CSS after `index.css` was deleted and
  recreated (restart fixed it); the failsafe gauge labels collided at every width; the closing banner's meta line
  overflowed on phones; the streamlines crossed the headline; the overlapping hero popovers hid each other's
  readouts; screenshot text under 9 px (phone hero, fan strip, helper shot).
- **Not checked:** Safari (Chromium only).
- **Polar:** `CHECKOUT_URL` now holds the real checkout link; the pricing and requirements copy says a license works
  on up to 3 Macs (freed in Polar's customer portal) and how tax is handled (EU incl. VAT, US sales tax at checkout).
- **Published (2026-11-30):** public repo github.com/Rektoooooo/airflow.sebthe.dev, Pages from GitHub Actions with
  the custom domain airflow.sebthe.dev; the first deploy passed and Pages serves the page and the feed for that name.
- **Waiting on the user:** the DNS record (Namecheap: CNAME `airflow` → `rektoooooo.github.io`); then enforce HTTPS
  in the Pages settings once GitHub has issued the certificate.
