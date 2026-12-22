// Node step 946-3 — a permission question that ran out is said to the main agent (✗ fractera.ai 2026-12-10 17:35: denied by its timeout
// while the main agent sat in one long command; it learned of it only by reading the journal). A short wait, a fake wake; no network.
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

process.env.PERMISSION_WAIT_MS = '150'
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const perm = createRequire(import.meta.url)(join(ROOT, 'lib', 'agent-kit', 'permission.cjs'))
const root = mkdtempSync(join(tmpdir(), 'perm-'))
const woke = []
const p = perm.create(root, { wakeMain: (text, from) => { woke.push({ text, from }); return true } })
let passed = 0
const t = async (name, fn) => { try { await fn(); passed++; console.log(`  ✓ ${name}`) } catch (e) { process.exitCode = 1; console.log(`  ✗ ${name}\n    ${e.message}`) } }

await t('unanswered: the element gets the deny, the main agent hears it ran out — once', async () => {
  const a = p.ask({ service: 'root', tool: 'Bash', input: { command: 'git -C ../other status' }, cwd: '/x' })
  assert.equal(a.state, 'pending')
  const r = await p.wait(a.token, 1000)
  assert.equal(r.state, 'deny'); assert.equal(r.by, 'timeout')
  assert.equal(woke.length, 2, 'the question, then the timeout line')
  assert.match(woke[1].text, /отказом по времени/); assert.match(woke[1].text, /npm run task -- root/)
  assert.equal(woke[1].from, 'root')
})
await t('answered in time: no timeout line — negative', async () => {
  woke.length = 0
  const a = p.ask({ service: 'shop', tool: 'Bash', input: { command: 'ls ../x' }, cwd: '/x' })
  p.answer(a.token, 'allow', 'inside its task')
  await new Promise((r) => setTimeout(r, 300))
  assert.equal(woke.length, 1)
  assert.doesNotMatch(woke[0].text, /отказом по времени/)
})
// 2026-12-22: the wake line cuts a call after 1500 characters; five right calls of one evening were denied for an end nobody could see
await t('a long call says it is cut, and the full token gives it whole — with the reason of the guard', async () => {
  woke.length = 0
  const command = `cat > lib/x.mjs <<'E'\nimport { a } from '../areas/a.mjs'\n${'// a line of the file\n'.repeat(200)}export const last = 1\nE`
  const a = p.ask({ service: 'plan', tool: 'Bash', input: { command }, cwd: '/x', reason: 'outside the element\'s folder: /areas/a.mjs' })
  assert.ok(!woke[0].text.includes('export const last'), 'the line does not carry the end')
  assert.match(woke[0].text, new RegExp(`npm run permit -- show ${a.token}`))
  const w = p.full(a.token)
  assert.equal(w.ok, true); assert.equal(w.input.command, command); assert.equal(w.service, 'plan'); assert.match(w.reason, /areas/)
  assert.deepEqual(p.full(a.token.slice(0, 6)), { ok: false, reason: 'unknown-token' }, 'NEGATIVE: the start of a token, as the list shows it, opens nothing')
  p.answer(a.token, 'allow', 'seen whole')
  assert.match(p.full(a.token).reason, /already decided/, 'NEGATIVE: a decided call is shown no more')
})
await t('a Write names only its path in the line, so it always says how to see the text; a short command does not — negative', async () => {
  woke.length = 0
  const w = p.ask({ service: 'plan', tool: 'Write', input: { file_path: '/x/lib/y.mjs', content: "import b from '../b.mjs'\n" }, cwd: '/x' })
  assert.match(woke[0].text, /Вызов здесь обрезан/); assert.equal(p.full(w.token).input.content, "import b from '../b.mjs'\n")
  const s = p.ask({ service: 'plan', tool: 'Bash', input: { command: 'ls ../y' }, cwd: '/x' })
  assert.doesNotMatch(woke[1].text, /обрезан/)
  assert.ok(p.list().every((x) => x.token.length === 6 && x.what.length <= 300 && !('input' in x)), 'the list never carries a call whole or a whole token')
  p.answer(w.token, 'allow', 'own file'); p.answer(s.token, 'deny', 'through a door')
})
await t('the door gives a call whole only to the node\'s key', () => {
  const door = readFileSync(join(ROOT, 'app', 'api', 'agents', 'permission', 'route.ts'), 'utf8')
  const at = door.indexOf('get("full") === "1"')
  assert.ok(at > 0 && door.indexOf('if (!isNode(caller))', at) > at && door.indexOf('if (!isNode(caller))', at) < door.indexOf('p.full?.(token)', at))
})
rmSync(root, { recursive: true, force: true })
console.log(`===PERMISSION_TIMEOUT_TEST${process.exitCode ? '_FAILED' : '_OK'}=== ${passed} passed`)
