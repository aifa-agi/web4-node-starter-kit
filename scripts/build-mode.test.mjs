// Core step 1000 — the node's mode of building for some days (Roma, 2026-12-22, Telegram 3792): data with a last day, taken by a builder's run
// and by a building session nobody chose an effort for; the person's own choice above it; it ends by itself. No model, no network, no core.
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const req = createRequire(import.meta.url)
const mode = req(join(ROOT, 'lib', 'agent-kit', 'build-mode.cjs'))
const run = req(join(ROOT, 'lib', 'agent-kit', 'matter-run.cjs'))
let passed = 0
const t = (name, fn) => { try { fn(); passed++; console.log(`  ✓ ${name}`) } catch (e) { process.exitCode = 1; console.log(`  ✗ ${name}\n    ${e.message}`) } }
const tmp = mkdtempSync(join(tmpdir(), 'build-mode-'))
let n = 0
const node = (tz = 'Europe/Madrid') => {
  const root = join(tmp, `n${++n}`), dir = join(root, 'data', 'services', 'build', 'channel', 'telegram')
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'zone.json'), JSON.stringify({ tz }))
  return root
}
const NOW = Date.parse('2026-12-22T19:15:00Z'), SAID = 'только на модели опус на режим усилия Макс до 25 декабря'
const U = '11111111-1111-4111-8111-111111111111'
const order = (extra = {}) => ({ chat: 'k9page', session: U, why: 'order', text: 'build it', title: 'A page', ...extra })

t('the mode holds through the whole of its last day on the PERSON\'S wall and ends by itself', () => {
  const root = node()
  const r = mode.set(root, { effort: 'max', day: '2026-12-25', said: SAID }, NOW)
  assert.equal(r.ok, true)
  assert.equal(r.mode.until, '2026-12-25T23:00:00.000Z', 'midnight in Madrid, not the machine\'s')
  assert.deepEqual([mode.read(root, NOW)?.effort, mode.read(root, Date.parse('2026-12-25T22:59:59Z'))?.effort], ['max', 'max'])
  assert.equal(mode.read(root, Date.parse('2026-12-25T23:00:00Z')), null, 'negative: the day is over — nobody takes it back, nobody forgets it')
  assert.equal(mode.off(root), true); assert.equal(mode.read(root, NOW), null); assert.equal(mode.off(root), false)
})

t('negative: what is no mode is refused in words; no file, a broken one, an unknown effort — no mode', () => {
  const root = node()
  for (const [q, why] of [[{ effort: 'ultra', day: '2026-12-25', said: SAID }, /effort is one of/], [{ effort: 'max', day: '25 декабря', said: SAID }, /YYYY-MM-DD/], [{ effort: 'max', day: '2026-12-25', said: ' ' }, /their|theirs/],
    [{ effort: 'max', day: '2026-12-21', said: SAID }, /over already/], [{ effort: 'max', day: '2027-12-25', said: SAID }, /two months/]]) {
    const r = mode.set(root, q, NOW)
    assert.equal(r.ok, false); assert.match(r.reason, why)
  }
  assert.equal(mode.read(root, NOW), null)
  mkdirSync(join(root, 'data', 'node'), { recursive: true })
  for (const bad of ['{ "effort": "max"', JSON.stringify({ effort: 'max' }), JSON.stringify({ effort: 'ultra', until: '2030-01-01T00:00:00Z' })]) { writeFileSync(mode.file(root), bad); assert.equal(mode.read(root, NOW), null, bad) }
})

t('a build takes the mode; the person\'s own effort stays above it; without a mode — high, as before', () => {
  const effort = (body, held) => run.jobOf(order(body), NOW, 'build', held).job.effort
  assert.equal(effort({}, 'max'), 'max')
  assert.equal(effort({ by: 'router', effort: 'low' }, 'max'), 'max', 'the router never lowers it')
  assert.equal(effort({ by: 'person', effort: 'high' }, 'max'), 'high', 'the person chose high in this matter — high')
  assert.equal(effort({}, null), 'high'); assert.equal(effort({ by: 'person', effort: 'max' }, null), 'max')
  assert.equal(run.jobOf({ ...order(), why: 'words' }, NOW, 'matter', 'max').job.effort, null, 'negative: a matter\'s talk is no build')
})

