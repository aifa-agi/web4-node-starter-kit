# 969 — a deploy never leaves a person on a naked page (version skew of a stale document)

## Why — Roma 1252, 2026-12-15 01:42 UTC, verbatim

A screenshot of «LOCAL-Рома 2» (the Mini App of dqtfc): the matter «Ремонт выдвижного ящика комода» at `/en/tg/…`, no styles (Times,
blue underlined links, the site's own header and footer showing), no islands (no talk, no strip) — «А у меня такой ужас».

## What was measured (01:44–01:53 UTC)

- localhost:24692 and dqtfc.throughsongs.com serve every one of the page's 25 files (200); the Worker `fractera-copy-dqtfc` (uploaded
  01:37:10) and the new server (01:37:13) agree. A name no build has → 404 `BYPASS`, `no-store`.
- The page's HTML goes out `Cache-Control: s-maxage=30, stale-while-revalidate=31535970` (`x-nextjs-cache: STALE`): Next's header for a
  CDN reaches the browser, which may show its own copy for a year without asking (a private cache ignores `s-maxage`; with no
  `max-age` the copy is stale at once and the SWR window lets it be shown while revalidated in the background).
- His page was the OLD English address of 23:38 (his three screenshots of 1209); the deploy at 01:35 built into the other dist folder
  (`next build` empties it, cleanDistDir), `resolveStart` copied only the new build's static into the standalone server, the Worker
  uploaded only the new build's — so the copy his phone showed pointed at CSS and JS nobody served any more.
- Next writes a page's Cache-Control only when none is set (next/dist/server/send-payload.js:60), and a `headers()` rule of
  next.config is set before it (resolve-routes.js:527) — so a config rule stands.

## Substeps

- **969-1 (core, 34e49ad2)** — the retired build's own static stays served one generation: `scripts/services-install.mjs`
  resolveStart copies `<retired dist>/static` first and the new build's over it into the standalone static; `scripts/static-copy.mjs`
  uploads what the running server serves (its standalone static). No accumulation: the retired folder holds only its own build.
  Done when: after a deploy the previous build's files answer 200 locally and through the domain.
- **969-2 (template, workshop 474d246, release v0.3.295)** — every HTML document `private, no-cache` (next.config `headers()`,
  `has: accept ~ text/html`); the build's files keep `immutable`. Done when: a document answers `private, no-cache`, a CSS file
  `immutable`, a request without text/html keeps Next's own header.

## Tests — two planes, negative controls

- [ ] T-969a (wire, isolates 969-1): before the deploy the build id `51rWYDqqyrrUtIyXkuXSE` (v0.3.294) marks
  `/_next/static/51rWYDqqyrrUtIyXkuXSE/_buildManifest.js` 200; after the v0.3.295 deploy (a new build id) the same file answers 200
  locally and through the domain — a file no other build has · negative: a made-up build id → 404.
- [ ] T-969b (wire, isolates 969-2): the matter page with `Accept: text/html` → `private, no-cache`; a CSS file →
  `public, max-age=31536000, immutable` (unchanged) · negative: the same page with `Accept: */*` → Next's own header.
- [ ] T-969c (eye): the saved v0.3.294 page (`logs/969-skew/b294-matter-en.html`, what a phone holds) opened on the live domain after
  the deploy by Chromium at 390 px — styled (the theme's font, not Times), no static 404 · negative: the same page with its two
  stylesheets renamed to names no build has → Times, two 404s (the test sees the failure).

Not in it: WebKit itself (not installed — a download); the browser's SWR behaviour on iOS is the reading of RFC 9111 and the
screenshot, not measured on an iPhone.

## Mistakes

- The B4 release (01:31) was proven on localhost shots; the phone's own path — an old cached document — was never in its checklist.
