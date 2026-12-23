// Node step 893-4: «Выполнить» from the phone — only the main agent's card, only `bash logs/<file>.sh [plain args]`, its fingerprint
// fixed at the card's birth, no sudo; the run is detached and its exit code lands in its log.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const req = createRequire(import.meta.url)
const run = req(join(ROOT, 'lib', 'node', 'person-run.cjs'))
const asks = req(join(ROOT, 'lib', 'node', 'person-asks.cjs'))
let passed = 0
const t = async (name, fn) => { try { await fn(); passed++; console.log(`  ✓ ${name}`) } catch (e) { process.exitCode = 1; console.log(`  ✗ ${name}\n    ${e.message}`) } }
const tmp = mkdtempSync(join(tmpdir(), 'person-run-'))
mkdirSync(join(tmp, 'logs'), { recursive: true })
writeFileSync(join(tmp, 'logs', 'ok.sh'), '#!/bin/bash\necho "hello $1"\necho "===TEMPLATES_DONE==="\n')
writeFileSync(join(tmp, 'logs', 'root.sh'), '#!/bin/bash\nsudo pm2 startup\n')
writeFileSync(join(tmp, 'logs', 'fail.sh'), '#!/bin/bash\necho broken\nexit 3\n')

await t('the shape: only «bash logs/<file>.sh [plain args]» (negative: another place, a pipe, a quote, a missing file)', () => {
  assert.equal(run.parse(tmp, 'bash logs/ok.sh --check').ok, true)
  for (const bad of ['bash /etc/x.sh', 'bash logs/../x.sh', 'bash logs/ok.sh; rm -rf ~', 'bash logs/ok.sh | sh', "bash logs/ok.sh 'x'", 'sh logs/ok.sh', 'bash logs/none.sh']) {
    assert.equal(run.parse(tmp, bad).ok, false, bad)
  }
})
await t('a script with sudo runs only at the computer', () => {
  assert.match(run.parse(tmp, 'bash logs/root.sh').reason, /sudo/)
})
await t('only the main agent\'s card carries a run (negative: an element\'s card is refused at its birth)', () => {
  const p = run.parse(tmp, 'bash logs/ok.sh')
  assert.ok(asks.add(tmp, { text: 'Выпустить', run: p.run }).run)
  assert.throws(() => asks.add(tmp, { text: 'Выпустить', by: 'dqtfc', run: p.run }), /main agent/)
  assert.equal(run.start(tmp, { id: 'aaaaaaaa', by: 'dqtfc', run: p.run }).ok, false)
})
await t('a real run: detached, its output and exit code in its log; a changed script is refused (negative)', async () => {
  const p = run.parse(tmp, 'bash logs/ok.sh world')
  const a = asks.add(tmp, { text: 'Привет', run: p.run })
  assert.deepEqual(run.start(tmp, a), { ok: true })
  let s
  for (let i = 0; i < 50; i++) { s = run.status(tmp, a.id); if (!s.running) break; await new Promise((r) => setTimeout(r, 100)) }
  assert.equal(s.rc, 0)
  assert.match(s.tail, /hello world/)
  assert.match(s.tail, /===TEMPLATES_DONE===/)
  writeFileSync(join(tmp, 'logs', 'ok.sh'), '#!/bin/bash\necho changed\n')
  assert.match(run.start(tmp, a).reason, /changed after the card was put/)
})
await t('a failing script reports its exit code', async () => {
  const p = run.parse(tmp, 'bash logs/fail.sh')
  const a = asks.add(tmp, { text: 'Сломано', run: p.run })
  run.start(tmp, a)
  let s
  for (let i = 0; i < 50; i++) { s = run.status(tmp, a.id); if (!s.running) break; await new Promise((r) => setTimeout(r, 100)) }
  assert.equal(s.rc, 3)
  assert.match(s.tail, /broken/)
})

