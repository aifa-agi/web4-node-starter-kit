'use strict'
// WHICH ADDRESSES OF AN ELEMENT'S CLOUDFLARE COPY ASK HOME FIRST (node steps 455-1, 458-10, 968-G1a-1). Cloudflare calls the copy's Worker
// only for these path patterns (`run_worker_first`); every other file of the copy is served straight from it, as it was at the last deploy
// — free and without the Worker's daily limit. Pages always asked home first (458-10, the owner: «Сначала дом, копия — запасная»).
// ✗ 2026-12-15, «Рома 2»: an artifact opened to everybody between two deploys never reached sitemap.xml and the root llms.txt — Cloudflare
// served them from the copy (`cf-cache-status: HIT`); robots.txt likewise kept the old answer after a change of the site's search settings
// in CONFIG until the next deploy. They change without a build, so they ask home too; the copy answers only when home is silent.
const MACHINE_MAPS = ['/sitemap.xml', '/robots.txt', '/llms.txt', '/llms-full.txt', '/manifest.webmanifest']

/** The `run_worker_first` patterns of an element's copy: the root, every language's pages, the machine maps. */
function workerFirst(langs) {
  return ['/', ...[...new Set(langs)].flatMap((l) => [`/${l}`, `/${l}/*`]), ...MACHINE_MAPS]
}

// HOW LONG A PHONE KEEPS A FILE OF THE BUILD (core step 1013-1; Roma, 2026-12-25, Telegram 4633). Cloudflare gives every file of a copy
// `public, max-age=0, must-revalidate` (developers.cloudflare.com/workers/static-assets/headers/), so a phone asked anew about each of some
// 25 files at every opening of a Mini App. The element's own server says a year: the name of a file in `/_next/static/` changes with its
// content. The rule goes to Cloudflare as the text of a `_headers` file (`assets.config._headers`). 🔒 Only that folder: a picture of
// `public/`, a page and a machine map keep their names while they change.
const HEADERS = '/_next/static/*\n  Cache-Control: public, max-age=31536000, immutable\n'

module.exports = { MACHINE_MAPS, HEADERS, workerFirst }
