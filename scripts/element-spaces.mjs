// npm run spaces -- held <id> | orphans | forget <id> [<id> …] [--keep memory,graph]
//
// AN ELEMENT'S PLACE IN THE NODE'S STORES, by the stores' own doors (node step 978; Roma, 2026-12-15: «Почини удаление, чтобы чистило
// хранилища»). No model. `held` — what each store keeps of one id; `orphans` — every id this node's registry once listed (its git history)
// or a store still names, that the registry lists no more, with what each store keeps of it; `forget` — those stores forget it.
// 🔒 `forget` is a permanent deletion of someone's data: the main agent runs it only after the architect's yes to the named list, and the
// library refuses an id the registry still lists (a living element).
import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const spaces = require('../lib/web4-items/element-spaces.cjs')
const ROOT = process.cwd()
const [cmd, ...ids] = process.argv.slice(2)
const USAGE = 'usage: npm run spaces -- held <id> | orphans | forget <id> [<id> …]'

const ls = (dir) => { try { return readdirSync(dir) } catch { return [] } }

/** Ids a store's folder in the node's space still names — the graph's spaces and the deep memory's files — beside the registry's history. */
function namedIds() {
  const out = new Set()
  for (const s of ls(join(ROOT, 'data', 'services', 'graph', 'spaces'))) { const m = s.match(/^(?:el|memory)-([a-z][a-z0-9]{4,23})(?:\.|$)/); if (m) out.add(m[1]) }
  for (const f of ls(join(ROOT, 'data', 'services', 'memory'))) { const m = f.match(/--([a-z][a-z0-9]{4,23})\./); if (m) out.add(m[1]) }
  // a dead element's own folder of the node (before 978-1 its copy removal made it again) and the removal copies the deletion keeps
  for (const d of ls(join(ROOT, 'data', 'services'))) if (/^[a-z][a-z0-9]{4,23}$/.test(d) && d !== 'build') out.add(d)
  for (const f of ls(join(ROOT, 'logs'))) { const m = f.match(/^static-copy-removal-([a-z][a-z0-9]{4,23})\.json$/); if (m) out.add(m[1]) }
  return out
}

const show = (id, results) => console.log(`${id}: ${spaces.line(results) || 'nothing'}`)

if (cmd === 'held' && ids.length === 1) {
  show(ids[0], await spaces.heldBy(ROOT, ids[0]))
  console.log('===SPACES_HELD===')
} else if (cmd === 'orphans' && !ids.length) {
  const candidates = new Set([...spaces.deadIds(ROOT), ...[...namedIds()].filter((id) => !spaces.living(ROOT, id))])
  let found = 0
  for (const id of [...candidates].sort()) {
    const r = await spaces.heldBy(ROOT, id)
    const holds = r.some((x) => x.ok && (x.count || x.bytes))
    const unknown = r.filter((x) => !x.ok)
    if (!holds && unknown.length === 0) continue
    found += 1
    show(id, r)
  }
  console.log(`===SPACES_ORPHANS=== ${found} of ${candidates.size} dead id(s) still hold something or could not be asked`)
} else if (cmd === 'forget' && ids.length) {
  // --keep <store,…>: the stores the person chose to keep are named, never asked
  const at = ids.indexOf('--keep')
  const keep = at >= 0 ? String(ids.splice(at, 2)[1] ?? '').split(',').map((x) => x.trim()).filter(Boolean) : []
  let bad = 0
  for (const id of ids) {
    const r = await spaces.forget(ROOT, id, { skip: keep })
    if (r.some((x) => !x.ok && x.why !== 'kept')) bad += 1
    show(id, r)
  }
  console.log(bad ? `===SPACES_PARTIAL=== ${bad} id(s) left something named above` : '===SPACES_FORGOTTEN===')
  process.exit(bad ? 1 : 0)
} else {
  console.error(USAGE)
  process.exit(2)
}
