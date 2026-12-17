// THE BUILDER'S COPY OF AN ELEMENT BY HAND (node step 983-2): `npm run builder -- copy|status|drop <element id> [--build <id>] [--port <n>]`.
//   copy    the copy `<element>/.builder` made or caught up with the main folder (a build takes it by itself — this is for a look and a bench)
//   status  what stands in it: its build, how far it is from the main folder, unfinished branches
//   drop    the copy goes (about 1 GB on a disk without clones and hard links); unfinished work stays in git, on its branch
// 🔒 While a build of that element runs, `copy` and `drop` refuse: they would switch the branch under its feet.
import { existsSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import paths from '../lib/web4-items/paths.cjs'

const { act } = createRequire(import.meta.url)('../lib/agent-kit/builder.cjs')
const ROOT = join(paths.ITEMS_DIR, '..')
const [verb, id, ...rest] = process.argv.slice(2)
const flag = (name) => { const i = rest.indexOf(`--${name}`); return i >= 0 ? rest[i + 1] : undefined }
const json = (f) => { try { return JSON.parse(readFileSync(f, 'utf8')) } catch { return null } }
const fail = (why) => { console.log(`===BUILDER_FAIL=== ${why}`); process.exit(1) }

const entry = (json(paths.REGISTRY_FILE)?.services ?? []).find((s) => s.id === id)
if (!/^(copy|status|drop)$/.test(verb ?? '') || !entry) fail('npm run builder -- copy|status|drop <element id> [--build <id>] [--port <n>]')
const dir = paths.entryDir(entry)
if (!existsSync(join(dir, '.git'))) fail(`${id} has no folder with git here`)
const running = json(join(ROOT, 'data', 'services', id, 'matters.json'))?.build?.running
if (verb !== 'status' && running) fail(`a build of ${id} is running («${running.title || running.chat}») — it holds the copy`)

const port = Number(flag('port'))
const r = await act(ROOT, dir, verb === 'copy' ? 'take' : verb, verb === 'copy' ? { build: flag('build') ?? 'by-hand', port: Number.isInteger(port) ? port : null } : {})
if (!r.ok) fail(`${r.reason}${r.detail ? ` — ${r.detail}` : ''}`)
const { ok, ...said } = r
console.log(`===BUILDER_${verb.toUpperCase()}=== ${id}\n${JSON.stringify(said, null, 2)}`)
