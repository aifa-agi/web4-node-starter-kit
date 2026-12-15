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

module.exports = { MACHINE_MAPS, workerFirst }
