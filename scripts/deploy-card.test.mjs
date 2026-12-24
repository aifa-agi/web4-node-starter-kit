// Core step 1008-1: «Развернуть» inside Telegram — what a deploy card shows is what goes live, one press is one deployment, the card closes by
// effect. A bench of its own: a node in a temporary folder with a real git repository of one element; no build, no network, no Telegram.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const req = createRequire(import.meta.url)
const tmp = realpathSync(mkdtempSync(join(tmpdir(), 'deploy-card-')))
process.chdir(tmp) // the deployment's lock lives in the working folder of the node
const card = req(join(ROOT, 'lib', 'deploy', 'deploy-card.cjs'))
const asks = req(join(ROOT, 'lib', 'node', 'person-asks.cjs'))
let passed = 0
const t = async (name, fn) => { try { await fn(); passed++; console.log(`  ✓ ${name}`) } catch (e) { process.exitCode = 1; console.log(`  ✗ ${name}\n    ${e.stack}`) } }
const put = (p, text) => { mkdirSync(dirname(join(tmp, p)), { recursive: true }); writeFileSync(join(tmp, p), text) }
const el = join(tmp, 'WEB4-ITEMS', 'user', 'aaa11')
const git = (...a) => execFileSync('git', ['-C', el, '-c', 'user.name=t', '-c', 'user.email=t@t.test', '-c', 'commit.gpgsign=false', ...a], { encoding: 'utf8' }).trim()
const commit = (file, text, subject) => { writeFileSync(join(el, file), text); git('add', '-A'); git('commit', '-qm', subject); return git('rev-parse', 'HEAD') }
const stamp = (sha) => put('WEB4-ITEMS/user/aaa11/.install-stamp.json', JSON.stringify({ version: `v0.3.1+${sha.slice(0, 7)}`, builtAt: new Date().toISOString() }))
const lock = (s) => put('logs/deploy-state.json', JSON.stringify(s))
const idle = () => rmSync(join(tmp, 'logs', 'deploy-state.json'), { force: true })
const newCard = (lines = []) => { const f = card.facts(tmp, 'aaa11', { lines }); return asks.add(tmp, { text: 'Выложить?', check: 'deploy:aaa11', deploy: f }) }
const fresh = () => { for (const a of asks.open(tmp)) asks.drop(tmp, a.id) }

put('WEB4-ITEMS-REGISTRY/web4-items.json', JSON.stringify({ services: [{ id: 'aaa11', kind: 'user', port: 1, version: 'v0.3.1' }, { id: 'bbb22', kind: 'user', port: 2 }] }))
put('data/services/aaa11/name.json', JSON.stringify({ name: 'Личный Штаб' }))
mkdirSync(el, { recursive: true })
execFileSync('git', ['init', '-q', el])
writeFileSync(join(el, '.gitignore'), '.install-stamp.json\n')
const first = commit('a.txt', '1', 'The first version')
stamp(first)