t('the builder\'s runner reads the mode at the order\'s own minute', () => {
  const root = node(), launched = []
  let at = NOW
  const r = run.createRunner({ root, lane: 'build', now: () => at, log: () => {}, launch: (el, job) => { launched.push(job.effort); return { ok: false, reason: 'the test starts nothing' } }, spawn: () => { throw new Error('never') } })
  r.submit('aaaaa', order())
  mode.set(root, { effort: 'max', day: '2026-12-25', said: SAID }, NOW)
  r.submit('bbbbb', order())
  at = Date.parse('2026-12-26T09:00:00Z')
  r.submit('ccccc', order())
  assert.deepEqual(launched, ['high', 'max', 'high'])
})

t('who is behind the mode: a live building session on less, never a talk whose code a builder writes', () => {
  const root = node()
  mode.set(root, { effort: 'max', day: '2026-12-25', said: SAID }, NOW)
  const held = mode.read(root, NOW)
  const session = (id, s) => { mkdirSync(join(root, 'data', 'services', id), { recursive: true }); writeFileSync(join(root, 'data', 'services', id, 'session-mode.json'), JSON.stringify(s)) }
  session('geo', { running: true, model: 'opus', effort: 'high' }); session('good', { running: true, model: 'opus', effort: 'max' })
  session('talk', { running: true, model: 'sonnet', effort: 'medium' }); session('off', { running: false, model: 'opus', effort: 'medium' })
  assert.deepEqual(mode.behind(root, 'geo', { mode: held }), { model: 'opus', effort: 'high' })
  assert.deepEqual(mode.behind(root, 'talk', { mode: held }), { model: 'sonnet', effort: 'medium' })
  assert.equal(mode.behind(root, 'talk', { mode: held, hasBuilder: true }), null)
  assert.deepEqual(['good', 'off', 'nobody'].map((id) => mode.behind(root, id, { mode: held })), [null, null, null])
  assert.equal(mode.behind(root, 'geo', { mode: null }), null, 'negative: no mode — nobody is behind')
})

t('a new session of the bridge: the mode only on Opus, only when nobody chose, never in the working process (its own rule, run as it stands)', () => {
  const src = readFileSync(join(ROOT, 'app', '[lang]', '(architectLayer)', 'architect', 'kits', '_agent-kit', 'core', 'server', 'bridge.cjs'), 'utf8')
  const line = src.split('\n').find((l) => l.includes('build-mode.cjs'))
  assert.ok(line && src.indexOf(line) > src.indexOf("const model = ultra ? 'opus'") && src.indexOf(line) < src.indexOf('const effortArg = levels === null'), 'between the model it depends on and the flag it decides')
  assert.match(src, /asked: ultra \|\| EFFORTS\.includes\(chosenEffort\)/, 'spawnAgent says whether somebody chose')
  const root = node()
  mode.set(root, { effort: 'max', day: '2099-01-01', said: SAID }, Date.parse('2098-12-20T00:00:00Z'))
  // the rule itself, executed: `process.cwd()` is a node with a mode, the library is the core's own
  const decide = new Function('asked', 'model', 'mode', 'effort', 'require', 'path', 'process', `${line}\nreturn effort`)
  const got = (asked, model, m, effort) => decide(asked, model, m, effort, () => mode, { join: () => '' }, { cwd: () => root })
  assert.deepEqual([got(false, 'opus', 'build', 'medium'), got(true, 'opus', 'build', 'high'), got(false, 'sonnet', 'build', 'medium'), got(false, 'opus', 'work', 'medium')], ['max', 'high', 'medium', 'medium'])
})

rmSync(tmp, { recursive: true, force: true })
console.log(process.exitCode ? '===BUILD_MODE_FAIL===' : `===BUILD_MODE_OK=== ${passed} checks`)
