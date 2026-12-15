// Node step 968-C1 — the matter's executor: a headless run per matter, one slot per element, the queue ordered clock → words → step,
// `--session-id` on the first run and `--resume` after, the task on stdin. A fake spawn and a fake launch; no model, no network.
import assert from 'node:assert/strict'
import { EventEmitter } from 'node:events'
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const m = createRequire(import.meta.url)(join(ROOT, 'lib', 'agent-kit', 'matter-run.cjs'))
let passed = 0
const t = async (name, fn) => { try { await fn(); passed++; console.log(`  ✓ ${name}`) } catch (e) { process.exitCode = 1; console.log(`  ✗ ${name}\n    ${e.message}`) } }

const U1 = '11111111-1111-4111-8111-111111111111', U2 = '22222222-2222-4222-8222-222222222222', U3 = '33333333-3333-4333-8333-333333333333'
const call = (chat, session, why, text = `do ${chat}`, extra = {}) => ({ chat, session, why, text, title: `matter ${chat}`, ...extra })

/** A fake child: the test writes its stream and ends it. */
function fakeSpawn() {
  const runs = []
  const spawn = (bin, args, opts) => {
    const c = new EventEmitter()
    c.pid = 4000 + runs.length
    c.stdout = new EventEmitter(); c.stderr = new EventEmitter()
    const run = { bin, args, opts, stdin: null, child: c }
    c.stdin = { end: (text) => { run.stdin = text } }
    run.say = (o) => c.stdout.emit('data', `${JSON.stringify(o)}\n`)
    run.end = (code = 0) => c.emit('close', code)
    runs.push(run)
    return c
  }
  return { runs, spawn }
}
const tmp = mkdtempSync(join(tmpdir(), 'matter-'))
let n = 0
function runner(over = {}) {
  const root = join(tmp, `n${++n}`)
  const { runs, spawn } = fakeSpawn()
  const ended = [], logs = []
  const launch = (element, job) => ({ ok: true, bin: '/bin/claude', cwd: `/el/${element}`, env: { X: '1' }, args: ['--add-dir', '/data', '--permission-mode', 'auto', '--settings', '{}', '--model', job.model ?? 'opus'] })
  const r = m.createRunner({ root, launch, spawn, onEnd: (el, rec) => ended.push(rec), log: (s) => logs.push(s), ...over })
  return { root, r, runs, ended, logs }
}

await t('jobOf: a matter\'s call is checked by shape — chat, uuid, task, why; the node\'s model rule; refusals say why', () => {
  const ok = m.jobOf(call('k9matter', U1, 'words', 'Вот фото', { model: 'sonnet', effort: 'max' }))
  assert.equal(ok.ok, true)
  assert.equal(ok.job.effort, 'medium', 'Sonnet and Haiku run on medium (840-4), whatever was asked')
  assert.equal(m.jobOf(call('k9matter', U1, 'words', 'x', { model: 'opus', effort: 'xhigh' })).job.effort, 'xhigh')
  assert.equal(m.jobOf(call('k9matter', U1, 'words', 'x', { model: 'gpt-5' })).job.model, null, 'an unknown model is the element\'s own default')
  for (const [bad, why] of [[call('k9 matter', U1, 'words'), /chat/], [call('k9matter', 'not-a-uuid', 'words'), /session/], [call('k9matter', U1, 'words', '  '), /empty/],
    [call('k9matter', U1, 'later'), /why/], [call('k9matter', U1, 'words', 'x'.repeat(20_001)), /longer/], [null, /chat/]]) {
    const r = m.jobOf(bad)
    assert.equal(r.ok, false); assert.match(r.reason, why)
  }
})

await t('the queue: clock before words before step, then time; the same waiting matter becomes one run with both texts', () => {
  const j = (chat, why, at, text = chat) => ({ ...m.jobOf(call(chat, U1, why, text), at).job })
  let q = m.enqueue([], j('stepA', 'step', 1))
  q = m.enqueue(q, j('wordsB', 'words', 2))
  q = m.enqueue(q, j('clockC', 'clock', 3))
  assert.deepEqual(q.map((x) => x.chat), ['clockC', 'wordsB', 'stepA'])
  q = m.enqueue(q, j('stepA', 'clock', 4, 'и ещё'))
  assert.deepEqual(q.map((x) => x.chat), ['stepA', 'clockC', 'wordsB'], 'merged: the earlier why wins the order, its time stays')
  assert.equal(q.find((x) => x.chat === 'stepA').text, 'stepA\n\nи ещё')
  assert.equal(q.length, 3)
})

await t('a run: print mode, the stream, the matter\'s preamble; --session-id first, --resume after; never a Telegram channel', () => {
  const job = m.jobOf(call('k9matter', U1, 'clock')).job
  const first = m.runArgs(['--settings', '{}'], job)
  assert.deepEqual(first.slice(0, 7), ['--settings', '{}', '-p', '--output-format', 'stream-json', '--verbose', '--session-id'])
  assert.equal(first[7], U1)
  assert.ok(!first.includes('--resume'))
  const again = m.runArgs([], job, { resume: true })
  assert.deepEqual(again.slice(again.indexOf('--resume'), again.indexOf('--resume') + 2), ['--resume', U1])
  assert.ok(!again.includes('--session-id'))
  const pre = again[again.indexOf('--append-system-prompt') + 1]
  assert.match(pre, /ONE matter of this element: «matter k9matter» \(its chat k9matter\)\. This run started because its clock entry fell due/)
  assert.match(pre, /matter-executor/)
  assert.ok(!first.join(' ').includes('--channels') && !first.includes(job.text), 'no channel; the task never rides in the arguments')
})

