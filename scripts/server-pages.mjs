// THE SNAPSHOT OF AN ELEMENT'S PAGES FOR THE SERVER'S NGINX (node step 982). `node scripts/server-pages.mjs <id> [--port <n>]` — from the
// element itself, or from the installer's warm build on a spare port. Called by the installer (every new build, also of an element that is
// off) and by `element-power.mjs` right before a person's «off». Works only on a node that lives on its own server.
// `===PAGES_OK===` · `===PAGES_CLOSED===` (the site is closed — its copy is removed) · `===PAGES_NOT_A_SERVER===` · `===PAGES_FAILED===`.
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import paths from '../lib/web4-items/paths.cjs'
import { addressOf } from '../lib/web4-items/address-file.mjs'
import { collectPages } from '../lib/web4-items/page-snapshot.mjs'

const pages = createRequire(import.meta.url)('../lib/hosting/server-pages.cjs')
const ROOT = join(paths.ITEMS_DIR, '..')
const readJson = (f) => { try { return JSON.parse(readFileSync(f, 'utf8')) } catch { return null } }
const end = (line, code = 0) => { console.log(line); process.exit(code) }

const id = process.argv[2]
const at = process.argv.indexOf('--port')
const port = at > 0 ? Number(process.argv[at + 1]) : null
const entry = (readJson(paths.REGISTRY_FILE)?.services ?? []).find((s) => s.id === id)
if (!entry || (port !== null && !(Number.isInteger(port) && port > 0 && port < 65536))) end('usage: server-pages.mjs <id> [--port <n>]', 2)
if (!pages.onServer(ROOT)) end('===PAGES_NOT_A_SERVER===')
const dir = paths.entryDir(entry)
// 488-1's law: a closed site has no copy — the loopback passes its lock, and nginx would show the closed pages to everyone
if (readJson(join(dir, 'config', 'site-access.json'))?.site) { pages.remove(ROOT, id); end('===PAGES_CLOSED===') }
const stamp = readJson(join(dir, '.install-stamp.json'))
if (!stamp?.port || !stamp?.dist) end('===PAGES_FAILED=== not installed', 1)
const own = readJson(join(ROOT, 'data', 'services', id, 'domain.json'))
const zone = readJson(join(ROOT, 'logs', 'domain.json'))?.zone
const hosts = [own?.url ? new URL(own.url).host : null, zone ?? null, zone ? `${addressOf(id, ROOT)}.${zone}` : null].filter(Boolean)
try {
  const skipped = []
  const got = await collectPages({ dir, stamp, port: port ?? stamp.port, hosts, say: (m) => skipped.push(m), overHttp: true, images: true, waitMs: 20_000 })
  if (got.files.size === 0) end('===PAGES_FAILED=== the element gave no page', 1)
  const r = pages.publish(ROOT, id, { ...got, version: stamp.version ?? null })
  if (!r.ok) end(`===PAGES_FAILED=== ${r.reason}: ${Math.round(r.bytes / 1e6)} MB would leave less than 1 GB free`, 1)
  for (const s of skipped.slice(0, 10)) console.log(`  ${s}`)
  end(`===PAGES_OK=== ${id}: ${r.pages} pages, ${r.files} files, ${r.images} pictures, ${(r.bytes / 1e6).toFixed(1)} MB`)
} catch (e) {
  end(`===PAGES_FAILED=== ${e instanceof Error ? e.message : e}`, 1)
}
