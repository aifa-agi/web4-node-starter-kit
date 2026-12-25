// The addresses of an element's Cloudflare copy that ask home first (node step 968-G1a-1). ✗ 2026-12-15, «Рома 2»: an artifact opened
// between two deploys was missing from sitemap.xml on the internet — Cloudflare served the copy's frozen one. `npm run test:static-copy-routes`.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
const { MACHINE_MAPS, HEADERS, workerFirst } = createRequire(import.meta.url)('../lib/web4-items/static-copy-routes.cjs')

const routes = workerFirst(['en', 'ru', 'en'])
for (const p of ['/', '/en', '/en/*', '/ru', '/ru/*', '/sitemap.xml', '/robots.txt', '/llms.txt', '/llms-full.txt']) assert.ok(routes.includes(p), `${p} asks home first`)
assert.equal(routes.filter((p) => p === '/en').length, 1, 'a language named twice gives its patterns once')
// negative: the files of a build and its pictures stay with the copy — free, outside the Worker's daily limit
for (const p of ['/_next/static/*', '/*', '/favicon.ico', '/images/*', '*']) assert.ok(!routes.includes(p), `${p} stays with the copy`)
assert.ok(MACHINE_MAPS.every((p) => /^\/[a-z-]+\.(xml|txt|webmanifest)$/.test(p)), 'only the site\'s machine maps, by exact path')
// the copy's script takes its list from here — one place
const script = readFileSync(new URL('./static-copy.mjs', import.meta.url), 'utf8')
assert.match(script, /run_worker_first: copyRoutes\.workerFirst\(workerLangs\)/)
assert.ok(!/run_worker_first: \[/.test(script), 'no second list in the script')
// 1013-1: the files of a build are kept for a year, as the element's own server says; nothing else is named, or a changed picture would never come
assert.match(HEADERS, /^\/_next\/static\/\*\n {2}Cache-Control: public, max-age=31536000, immutable\n$/)
assert.equal(HEADERS.split('\n').filter((l) => l.startsWith('/')).length, 1, 'one path only')
assert.match(script, /_headers: copyRoutes\.HEADERS/)
console.log('===STATIC_COPY_ROUTES_OK=== the machine maps ask home first, the build\'s files stay with the copy')