await t('one slot: the second matter waits, starts when the first ends, resumed by its own uuid; the task goes on stdin', async () => {
  const { root, r, runs, ended, logs } = runner()
  assert.deepEqual(r.submit('dqtfc', call('k9matter', U1, 'clock', 'проверь, купил ли уголки')), { ok: true, started: true })
  assert.equal(runs.length, 1)
  assert.equal(runs[0].stdin, 'проверь, купил ли уголки')
  assert.equal(runs[0].opts.cwd, '/el/dqtfc')
  assert.deepEqual(r.submit('dqtfc', call('trip01', U2, 'words', 'а билеты?')), { ok: true, queued: 1 })
  assert.equal(runs.length, 1, 'never a second run while the slot is taken')
  assert.equal(r.status('dqtfc').running.chat, 'k9matter')
  assert.deepEqual(r.status('dqtfc').queue.map((x) => x.chat), ['trip01'])
  runs[0].say({ type: 'system', subtype: 'init', session_id: U1 })
  runs[0].say({ type: 'result', subtype: 'success', is_error: false, num_turns: 4, total_cost_usd: 0.12, duration_ms: 51000, result: 'Спросил у Ромы про уголки.' })
  runs[0].end(0)
  assert.equal(ended[0].result.ok, true)
  assert.equal(ended[0].result.turns, 4)
  assert.equal(runs.length, 2, 'the queue moved by itself')
  assert.equal(runs[1].args[runs[1].args.indexOf('--session-id') + 1], U2)
  const state = JSON.parse(readFileSync(join(root, 'data', 'services', 'dqtfc', 'matters.json'), 'utf8'))
  assert.equal(state.ran.k9matter, U1)
  assert.equal(state.running.chat, 'trip01')
  assert.ok(existsSync(join(root, 'logs', 'matters-dqtfc.jsonl')))
  runs[1].end(0)
  assert.equal(r.submit('dqtfc', call('k9matter', U1, 'words', 'Купил!')).started, true)
  assert.equal(runs[2].args[runs[2].args.indexOf('--resume') + 1], U1, 'the same matter again — its own conversation')
  assert.ok(logs.some((l) => /k9matter started \(words, resumed\)/.test(l)))
})

await t('negatives: another element\'s slot is its own; a refused launch starts nothing; a run that never began is not «ran»', async () => {
  const { root, r, runs } = runner()
  r.submit('dqtfc', call('k9matter', U1, 'words'))
  assert.equal(r.submit('root', call('site01', U3, 'step')).started, true, 'elements do not share a slot')
  assert.equal(runs.length, 2)
  runs[1].end(1)
  const st = JSON.parse(readFileSync(join(root, 'data', 'services', 'root', 'matters.json'), 'utf8'))
  assert.equal(st.ran.site01, undefined, 'exit 1 with no init — the next run is --session-id again')
  const refused = runner({ launch: () => ({ ok: false, reason: 'no-account' }) })
  assert.deepEqual(refused.r.submit('dqtfc', call('k9matter', U1, 'words')), { ok: false, reason: 'no-account' })
  assert.equal(refused.runs.length, 0)
  assert.equal(r.submit('dqtfc', call('bad chat', U1, 'words')).ok, false)
})

await t('a core restart: the run it killed goes on first in its own conversation, told why; then the queue left on disk', () => {
  const a = runner()
  a.r.submit('dqtfc', call('k9matter', U1, 'words'))
  a.r.submit('dqtfc', call('trip01', U2, 'clock'))
  // the core dies here, k9matter mid-run (its init seen, so its transcript is on disk): a new runner over the same folder
  const { runs, spawn } = fakeSpawn()
  const b = m.createRunner({ root: a.root, spawn, launch: () => ({ ok: true, bin: 'c', cwd: '/x', env: {}, args: [] }), transcript: (el, job) => job.chat === 'k9matter', log: () => {} })
  assert.equal(b.restart('dqtfc').started, true)
  assert.match(runs[0].stdin, /^⟦node · run-cut⟧ The core restarted in the middle of your run/)
  assert.match(runs[0].stdin, /never repeat a message, a payment or a publication/)
  assert.equal(runs[0].args[runs[0].args.indexOf('--resume') + 1], U1, 'its own conversation, resumed')
  assert.deepEqual(b.status('dqtfc').queue.map((x) => x.chat), ['trip01'], 'the queue keeps its matter behind it')
  runs[0].end(0)
  assert.equal(runs[1].stdin, 'do trip01')
  assert.equal(runs[1].args[runs[1].args.indexOf('--session-id') + 1], U2)
  const idle = m.createRunner({ root: join(tmp, 'empty'), spawn, launch: () => ({ ok: true }), log: () => {} })
  assert.deepEqual(idle.restart('dqtfc'), { ok: true, idle: true }, 'nothing left — nothing starts')
})

rmSync(tmp, { recursive: true, force: true })
console.log(`${passed} passed${process.exitCode ? ', FAILED' : ''}`)