// 2026-12-22 19:39: a release ended with its window closed and nobody told the main agent
// the child is unref'ed: a server lives on by itself, this test must be kept awake until the word comes
const ended = (a, seen = () => {}) => new Promise((ok, no) => {
  const late = setTimeout(() => no(new Error('no word of the end in 5 s')), 5000)
  assert.deepEqual(run.start(tmp, a, undefined, (s) => { seen(s); clearTimeout(late); ok(s) }), { ok: true })
})
// ✗ 2026-12-23, custom v0.3.329 (the press of Roma lost): every guard green, the release stopped on one line of a generated file
await t('a release rides in a card only when it went dry to its end on this same commit (negative: never, another version, a commit after it)', () => {
  const shop = join(tmp, 'data', 'workshop', 'starter'), git = (...a) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...a], { cwd: shop, encoding: 'utf8' }).trim()
  mkdirSync(shop, { recursive: true }); git('init', '-q'); git('commit', '-q', '--allow-empty', '-m', 'one')
  writeFileSync(join(tmp, 'logs', 'release.sh'), '#!/bin/bash\nnpm run -s template -- release custom v0.3.329 --message "x"\n')
  const card = run.parse(tmp, 'bash logs/release.sh').run, mark = (o) => writeFileSync(join(tmp, 'data', 'workshop', '.dry-custom.json'), JSON.stringify({ version: 'v0.3.329', head: git('rev-parse', 'HEAD'), shop, ...o }))
  assert.match(run.undry(tmp, card), /release custom v0\.3\.329 --dry/)
  mark({ version: 'v0.3.328' }); assert.match(run.undry(tmp, card), /has not gone dry/)
  mark({}); assert.equal(run.undry(tmp, card), null)
  git('commit', '-q', '--allow-empty', '-m', 'two'); assert.match(run.undry(tmp, card), /has not gone dry/)
  assert.equal(run.undry(tmp, run.parse(tmp, 'bash logs/ok.sh').run), null, 'a script with no release')
})
await t('the end of a script is said by the node: once, with its exit code; the card is claimed and the words name the log', async () => {
  writeFileSync(join(tmp, 'logs', 'good.sh'), '#!/bin/bash\necho done\n')
  const a = asks.add(tmp, { text: 'Выпустить', run: run.parse(tmp, 'bash logs/good.sh').run })
  const began = new Date().toISOString()
  const ends = []
  await ended(a, (s) => ends.push(s))
  assert.equal(ends.length, 1); assert.equal(ends[0].rc, 0); assert.equal(ends[0].running, false)
  const e = asks.runEnd(tmp, a.id, began, 0)
  assert.match(e.text, new RegExp(`ENDED with RC=0.*logs/run-${a.id}\\.log`)); assert.ok(asks.open(tmp).find((x) => x.id === a.id).claimedAt)
  assert.equal(asks.runEnd(tmp, a.id, began, 0), null, 'NEGATIVE: an open window claimed it already — nobody is woken twice')
})
await t('a script that stopped wakes the one who asked and keeps the button; a closed card says nothing (negative)', async () => {
  const a = asks.add(tmp, { text: 'Сломается', run: run.parse(tmp, 'bash logs/fail.sh').run })
  const s = await ended(a)
  assert.equal(s.rc, 3)
  const e = asks.runEnd(tmp, a.id, new Date().toISOString(), s.rc)
  assert.match(e.text, /RC=3 — it STOPPED/); assert.ok(!asks.open(tmp).find((x) => x.id === a.id).claimedAt, 'the button stays')
  asks.drop(tmp, a.id)
  assert.equal(asks.runEnd(tmp, a.id, new Date().toISOString(), 0), null)
  const plain = asks.add(tmp, { text: 'Без сценария' })
  assert.equal(asks.runEnd(tmp, plain.id, new Date().toISOString(), 0), null, 'a card with no script never comes this way')
})
await t('the press gives the script its end word, and only through the door that checked the signature', () => {
  const door = readFileSync(join(ROOT, 'app', 'api', 'node', 'tg-app', 'route.ts'), 'utf8')
  const at = door.indexOf('personRun.start(ROOT, ask, undefined,')
  assert.ok(at > 0 && door.indexOf('runEnded(id, startedAt, s.rc)', at) > at && door.lastIndexOf('if (!fresh.ok)', at) > 0)
})

rmSync(tmp, { recursive: true, force: true })
console.log(process.exitCode ? `===PERSON_RUN_FAILED=== ${passed} passed` : `===PERSON_RUN_OK=== ${passed} passed`)
