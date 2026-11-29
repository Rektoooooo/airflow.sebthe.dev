# airflow.sebthe.dev

The public site for Airflow, the fan-control menu bar app for Apple Silicon Macs. Vite + React + TypeScript +
Tailwind 4, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`. The custom domain
comes from `public/CNAME`. It is a sibling of the Bow site and shares its structure and look.

## Where things are

- `src/sections/`: the single page (hero, features, safety, pricing, requirements and privacy, footer).
- `src/lib/config.ts`: `CHECKOUT_URL` (the Polar checkout link, still a placeholder) and the DMG path.
- `src/assets/`: the screenshots, derived from Airflow's `screenshots/` by `scripts/make-assets.mjs`.
- `public/`: copied verbatim into `dist/` by the build.

## Written by Airflow's release script

`public/appcast.xml` (the Sparkle feed, served at `https://airflow.sebthe.dev/appcast.xml`), `public/updates/`
(the update zips) and `public/Airflow.dmg` are written by `Scripts/release.sh` in the Airflow repo. Do not
edit them by hand. `public/Airflow.dmg` does not exist until the first release, so "Download free trial" 404s
until then.

## Run it

```sh
npm install
npm run dev       # http://localhost:5173
npm run build     # type-checks, then writes dist/
npm run preview   # serves dist/ locally
```

The site sets no cookies and loads no third-party scripts, fonts or images.
