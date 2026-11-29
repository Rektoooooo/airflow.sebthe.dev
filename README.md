# airflow.sebthe.dev

The public site for Airflow, the fan-control menu bar app for Apple Silicon Macs. Vite + React + TypeScript +
Tailwind 4, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`. The custom domain
comes from `public/CNAME`.

It belongs to the same family as the Bow and Home Row sites (a framed hero on a pastel wash, rails with hairline
bands, the same easing and calm copy) but has its own type and motif: Mona Sans set semi-expanded, JetBrains Mono for
status lines and readouts, and streamlines drawn from the icon's three waves. Light only, like its siblings. Design
notes: `tasks/todo.md`.

## Where things are

- `src/sections/`: the single page (hero, why Airflow, features, safety, pricing, requirements and privacy,
  closing banner and footer).
- `src/components/`: nav, buttons, the wash and `Streamlines`, the toast demo, layout and type.
- `src/lib/config.ts`: `CHECKOUT_URL` (the Polar checkout link), the DMG path and the price.
- `src/assets/`: 1x and 2x WebP screenshots and icons, made from Airflow's `screenshots/` by
  `node scripts/make-assets.mjs ../Airflow/screenshots` (it also writes `public/favicon.png` and
  `public/apple-touch-icon.png`).
- `public/og-image.jpg`: the link preview, a 1200 × 630 screenshot of `scripts/og.html`.
- `public/`: copied verbatim into `dist/` by the build.

## The checkout link

`CHECKOUT_URL` in `src/lib/config.ts` is Polar's checkout for Airflow ($4.99 once; a license works on up to 3 Macs).
Airflow's `Scripts/publish.sh` refuses to publish while it is `"#"`, and it only commits `public/` itself, so a change
to the link is committed here by hand.

## Written by Airflow's release script

`public/appcast.xml` (the Sparkle feed, served at `https://airflow.sebthe.dev/appcast.xml`), `public/updates/`
(the update zips) and `public/Airflow.dmg` are written by `Scripts/release.sh` in the Airflow repo. Do not
edit them by hand. `public/Airflow.dmg` does not exist until the first release, so "Download free trial" 404s
until then.

## Run it

```sh
npm install
npm run dev       # http://localhost:5173 (.claude/launch.json uses 5188)
npm run build     # type-checks, then writes dist/
npm run preview   # serves dist/ locally
```

The site sets no cookies and loads no third-party scripts, fonts or images: the fonts are self-hosted through
Fontsource.
