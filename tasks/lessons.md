# Lessons

## Dev server and QA (2026-11-29)

- Deleting and recreating `src/index.css` while `vite` runs left the page on the old Tailwind build (draft classes
  present, new ones missing: zero-height boxes, black hairlines). When classes that exist in the source do nothing,
  restart the dev server before debugging the CSS.
- The desktop app's browser pane pauses animations while hidden, so reveals and fade-ups never finish there. Use a
  headless browser for captures, and scroll each section into view and wait before taking it.
- A viewport-overflow check misses text clipped inside its own box (a `whitespace-nowrap` line in an
  `overflow-hidden` banner). Also compare `scrollWidth` with `clientWidth` on text elements.
- Labels for two nearby markers on a scale must open away from each other, and need a short form on phones.
