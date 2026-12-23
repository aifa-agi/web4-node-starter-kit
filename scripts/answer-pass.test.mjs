// Node step 1001-4 — the core's answer goes into the conversation that asked. ✗ fractera.ai, 2026-12-22, 21:53:32: a design pass of root asked
// the core, the answer named no pass and waited behind the very session that had asked. The REAL bridge of the elements' kit drives a stand-in
// session of a design pass in a temporary root: first the old road (the control — the answer is queued and the quiet asker is closed), then
// the new one. Run: node scripts/answer-pass.test.mjs (about 15 s, no model, no real claude).
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..')
const tmp = mkdtempSync(join(tmpdir(), 'answer-pass-'))
const root = join(tmp, 'root')
const home = join(tmp, 'home')
const item = join(root, 'WEB4-ITEMS', 'user', 'tst')
for (const d of [home, join(root, 'data', 'services', 'tst'), join(root, 'WEB4-ITEMS-REGISTRY'), join(item, '.claude', 'skills', 'build-skills', '.claude-plugin')]) mkdirSync(d, { recursive: true })
writeFileSync(join(root, 'WEB4-ITEMS-REGISTRY', 'web4-items.json'), JSON.stringify({ services: [{ id: 'tst', kind: 'user' }] }))
writeFileSync(join(item, '.claude', 'skills', 'build-skills', '.claude-plugin', 'plugin.json'), '{}')
symlinkSync(join(REPO, 'lib'), join(root, 'lib'), 'junction')
process.env.HOME = home
process.env.USERPROFILE = home
process.chdir(root)
const req = createRequire(import.meta.url)
const KIT = join(REPO, 'app', '[lang]', '(architectLayer)', 'architect', '[item]', '_agent-kit', 'server')
const bridge = req(join(KIT, 'bridge.cjs'))
const session = req(join(KIT, 'session.cjs'))
const { route } = req(join(REPO, 'lib', 'agent-kit', 'answer-pass.cjs'))

let passed = 0
const t = async (name, fn) => { try { await fn(); passed++; console.log(`  ✓ ${name}`) } catch (e) { process.exitCode = 1; console.log(`  ✗ ${name}\n    ${e.message}`) } }
const until = async (fn, ms) => { const end = Date.now() + ms; while (Date.now() < end) { if (fn()) return true; await new Promise((r) => setTimeout(r, 100)) } return false }
/** A quiet session of a pass: its turn ended, it waits; what the node pastes is kept. */
function quiet(pass) {
  const s = session.register({ service: 'tst', pid: 0, cwd: item, proc: { write: (d) => { s.typed += String(d) }, kill() {} } })
  s.typed = ''
  s.pass = pass
  session.remember(s, '\x1b[2J\x1b[H> ')
  return s
}
const ANSWER = { text: 'Build process: Answer from the core to «where is the port?»: in logs/runtime.json', from: 'main agent', about: 'where is the port?' }
const QUESTION = { from: 'tst', text: 'Build process: ⟦node · ask-core · tst · 21:53⟧ Element tst asks about the node\'s architecture: «where is the port?». Answer from the core\'s instruction (skill answer-element) in at most 10 lines with: npm run task -- tst "Answer from the core to «where is the port?»: …"' }

await t('the control, the old road: an answer with no pass waits behind the design session that asked, and the quiet asker is closed', async () => {
  const s = quiet('design')
  assert.deepEqual(await bridge.wake('tst', ANSWER), { ok: true, queued: 'main', running: 'design' })
  assert.equal(await until(() => session.current('tst') !== s, 9000), true, 'the asker is closed by the answer to it')
  assert.doesNotMatch(s.typed, /logs\/runtime\.json/, 'and never saw it')
})
await t('the new road: the same answer is pasted into the design session, which stays', async () => {
  const s = quiet('design')
  assert.deepEqual(await bridge.wake('tst', { ...ANSWER, text: route('tst', ANSWER) }), { ok: true, already: true })
  assert.equal(await until(() => /Build process, design: Answer from the core to «where is the port\?»: in logs\/runtime\.json/.test(s.typed), 9000), true)
  assert.equal(await until(() => session.current('tst') !== s, 6000), false, 'nothing closes it')
  session.stop('tst', 'test-end')
})
await t('the asker closed meanwhile: the answer begins the pass that asked; the question itself reaches the main agent as it was', () => {
  quiet('design')
  assert.equal(route('build', QUESTION), QUESTION.text)
  session.stop('tst', 'test-end')
  assert.match(route('tst', ANSWER), /^Build process, design: Answer from the core/)
})
await t('negatives: a question of the main pass, a task, a pass already named, another live session, words for the person, no text', () => {
  quiet('main')
  route('build', QUESTION)
  assert.equal(route('tst', ANSWER), ANSWER.text, 'main asked, main hears')
  session.stop('tst', 'test-end')
  assert.equal(route('tst', ANSWER), ANSWER.text)
  quiet('texts')
  assert.match(route('tst', { text: 'Answer from the core to «x»: y' }), /^Build process, texts: Answer/, 'an answer closes no living session')
  for (const text of ['Build process: build the page', 'Build process, design: Answer from the core to «x»: y', 'Working process: look at the orders']) assert.equal(route('tst', { text }), text)
  route('build', { from: 'other', text: 'Working process: Element other tells the architect: «done».' })
  assert.equal(route('other', ANSWER), ANSWER.text)
  assert.equal(route('tst', {}), undefined)
  session.stop('tst', 'test-end')
})
await t('the wiring: every wake passes the route', () => {
  assert.match(readFileSync(join(REPO, 'lib', 'agent-kit', 'mount.cjs'), 'utf8'), /kit\.wake\(service, \{ \.\.\.opts, text: require\('\.\/answer-pass\.cjs'\)\.route\(service, opts\) \}\)/)
})
process.chdir(REPO)
rmSync(tmp, { recursive: true, force: true })
console.log(`===ANSWER_PASS_TEST${process.exitCode ? '_FAILED' : '_OK'}=== ${passed} passed`)
process.exit(process.exitCode ?? 0)