await t('nothing new — no card (negative), an unknown element — no card (negative)', () => {
  assert.match(card.refusal(card.facts(tmp, 'aaa11'), 'aaa11'), /nothing to deploy/)
  assert.match(card.refusal(card.facts(tmp, 'zzz99'), 'zzz99'), /no element/)
})
const second = commit('a.txt', '2', 'The map of the day')
await t('the facts: the commits after the running one; the asker\'s lines stand first, at most five', () => {
  const f = card.facts(tmp, 'aaa11')
  assert.deepEqual([f.name, f.count, f.lines, f.running, f.commit], ['Личный Штаб', 1, ['The map of the day'], first, second])
  assert.equal(card.refusal(f, 'aaa11'), null)
  assert.deepEqual(card.facts(tmp, 'aaa11', { lines: ['а', 'б', 'в', 'г', 'д', 'е'] }).lines, ['а', 'б', 'в', 'г', 'д'])
})
await t('a card without its facts, or an element\'s card for a neighbour, is refused (negatives)', () => {
  assert.throws(() => asks.add(tmp, { text: 'x', check: 'deploy:aaa11' }), /carries the facts/)
  assert.throws(() => asks.add(tmp, { text: 'x', check: 'deploy:aaa11', by: 'bbb22', deploy: card.facts(tmp, 'aaa11') }), /only itself/)
})
await t('two quick presses — one deployment', () => {
  const a = newCard(); const started = []
  const go = () => card.press(tmp, a.id, { print: a.deploy.print, by: 'telegram:1', start: (...x) => started.push(x) })
  assert.deepEqual(go(), { ok: true }); assert.deepEqual(go(), { ok: true, already: true })
  assert.equal(started.length, 1); assert.equal(started[0][1], 'aaa11')
  fresh()
})
await t('a commit after the card, or an unsaved edit: the press starts nothing and gives the new list', () => {
  const a = newCard(); const started = []; const start = () => started.push(1)
  const third = commit('b.txt', '3', 'One more thing')
  const r = card.press(tmp, a.id, { print: a.deploy.print, start })
  assert.deepEqual([r.ok, r.reason, r.sheet.commit, r.sheet.count, started.length], [false, 'changed', third, 2, 0])
  writeFileSync(join(el, 'b.txt'), 'unsaved')
  const r2 = card.press(tmp, a.id, { print: r.sheet.print, start })
  assert.deepEqual([r2.reason, r2.sheet.dirty, started.length], ['changed', 1, 0])
  git('checkout', '--', 'b.txt')
  const now = card.facts(tmp, 'aaa11')
  assert.equal(card.press(tmp, a.id, { print: now.print, start }).ok, true); assert.equal(started.length, 1)
  fresh()
})
await t('the agent writes its records and the person adds an item while the card waits: the code is the same — the press goes, nothing is shown as unfinished', () => {
  const docs = (text) => put('WEB4-ITEMS/user/aaa11/development-docs/current-step.md', text); const items = 'app/[lang]/(protectedLayer)/tg/_projects/life/family/items.json'
  const a = newCard(); const started = []; docs('step 4'); put(`WEB4-ITEMS/user/aaa11/${items}`, '[]')
  assert.equal(card.facts(tmp, 'aaa11').dirty, 0); git('add', '-A'); git('commit', '-qm', 'node: what stood unsaved'); docs('step 5')
  const f = card.facts(tmp, 'aaa11'); assert.equal(f.print, a.deploy.print); assert.ok(!f.subjects.includes('node: what stood unsaved') && f.commit !== a.deploy.commit)
  assert.equal(card.press(tmp, a.id, { print: a.deploy.print, start: () => started.push(1) }).ok, true); assert.equal(started.length, 1); git('add', '-A'); git('commit', '-qm', 'docs'); fresh()
  stamp(git('rev-parse', 'HEAD~2')); assert.equal(card.facts(tmp, 'aaa11').nothing, true, 'only records since the running commit — nothing to deploy'); stamp(first)
})
await t('another deployment goes: the press waits and names it; its end starts the waiting one, once', () => {
  const a = newCard(); const started = []; const start = (r, id, c) => started.push(c)
  lock({ running: true, pid: process.pid, startedAt: new Date().toISOString(), queue: ['bbb22'], current: 'bbb22', results: [] })
  assert.equal(card.press(tmp, a.id, { print: a.deploy.print, start }).queued, true)
  const s = card.status(tmp, a.id, { start }); assert.equal(s.state, 'queued'); assert.ok(s.behind)
  assert.equal(card.startNext(tmp, { start }), null)
  idle()
  assert.equal(card.startNext(tmp, { start }), a.id); assert.equal(card.startNext(tmp, { start }), null)
  assert.deepEqual(started, [a.id]); fresh()
})
await t('the course: building → switching → checking, read from the log of THIS deployment', () => {
  const a = newCard(); const at = new Date().toISOString()
  card.press(tmp, a.id, { print: a.deploy.print, start: () => {} })
  lock({ running: true, pid: process.pid, startedAt: at, queue: ['aaa11'], current: 'aaa11', results: [] })
  const log = (...l) => put('logs/deploy-aaa11.log', `▶ ${new Date().toISOString()} — развёртывание aaa11 начато\n${l.join('\n')}\n`)
  const state = () => card.status(tmp, a.id).state
  log(' Creating an optimized production build'); assert.equal(state(), 'building')
  log('  собран в .next-b без остановки службы'); assert.equal(state(), 'switching')
  log('  собран в .next-b без остановки службы', '■ готово'); assert.equal(state(), 'checking')
  idle(); fresh()
})
await t('its process vanished and nobody wrote the end — failed, never an endless spinner', () => {
  const a = newCard(); card.press(tmp, a.id, { print: a.deploy.print, start: () => {} })
  assert.equal(card.status(tmp, a.id).state, 'building')
  const s = card.status(tmp, a.id, { now: Date.now() + 60_000 }); assert.deepEqual([s.state, s.cause.kind], ['failed', 'cut']); fresh()
})
const answers = (code) => ({ fetchImpl: async () => ({ status: code }), tries: 1, pause: 0 })
await t('a failed build: the card stays with its cause, the asker is told; a repeat press starts again', async () => {
  const a = newCard(); const started = []; const start = () => started.push(1)
  card.press(tmp, a.id, { print: a.deploy.print, start })
  const told = await card.settle(tmp, 'aaa11', { ok: false, seconds: 9, cause: { kind: 'types', detail: 'x' }, previousUp: true }, answers(200))
  assert.deepEqual([told.length, told[0].ok, card.status(tmp, a.id).state], [1, false, 'failed'])
  assert.equal(card.press(tmp, a.id, { print: a.deploy.print, start }).ok, true); assert.equal(started.length, 2); fresh()
})
await t('«ok» without the effect closes nothing: another commit serves, or the site is silent (negatives)', async () => {
  const a = newCard(); card.press(tmp, a.id, { print: a.deploy.print, start: () => {} })
  await card.settle(tmp, 'aaa11', { ok: true, seconds: 9 }, answers(200))
  assert.deepEqual([card.status(tmp, a.id).state, card.status(tmp, a.id).cause.kind], ['failed', 'other-commit'])
  stamp(git('rev-parse', 'HEAD')); card.press(tmp, a.id, { print: card.facts(tmp, 'aaa11').print, start: () => {} })
  await card.settle(tmp, 'aaa11', { ok: true, seconds: 9 }, answers(502))
  assert.equal(card.status(tmp, a.id).cause.kind, 'silent')
  assert.ok(asks.open(tmp).some((x) => x.id === a.id))
  card.press(tmp, a.id, { print: card.facts(tmp, 'aaa11').print, start: () => {} })
  const told = await card.settle(tmp, 'aaa11', { ok: true, seconds: 9 }, answers(200))
  assert.deepEqual([told[0].ok, card.status(tmp, a.id).state, asks.open(tmp).length], [true, 'done', 0])
})
// ── 1008-3 (R7): the way back in the same window ───────────────────────────────────────────────────────────────────────────────────────
const went = (rows) => put('logs/deploy-history.jsonl', rows.map((commitSha) => `${JSON.stringify({ id: 'aaa11', version: 'v0.3.1', ok: true, commit: commitSha.slice(0, 12), at: '2026-12-23T18:36:00Z', seconds: 90 })}\n`).join(''))
const over = async () => { // a deployment whose card is closed: its window stands on «Готово»
  const a = newCard(); card.press(tmp, a.id, { print: a.deploy.print, start: () => {} }); stamp(git('rev-parse', 'HEAD')); went([first, git('rev-parse', 'HEAD')])
  await card.settle(tmp, 'aaa11', { ok: true, seconds: 9 }, answers(200)); assert.equal(card.status(tmp, a.id).state, 'done'); return a
}
await t('«Вернуть»: the earlier version goes live as a card of its own, watched and closed like any deployment; the asker hears which version left', async () => {
  commit('a.txt', 'a new page', 'The new page'); const a = await over(); const left = git('rev-parse', '--short=7', 'HEAD')
  const said = card.facts(tmp, 'aaa11', { lines: ['Карта дня', 'Новая погода'] }); const old = asks.add(tmp, { text: 'x', check: 'deploy:aaa11', deploy: said }); asks.drop(tmp, old.id)
  const row = (o) => put('logs/deploy-history.jsonl', [{ commit: first.slice(0, 12), ...o }, { commit: git('rev-parse', 'HEAD') }].map((x) => `${JSON.stringify({ id: 'aaa11', ok: true, at: '2026-12-23T18:36:00Z', ...x })}\n`).join(''))
  row({ card: old.id }); assert.equal((await card.backTo(tmp, 'aaa11')).subject, 'Карта дня · Новая погода', 'the words its own card told the person')
  row({}); const v = await card.backTo(tmp, 'aaa11'); assert.deepEqual([v.version, v.subject], [first.slice(0, 7), 'The first version'])
  const started = []; const press = () => card.bringBack(tmp, a.id, { to: v.version, by: 'telegram:1', text: 'Вернуть прежнюю версию', start: (...x) => started.push(x) })
  const [r, again] = await Promise.all([press(), press()]); assert.equal(r.ok, true, JSON.stringify(r))
  assert.deepEqual([again.already, again.card, started.length, started[0][2]], [true, r.card, 1, r.card], 'two presses at once — one return')
  assert.equal(readFileSync(join(el, 'a.txt'), 'utf8'), '1'); assert.deepEqual([card.status(tmp, r.card).state, card.status(tmp, r.card).returned], ['building', 'The first version'])
  stamp(git('rev-parse', 'HEAD')); const told = await card.settle(tmp, 'aaa11', { ok: true, seconds: 9 }, answers(200))
  assert.deepEqual([told[0].ok, card.status(tmp, r.card).state, asks.open(tmp).length], [true, 'done', 0])
  assert.match(told[0].text, new RegExp(`pressed «Вернуть» — the version «The first version».*code of ${left} is off the site`))
})
await t('nothing comes back that the person did not see: another version by now, an open card, another build going, no earlier version (negatives)', async () => {
  commit('a.txt', 'one more page', 'One more page'); const a = await over(); const head = git('rev-parse', 'HEAD'); const never = () => assert.fail('nothing may start')
  const press = (to, id = a.id) => card.bringBack(tmp, id, { to, text: 'x', start: never })
  const stale = await press('0000000'); assert.deepEqual([stale.reason, stale.back.version], ['changed', first.slice(0, 7)])
  const fresh2 = newCard(); assert.equal((await press(first.slice(0, 7), fresh2.id)).reason, 'gone'); fresh()
  lock({ running: true, pid: process.pid, startedAt: new Date().toISOString(), queue: ['bbb22'], current: 'bbb22', results: [] })
  assert.equal((await press(first.slice(0, 7))).reason, 'already-running'); idle()
  went([git('rev-parse', 'HEAD')]); assert.equal(await card.backTo(tmp, 'aaa11'), null); assert.equal((await press(first.slice(0, 7))).reason, 'no-previous')
  assert.deepEqual([git('rev-parse', 'HEAD'), git('status', '--porcelain'), asks.open(tmp).length], [head, '', 0])
})
await t('a card never leads out to a deployment page: the refusal names the right card; a waiting preview and the core\'s own page stay lawful (negatives)', () => {
  const link = (href) => asks.add(tmp, { text: 'Разверните, пожалуйста', href })
  for (const h of ['/ru/aaa11/build/deployments', 'https://architect.n.example/ru/architect/aaa11/build/deployments?x=1']) assert.throws(() => link(h), /never a link .*--check deploy:aaa11/)
  assert.ok(link('/ru/architect/build/deployments').id); assert.ok(link('/ru/aaa11/build/terminal').id)
  put('data/services/aaa11/preview.json', JSON.stringify({ state: 'ready', serverPid: process.pid })); assert.ok(link('/ru/aaa11/build/deployments').id)
  rmSync(join(tmp, 'data/services/aaa11/preview.json')); fresh()
})
await t('the wiring: the door asks a launch of an hour for the press, the script settles before it frees the lock, the chat names the button', () => {
  const src = (f) => readFileSync(join(ROOT, f), 'utf8')
  const door = src('app/api/node/tg-app/route.ts'); const at = door.indexOf('action === "deploy"')
  assert.ok(at > 0 && /b\?\.do === "go" \|\| b\?\.do === "back"\) \{[^}]*maxAgeS: 3600/.test(door.slice(at, at + 700)))
  const s = src('scripts/deploy-elements.mjs'); assert.ok(s.indexOf('deployCard.settle(') > 0 && s.indexOf('deployCard.settle(') < s.indexOf('state.running = false') && s.indexOf('state.running = false') < s.indexOf('deployCard.startNext('))
  const tg = req(join(ROOT, 'lib', 'node', 'person-asks-telegram.cjs'))
  const m = tg.message({ id: 'x', text: 'Выложить?', deploy: { lines: ['Карта дня'], more: 0 } }, 'ru', null, null, null, 'https://n.example/x')
  assert.ok(m.text.includes('• Карта дня') && m.text.includes('Развернуть') && m.keyboard.inline_keyboard[0][0].web_app)
})
process.chdir(ROOT)
rmSync(tmp, { recursive: true, force: true })
if (!process.exitCode) console.log(`===DEPLOY_CARD_OK=== ${passed} passed`)
