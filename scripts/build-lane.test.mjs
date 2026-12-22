// Node step 983-4, 983-8 — the builder's lane of the runner: the talk, ONE build and ONE matter at the same time (Roma, 2026-12-17, Telegram
// 2004–2006); a build's place is made before it starts and swept before the slot is free; what the limit or the memory holds back waits and
// nothing is lost. Fake children, a fake clock and a fake timer; no model, no network.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { EventEmitter } from 'node:events'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const req = createRequire(import.meta.url)
const m = req(join(ROOT, 'lib', 'agent-kit', 'matter-run.cjs'))
let passed = 0
const t = async (name, fn) => { try { await fn(); passed++; console.log(`  ✓ ${name}`) } catch (e) { process.exitCode = 1; console.log(`  ✗ ${name}\n    ${e.message}`) } }
const U1 = '11111111-1111-4111-8111-111111111111', U2 = '22222222-2222-4222-8222-222222222222', U3 = '33333333-3333-4333-8333-333333333333'
const NOW = Date.parse('2026-12-17T03:00:00Z'), H = 3600_000
const order = (chat, session, text = `build ${chat}`, extra = {}) => ({ chat, session, why: 'order', text, title: `build ${chat}`, ...extra })
const words = (chat, session, text, extra = {}) => ({ chat, session, why: 'words', text, title: `matter ${chat}`, ...extra })
const tick = () => new Promise((r) => setImmediate(r))
const settle = async () => { for (let i = 0; i < 6; i++) await tick() }
const limitsOf = (five, week, { fiveAt = NOW + 2 * H, weekAt = NOW + 90 * H } = {}) => ({ at: new Date(NOW).toISOString(),
  fiveHour: five === null ? null : { used: five, resetsAt: new Date(fiveAt).toISOString() }, sevenDay: week === null ? null : { used: week, resetsAt: new Date(weekAt).toISOString() } })

const tmp = mkdtempSync(join(tmpdir(), 'lane-'))
let n = 0
/** One lane of one element with fake hands; `world` (the folder, the clock) is shared by two lanes of a test. */
function lane(name, over = {}, world = { root: join(tmp, `n${++n}`), clock: NOW }) {
  const runs = [], ended = [], waits = [], timers = [], launched = [], acts = []
  const spawn = (bin, args, opts) => {
    const c = new EventEmitter()
    c.pid = 4000 + runs.length; c.stdout = new EventEmitter(); c.stderr = new EventEmitter()
    const run = { args, opts, stdin: null, kills: [] }
    c.stdin = { end: (text) => { run.stdin = text } }
    c.kill = (sig) => { run.kills.push(sig) }
    run.say = (o) => c.stdout.emit('data', `${JSON.stringify(o)}\n`)
    run.err = (text) => c.stderr.emit('data', text)
    run.init = () => run.say({ type: 'system', subtype: 'init' })
    run.done = () => { run.init(); run.say({ type: 'result', subtype: 'success', is_error: false, result: 'ok' }); run.end(0) }
    run.end = (code = 0) => c.emit('close', code)
    runs.push(run)
    return c
  }
  const build = name === 'build'
  const r = m.createRunner({ root: world.root, lane: name, spawn, now: () => world.clock, log: () => {}, onEnd: (el, rec) => ended.push(rec), onWait: (el, job, w) => waits.push({ chat: job.chat, ...w }),
    timer: (fn, ms) => { timers.push({ fn, ms }); return { unref() {} } },
    launch: (el, job, { task, ctx }) => { launched.push({ job, task, ctx }); return { ok: true, bin: 'claude', cwd: ctx?.copy ?? '/main', env: {}, args: ['--model', job.model ?? 'opus'] } },
    ...(build ? { prepare: async (el, job) => { acts.push(`take ${job.chat}`); return { ok: true, copy: '/main/.builder', note: 'Your port is 25101.' } }, after: async (el, job) => { acts.push(`sweep ${job.chat}`); return {} } } : {}), ...over })
  const state = () => JSON.parse(readFileSync(join(world.root, 'data', 'services', 'dqtfc', build ? 'builds.json' : 'matters.json'), 'utf8'))
  return { world, r, runs, ended, waits, timers, launched, acts, state }
}

await t('a build and a matter of one element run at the same moment; a second build and a second matter wait, each in its own queue', async () => {
  const b = lane('build'), x = lane('matter', {}, b.world)
  assert.equal(b.r.submit('dqtfc', order('k9page', U1)).started, true)
  assert.equal(x.r.submit('dqtfc', words('k9trip', U2, 'а билеты?')).started, true)
  await settle()
  assert.deepEqual([b.runs.length, x.runs.length], [1, 1])
  assert.deepEqual([b.r.status('dqtfc').running.chat, x.r.status('dqtfc').running.chat], ['k9page', 'k9trip'])
  assert.deepEqual(b.r.submit('dqtfc', order('k9form', U3)), { ok: true, queued: 1 })
  assert.deepEqual(x.r.submit('dqtfc', { chat: 'k9trip', why: 'cover', text: 'draw' }), { ok: true, queued: 1 }, 'a cover waits in the matters\' lane — never in the build\'s')
  assert.deepEqual([b.state().queue.map((j) => j.chat), x.state().queue.map((j) => j.why)], [['k9form'], ['cover']])
  x.runs[0].done()
  assert.deepEqual([x.runs.length, b.runs.length], [2, 1], 'the end of a matter moves the matters only')
  b.runs[0].done(); await settle()
  assert.equal(b.runs.length, 2)
  assert.equal(b.r.status('dqtfc').running.title, 'build k9form')
})

await t('983-4: a running build says the port of its copy\'s server (the eyes door looks there); a matter has none; the door asks for it', async () => {
  const b = lane('build', { prepare: async () => ({ ok: true, copy: '/main/.builder', port: 25123, note: '' }) }); b.r.submit('dqtfc', order('k9page', U1)); await settle()
  assert.equal(b.r.status('dqtfc').running.port, 25123)
  const x = lane('matter'); x.r.submit('dqtfc', words('k9trip', U2, 'x')); await settle()
  assert.equal('port' in x.r.status('dqtfc').running, false)
  const door = readFileSync(join(ROOT, 'app', 'api', 'node', 'eyes', 'route.ts'), 'utf8')
  assert.match(door, /copy \? \(Number\.isInteger\(build\?\.port\) \? `http:\/\/127\.0\.0\.1:\$\{build\?\.port\}` : null\) : serviceUrl\(from\)/)
})

await t('a build\'s conversation is its own: made from the file\'s uuid, the same every time, another for another pass; Opus on high unless the person chose', () => {
  const s = m.buildSession(U1)
  assert.match(s, /^[0-9a-f]{8}-[0-9a-f]{4}-5[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
  assert.deepEqual([m.buildSession(U1), m.buildSession(U1.toUpperCase())], [s, s])
  assert.equal(new Set([U1, s, m.buildSession(U1, 'design'), m.buildSession(U2)]).size, 4)
  const { job } = m.jobOf(order('k9page', U1, 'x', { model: 'haiku', effort: 'low', pass: 'design' }), NOW, 'build')
  assert.deepEqual([job.model, job.effort, job.pass, job.kind, job.session], ['opus', 'high', 'design', 'build', m.buildSession(U1, 'design')])
  // 992: the person's own choice wins (max included); a router's or a default ask never moves it off high
  assert.equal(m.jobOf(order('k9page', U1, 'x', { effort: 'max', by: 'person' }), NOW, 'build').job.effort, 'max')
  assert.equal(m.jobOf(order('k9page', U1, 'x', { model: 'opus', effort: 'max', by: 'router' }), NOW, 'build').job.effort, 'high', 'negative: not the person\'s choice')
  assert.equal(m.jobOf(order('k9page', U1, 'x', { effort: 'huge', by: 'person' }), NOW, 'build').job.effort, 'high', 'negative: an unknown effort')
  assert.equal(m.jobOf(order('k9page', U1, 'x', { pass: '../x' }), NOW, 'build').job.pass, 'main', 'negative: an unknown pass is the main one')
  assert.equal(m.jobOf({ ...order('k9page', U1), why: 'clock' }, NOW, 'build').ok, false, 'negative: a clock never starts a build')
  assert.equal(m.jobOf(order('k9page', U1), NOW).ok, false, 'negative: an order is no reason of a matter')
})

await t('the place first: the slot is held while the copy is made; its note ends the task, its folder reaches the launch; swept before the next starts', async () => {
  let made
  const b = lane('build', { prepare: () => new Promise((r) => { made = r }) })
  assert.deepEqual(b.r.submit('dqtfc', order('k9page', U1, 'сделай кнопку')), { ok: true, started: true, preparing: true })
  assert.deepEqual([b.r.status('dqtfc').running.phase, b.runs.length, b.state().running.text], ['preparing', 0, 'сделай кнопку'])
  assert.deepEqual(b.r.submit('dqtfc', order('k9form', U3)), { ok: true, queued: 1 }, 'the slot is taken already')
  await settle()
  made({ ok: true, copy: '/main/.builder', note: 'Your port is 25101.' }); await settle()
  assert.match(b.runs[0].stdin, /^⟦node · build-run · order · \d\d:\d\d⟧ The build «build k9page» \(k9page\): build this\.\nсделай кнопку\n\nYour port is 25101\.$/)
  assert.deepEqual([b.runs[0].opts.cwd, b.r.status('dqtfc').running.phase, b.state().queue.length], ['/main/.builder', 'running', 1], 'what was queued meanwhile is kept')
  assert.equal(b.runs[0].args[b.runs[0].args.indexOf('--session-id') + 1], m.buildSession(U1))
  b.runs[0].init(); b.runs[0].end(0)
  assert.deepEqual([b.runs.length, b.r.status('dqtfc').running.phase], [1, 'ending'], 'not swept yet — the slot is not free')
  await settle()
  assert.deepEqual(b.acts, ['sweep k9page'])
  assert.equal(b.r.status('dqtfc').running.chat, 'k9form')
})

await t('a place that cannot be made is said with its reason and the next build starts; a sweep that breaks holds nobody; what it found is in the record', async () => {
  let k = 0
  const b = lane('build', { prepare: async () => { k++; if (k === 1) return { ok: false, reason: 'no-space', detail: 'ENOSPC' }; if (k === 2) throw new Error('git is gone'); return { ok: true } },
    after: async (el, job) => { if (job.chat === 'k9three') throw new Error('x'); return { leftovers: ['node 812'] } } })
  b.r.submit('dqtfc', order('k9one', U1)); b.r.submit('dqtfc', order('k9two', U2)); b.r.submit('dqtfc', order('k9three', U3))
  await settle()
  assert.deepEqual(b.ended.map((e) => [e.chat, e.failed?.reason, e.failed?.detail, e.code]), [['k9one', 'no-space', 'ENOSPC', null], ['k9two', 'error', 'git is gone', null]])
  assert.deepEqual([b.runs.length, b.r.status('dqtfc').running.chat], [1, 'k9three'])
  assert.equal('k9one' in b.state().ran, false, 'it never began — its next run is a first one')
  b.runs[0].done(); await settle()
  assert.deepEqual([b.ended[2].chat, b.ended[2].result.ok, b.r.status('dqtfc').running], ['k9three', true, null])
  assert.deepEqual(b.ended[0].leftovers, ['node 812'])
})

await t('«останови» in every phase: the copy being made — nothing is started; a run — its unit, its program, and by force after ten seconds; a waiting one leaves the queue', async () => {
  let made
  const unit = []
  const b = lane('build', { prepare: () => new Promise((r) => { made = r }), launch: () => ({ ok: true, bin: 'sudo', cwd: '/c', env: {}, args: [], stop: () => unit.push('stop') }) })
  b.r.submit('dqtfc', order('k9page', U1)); await settle()
  assert.deepEqual(b.r.stop('dqtfc'), { ok: true, stopped: { chat: 'k9page', title: 'build k9page' } })
  made({ ok: true }); await settle()
  assert.deepEqual([b.runs.length, b.ended[0].stopped, b.acts, b.r.status('dqtfc').running], [0, true, ['sweep k9page'], null])

  b.r.submit('dqtfc', order('k9form', U2)); await settle(); made({ ok: true }); await settle()
  b.r.submit('dqtfc', order('k9next', U3)); b.runs[0].init()
  assert.equal(b.r.stop('dqtfc', 'k9other').ok, false, 'negative: another build is not stopped by a wrong name')
  b.r.stop('dqtfc', 'k9form'); b.r.stop('dqtfc', 'k9form')
  assert.deepEqual([unit, b.runs[0].kills, b.r.status('dqtfc').running.phase], [['stop'], ['SIGTERM'], 'stopping'], 'asked once, however often it is pressed')
  b.timers.at(-1).fn()
  assert.deepEqual([b.timers.at(-1).ms, b.runs[0].kills], [10_000, ['SIGTERM', 'SIGKILL']])
  b.runs[0].end(143); await settle()
  assert.deepEqual([b.ended[1].stopped, b.state().ran.k9form], [true, m.buildSession(U2)], 'its conversation stays — «продолжай» goes on in it')
  assert.deepEqual(b.r.stop('dqtfc', 'k9nobody'), { ok: false, reason: 'nothing-to-stop' })
  made({ ok: true }); await settle(); b.timers.at(-1).fn()
  assert.deepEqual(b.runs[1].kills, [], 'negative: the old stop never reaches the build after it')

  const held = lane('build', { limits: () => limitsOf(90, 50) })
  held.r.submit('dqtfc', order('k9page', U1)); held.r.submit('dqtfc', order('k9form', U2))
  assert.deepEqual(held.r.stop('dqtfc'), { ok: true, dropped: [{ chat: 'k9page', title: 'build k9page' }] }, 'no name — the one that waits first')
  assert.deepEqual([held.state().queue.map((j) => j.chat), held.r.status('dqtfc').waiting.chat], [['k9form'], 'k9form'])
})

await t('who gives way near the end of the limit: a build from 85 % of the five hours or 95 % of the week, a matter from 95 % or 98 %; a renewed window, no record, no reset time — nobody waits', () => {
  const held = (five, week, l, over) => m.limitHold(limitsOf(five, week, over), l, NOW)?.why ?? null
  assert.deepEqual([held(84, 94, 'build'), held(85, 10, 'build'), held(10, 95, 'build')], [null, 'fiveHour', 'sevenDay'])
  assert.deepEqual([held(94, 97, 'matter'), held(95, 10, 'matter'), held(10, 98, 'matter')], [null, 'fiveHour', 'sevenDay'])
  assert.deepEqual(m.limitHold(limitsOf(99, 99), 'build', NOW), { why: 'sevenDay', used: 99, until: NOW + 90 * H }, 'both full — the later of the two')
  assert.equal(held(100, 10, 'build', { fiveAt: NOW - 1 }), null, 'its reset is behind — the window is empty')
  assert.deepEqual([m.limitHold(null, 'build', NOW), m.limitHold({ fiveHour: null, sevenDay: null }, 'build', NOW), m.limitHold({ fiveHour: { used: 100 } }, 'build', NOW)], [null, null, null])
  assert.equal('chat' in m.GIVE_WAY, false, 'the talk asks no limit')
})

await t('a held build says until when, keeps its place and starts by itself after the reset; the matter beside it runs; said once, not at every call', async () => {
  let record = limitsOf(90, 50)
  const b = lane('build', { limits: () => record }), x = lane('matter', { limits: () => record }, b.world)
  assert.deepEqual(b.r.submit('dqtfc', order('k9page', U1)), { ok: true, waits: { why: 'fiveHour', until: NOW + 2 * H }, queued: 1 })
  assert.equal(x.r.submit('dqtfc', words('k9trip', U2, 'а билеты?')).started, true, '90 % — the build gives way first')
  assert.deepEqual([b.runs.length, b.r.status('dqtfc').waiting.chat, b.r.status('dqtfc').waiting.used], [0, 'k9page', 90])
  b.world.clock += 60_000
  assert.deepEqual(b.r.submit('dqtfc', order('k9form', U3)), { ok: true, queued: 2, waits: { why: 'fiveHour', until: NOW + 2 * H } })
  assert.deepEqual([b.waits.length, b.r.status('dqtfc').waiting.since], [1, NOW])
  assert.equal(b.timers.at(-1).ms, 2 * H - 60_000 + 20_000, 'one timer, to the minute of the reset')
  b.world.clock = NOW + 2 * H + 20_000; b.timers.at(-1).fn(); await settle()
  assert.deepEqual([b.runs.length, b.r.status('dqtfc').running.chat, b.state().queue.map((j) => j.chat), b.state().waiting], [1, 'k9page', ['k9form'], undefined])
  record = limitsOf(88, 50, { fiveAt: NOW + 9 * H })
  b.runs[0].done(); await settle()
  assert.deepEqual([b.runs.length, b.r.status('dqtfc').waiting.chat, b.waits.length], [1, 'k9form', 2], 'negative: the next one asks the limit too')
})

await t('«строй всё равно»: the waiting build starts at once and goes before the others, both texts in it; the memory is still asked', async () => {
  const b = lane('build', { limits: () => limitsOf(99, 99) })
  b.r.submit('dqtfc', order('k9page', U1)); b.world.clock += 1000; b.r.submit('dqtfc', order('k9form', U2, 'форма'))
  const r = b.r.submit('dqtfc', { ...order('k9form', U2, 'строй всё равно'), why: 'go', force: true }); await settle()
  assert.equal(r.started, true)
  assert.deepEqual([b.launched[0].job.chat, b.launched[0].job.why, b.state().queue.map((j) => j.chat)], ['k9form', 'order', ['k9page']])
  assert.match(b.runs[0].stdin, /build this\.\nформа\n\nстрой всё равно/)
  const full = lane('build', { limits: () => limitsOf(99, 99), launch: () => ({ ok: false, reason: 'memory' }) })
  full.r.submit('dqtfc', { ...order('k9page', U1), force: true }); await settle()
  assert.deepEqual([full.r.status('dqtfc').waiting.why, full.state().queue[0].force], ['memory', true])
})

await t('no memory, a signed-out account: the job stays first in its queue and is tried again when any run ends — never dropped', async () => {
  let no = 'memory'
  const x = lane('matter', { launch: () => (no ? { ok: false, reason: no } : { ok: true, bin: 'claude', cwd: '/main', env: {}, args: [] }) })
  assert.deepEqual(x.r.submit('dqtfc', words('k9trip', U1, 'а билеты?')), { ok: true, waits: { why: 'memory', until: null }, queued: 1 })
  x.r.freed(); x.r.freed()
  assert.deepEqual([x.runs.length, x.state().queue.length, x.waits.length], [0, 1, 1], 'still none — still waiting, said once')
  x.r.submit('dqtfc', words('k9trip', U1, 'и отель'))
  no = null; x.r.freed()
  assert.match(x.runs[0].stdin, /а билеты\?\n\nи отель$/)
  x.r.submit('dqtfc', words('k9bath', U2, 'плитка')); no = 'no-account'; x.runs[0].done()
  assert.deepEqual([x.state().queue.map((j) => j.chat), x.r.status('dqtfc').waiting.why], [['k9bath'], 'no-account'], 'a queued one is not lost with its account')
  no = null; x.r.freed()
  assert.deepEqual([x.runs.length, x.r.status('dqtfc').running.chat], [2, 'k9bath'])
  const direct = lane('matter', { launch: () => ({ ok: false, reason: 'no-account' }) })
  assert.deepEqual(direct.r.submit('dqtfc', words('k9trip', U1, 'x')), { ok: false, reason: 'no-account' }, 'who asks now is answered now')
})

await t('a run the limit itself cut goes on first in its own conversation after the reset — told not to repeat itself, with the words that came meanwhile', async () => {
  const b = lane('build', { limits: () => limitsOf(70, 50) })
  b.r.submit('dqtfc', order('k9page', U1)); await settle()
  b.r.submit('dqtfc', order('k9form', U2)); b.r.submit('dqtfc', { ...order('k9page', U1, 'нет, красную'), why: 'words' })
  b.runs[0].init()
  b.runs[0].say({ type: 'rate_limit_event', rate_limit_info: { status: 'rejected', resetsAt: (NOW + 3 * H) / 1000 } })
  b.runs[0].say({ type: 'result', subtype: 'success', is_error: true, result: 'You\'ve hit your session limit · resets 6am' }); b.runs[0].end(1); await settle()
  assert.deepEqual([b.ended[0].limit, b.r.status('dqtfc').waiting.why, b.r.status('dqtfc').waiting.until, b.runs.length], [true, 'limit', NOW + 3 * H, 1])
  assert.deepEqual(b.state().queue.map((j) => j.chat), ['k9page', 'k9form'])
  b.world.clock = NOW + 3 * H + 20_000; b.timers.at(-1).fn(); await settle()
  assert.equal(b.runs[1].args[b.runs[1].args.indexOf('--resume') + 1], m.buildSession(U1))
  assert.match(b.runs[1].stdin, /⟦node · limit⟧[^]*never repeat a message, a payment or a publication\.\n\nнет, красную/)

  const fine = lane('build')
  fine.r.submit('dqtfc', order('k9page', U1)); await settle()
  fine.runs[0].init(); fine.runs[0].say({ type: 'rate_limit_event', rate_limit_info: { status: 'rejected', resetsAt: (NOW + H) / 1000 } }); fine.runs[0].done(); await settle()
  assert.deepEqual([fine.ended[0].limit, fine.state().queue.length], [undefined, 0], 'negative: it was refused once and still finished — a finished build is never run again')
  const halted = lane('build')
  halted.r.submit('dqtfc', order('k9page', U1)); await settle(); halted.runs[0].init(); halted.r.stop('dqtfc')
  halted.runs[0].say({ type: 'result', subtype: 'success', is_error: true, result: 'You\'ve hit your weekly limit' }); halted.runs[0].end(1); await settle()
  assert.deepEqual([halted.ended[0].stopped, halted.state().queue.length], [true, 0], 'negative: stopped by the person — it does not come back by itself')
})

await t('the core restarts: a build cut while its copy was made starts with its own words; one cut in the middle goes on, its task named; a waiting one keeps its timer', async () => {
  const a = lane('build', { prepare: () => new Promise(() => {}) })
  a.r.submit('dqtfc', order('k9page', U1, 'сделай кнопку')); a.r.submit('dqtfc', order('k9form', U2))
  mkdirSync(join(a.world.root, 'logs'), { recursive: true })
  writeFileSync(join(a.world.root, 'data', 'services', 'dqtfc', 'builds.json'), JSON.stringify({ ...a.state(), ran: { k9page: m.buildSession(U1) } }))
  const b = lane('build', { transcript: () => true }, a.world)
  b.r.restart('dqtfc'); await settle()
  assert.match(b.runs[0].stdin, /build this\.\nсделай кнопку\n\nYour port/, 'its conversation is old, these words never reached it')
  assert.equal(b.runs[0].args.includes('--resume'), true)
  b.runs[0].init()
  const c = lane('build', { transcript: () => true }, a.world)
  c.r.restart('dqtfc'); await settle()
  assert.match(c.runs[0].stdin, /⟦node · run-cut⟧[^]*Its task was:\nсделай кнопку/)
  assert.deepEqual([c.launched[0].job.pass, c.launched[0].job.model, c.launched[0].job.lane, c.state().queue.map((j) => j.chat)], ['main', 'opus', 'build', ['k9form']])

  const held = lane('build', { limits: () => limitsOf(90, 50) })
  held.r.submit('dqtfc', order('k9page', U1))
  const back = lane('build', { limits: () => limitsOf(90, 50) }, held.world)
  back.r.restart('dqtfc')
  assert.deepEqual([back.timers.length, back.timers[0].ms, back.r.status('dqtfc').waiting.chat, back.waits.length], [1, 2 * H + 20_000, 'k9page', 0], 'the wait was said before the restart')
})

await t('the builder\'s laws: one build, its copy, the person\'s things from the main folder, the node\'s merge at the end, no deploy; a run of its own in none of them', () => {
  const dir = join(tmp, 'laws')
  mkdirSync(dir, { recursive: true }); writeFileSync(join(dir, 'base.md'), 'THE SOUL\n')
  const { job } = m.jobOf(order('k9page', U1, 'секретное слово'), NOW, 'build')
  const text = readFileSync(m.withLaws(['--append-system-prompt-file', join(dir, 'base.md')], job, join(dir, 'out'))[1], 'utf8')
  assert.ok(text.startsWith('THE SOUL\n\n# You are the builder of ONE build'))
  for (const law of [/brief k9page/, /npm --prefix <the main folder> run/, /npm run builder -- merge/, /never `git add` them/, /\$FRACTERA_BUILD_PORT/, /Never:\*\* another build; a deploy/]) assert.match(text, law)
  assert.ok(!text.includes('{chat}') && !text.includes('секретное') && !text.includes('executor of ONE matter of'))
  assert.deepEqual(m.BUILD_ENV, { CLAUDE_CODE_DISABLE_BACKGROUND_TASKS: '1', BASH_DEFAULT_TIMEOUT_MS: '600000', BASH_MAX_TIMEOUT_MS: '1800000' })
})

await t('behind the wall a build stands in its copy, in a unit of its own; its role, port and longer commands cross; a folder outside the element is refused', () => {
  const root = join(tmp, 'wall')
  mkdirSync(root, { recursive: true }); symlinkSync(join(ROOT, 'lib'), join(root, 'lib'))
  const w = req(join(ROOT, 'lib', 'agent-kit', 'walled-session.cjs'))
  const env = { ...m.BUILD_ENV, FRACTERA_RUN_ROLE: 'build', FRACTERA_BUILD_PORT: '25619', FRACTERA_PASS: 'main', DATA_SECRET: 'never' }
  const go = (more) => w.walledLaunch({ root, id: 'dqtfc', key: 'k', args: ['--model', 'opus'], env, port: 24680, task: 'сделай кнопку', opts: { prefix: ['sudo', '-n'], helper: '/h' }, ...more })
  const a = go({ unit: 'build', inside: '.builder' }).args
  assert.deepEqual(a.slice(0, 8), ['-n', '/h', 'agent', 'dqtfc', '--unit', 'build', '--in', '.builder'])
  for (const kv of ['FRACTERA_RUN_ROLE=build', 'FRACTERA_BUILD_PORT=25619', 'BASH_DEFAULT_TIMEOUT_MS=600000', 'BASH_MAX_TIMEOUT_MS=1800000', 'CLAUDE_CODE_DISABLE_BACKGROUND_TASKS=1']) assert.ok(a.includes(kv), kv)
  assert.ok(!a.some((x) => /never|кнопку/.test(x)), 'negative: no secret of the node, no word of the person in a sudo command line')
  assert.equal(readFileSync(join(root, 'data', 'services', 'dqtfc', 'session', 'task-build.txt'), 'utf8'), 'сделай кнопку')
  assert.equal(go({ unit: 'matter' }).args.includes('--in'), false, 'a matter stands in the element\'s folder')
  assert.throws(() => go({ unit: 'build', inside: '../other' }))
})

await t('Claude Code is known by every name it runs under; nothing else is', async () => {
  const { agentLike } = await import(pathToFileURL(join(ROOT, 'lib', 'agent-kit', 'builder-act.mjs')).href)
  const yes = [{ what: 'claude' }, { what: '2.1.351', exe: '/Users/a/.local/share/claude/versions/2.1.351' }, { what: 'node', exe: '/usr/bin/node', argv: 'node /usr/lib/node_modules/@anthropic-ai/claude-code/cli.js' }, { what: 'MainThread', argv: '/home/fe-x/.local/bin/claude -p' }]
  const no = [{ what: 'node', exe: '/usr/bin/node', argv: 'node /private/tmp/claude-501/s/1/node/.builder/node_modules/.bin/next' }, { what: 'next-server (v16.2.0)' }, { what: 'npm', argv: 'npm run builder' }, { what: 'claude-helper' }]
  assert.deepEqual([yes.map(agentLike), no.map(agentLike)], [yes.map(() => true), no.map(() => false)])
})

await t('the end of a build leaves no process in its copy; the end of a CHECK takes only the check\'s own — the builder and what it runs live on', async () => {
  if (process.platform === 'win32') return
  const b = req(join(ROOT, 'lib', 'agent-kit', 'builder.cjs'))
  const dir = join(tmp, 'el'), copy = join(dir, '.builder')
  mkdirSync(copy, { recursive: true })
  symlinkSync(process.execPath, join(tmp, 'claude'))
  // the native installer's program, as the kernel of macOS names it (✗ 2026-12-17: «2.1.351», never «claude»)
  mkdirSync(join(tmp, 'home', 'claude', 'versions'), { recursive: true }); symlinkSync(process.execPath, join(tmp, 'home', 'claude', 'versions', '2.1.999'))
  const idle = 'setInterval(() => {}, 1000)'
  const out = []
  const start = (bin, code) => { const c = spawn(bin, ['-e', code], { cwd: copy, stdio: 'ignore' }); c.on('exit', () => out.push(c.pid)); return c }
  const agent = start(join(tmp, 'claude'), `require('node:child_process').spawn(${JSON.stringify(process.execPath)}, ['-e', ${JSON.stringify(idle)}], { stdio: 'ignore' }); ${idle}`)
  const native = start(join(tmp, 'home', 'claude', 'versions', '2.1.999'), idle)
  const check = start(process.execPath, idle)
  const beside = spawn(process.execPath, ['-e', idle], { cwd: dir, stdio: 'ignore' })
  try {
    await new Promise((r) => setTimeout(r, 700))
    const one = await b.act(ROOT, dir, 'sweep', { check: true })
    assert.deepEqual([one.ok, one.stopped.length, one.left], [true, 1, []])
    await settle()
    assert.deepEqual(out, [check.pid], 'only the check\'s process went: the agent under any name of Claude Code stays')
    const all = await b.act(ROOT, dir, 'sweep')
    assert.deepEqual([all.stopped.length >= 2, all.left, all.stopped.includes('claude')], [true, [], true])
    await settle()
    assert.ok(out.includes(agent.pid))
    assert.equal(beside.exitCode, null, 'negative: a process of the main folder is nobody\'s leftover')
  } finally { // red must end, not hang: a live child would hold this program and the whole prebuild open
    for (const c of [agent, native, check, beside]) { c.kill('SIGKILL'); c.unref() }
    await b.act(ROOT, dir, 'sweep')
  }
})

await t('983-8: a job that waited is said to start again; a fresh start says nothing — the card of a new build is the order\'s own', async () => {
  const started = []
  const b = lane('build', { onStart: (el, job, was) => started.push([job.chat, was.why]), limits: () => limitsOf(90, 10) })
  const w = b.r.submit('dqtfc', order('k9page', U1)); await settle()
  assert.deepEqual([w.waits?.why, b.waits.map((x) => x.why), started], ['fiveHour', ['fiveHour'], []])
  const c = lane('build', { onStart: (el, job, was) => started.push([job.chat, was.why]) }, b.world); c.r.poke('dqtfc'); await settle()
  assert.deepEqual([c.runs.length, started], [1, [['k9page', 'fiveHour']]])
  const d = lane('build', { onStart: () => started.push('fresh') }); d.r.submit('dqtfc', order('k9form', U2)); await settle()
  assert.equal(started.includes('fresh'), false, 'negative: nobody waited')
})

await t('983-6: the person\'s words reach the build that runs — between its steps, once, in order; another build\'s never; what nobody took becomes its next run', async () => {
  const w = req(join(ROOT, 'lib', 'agent-kit', 'build-words.cjs')), root = join(tmp, 'words'), S1 = m.buildSession(U1), S2 = m.buildSession(U2)
  assert.deepEqual([w.say(root, 'dqtfc', S1, 'нет, красную'), w.say(root, 'dqtfc', S1, 'и рамку'), w.say(root, 'dqtfc', S2, 'чужое')], [true, true, true])
  assert.deepEqual([w.say(root, '../x', S1, 'a'), w.say(root, 'dqtfc', 'nope', 'a'), w.say(root, 'dqtfc', S1, '  ')], [false, false, false], 'negative: a bad element, conversation or nothing said')
  const post = w.answer(root, 'dqtfc', 'post', { session_id: S1 })
  assert.match(post.hookSpecificOutput.additionalContext, /^⟦node · the person said while you build⟧ «нет, красную\n\nи рамку»/)
  assert.equal(w.answer(root, 'dqtfc', 'post', { session_id: S1 }), null, 'taken once')
  w.say(root, 'dqtfc', S1, 'нет, синюю')
  const held = w.answer(root, 'dqtfc', 'stop', { session_id: S1 })
  assert.deepEqual([Object.keys(held).sort(), held.reason.startsWith('⟦node · the person said while you build⟧ «нет, синюю»')], [['decision', 'reason'], true], 'the end is held with words that came')
  assert.equal(w.answer(root, 'dqtfc', 'stop', { session_id: m.buildSession(U3) }), null, 'negative: another build hears nothing')
  assert.equal(w.take(root, 'dqtfc', S2), 'чужое')
  // the hook as Claude Code starts it: stdin in, its answer out, nothing when there is nothing
  const hook = (event, input) => new Promise((done) => { const c = spawn(process.execPath, [join(ROOT, 'lib', 'agent-kit', 'build-words.cjs'), 'bench983words', event], { env: { ...process.env } }); let o = ''; c.stdout.on('data', (d) => { o += d }); c.on('close', (code) => done({ code, o })); c.stdin.end(JSON.stringify(input)) })
  const real = req(join(ROOT, 'lib', 'agent-kit', 'build-words.cjs')).say(ROOT, 'bench983words', S1, 'слово с полки ядра')
  const h1 = await hook('post', { session_id: S1, hook_event_name: 'PostToolUse' }); const h2 = await hook('post', { session_id: S1 }); const h3 = await hook('nonsense', { session_id: S1 })
  rmSync(join(ROOT, 'data', 'services', 'bench983words'), { recursive: true, force: true })
  assert.deepEqual([real, h1.code, JSON.parse(h1.o || '{}').hookSpecificOutput?.additionalContext?.includes('«слово с полки ядра»'), h2.o, h3.o], [true, 0, true, '', ''], 'once; an unknown event says nothing')

  // the runner: words for the run that works are heard, not queued; another build\'s words wait; what is left at the end runs first
  const said = [], left = []
  const b = lane('build', { hear: (el, job, text) => (said.push([job.chat, text]), true), unheard: () => left.shift() ?? null })
  b.r.submit('dqtfc', order('k9page', U1)); await settle()
  assert.deepEqual(b.r.submit('dqtfc', words('k9page', U1, 'нет, красную')), { ok: true, heard: true })
  assert.deepEqual(b.r.submit('dqtfc', words('k9form', U2, 'форма')), { ok: true, queued: 1 }, 'negative: another build\'s words are its own run')
  assert.deepEqual([said, b.state().queue.map((j) => j.chat)], [[['k9page', 'нет, красную']], ['k9form']])
  left.push('и рамку'); b.runs[0].done(); await settle()
  assert.deepEqual([b.runs.length, /и рамку/.test(b.runs[1].stdin), b.state().queue.map((j) => j.chat)], [2, true, ['k9form']], 'the last words go on first, in the same conversation')
  assert.equal(b.runs[1].args.includes('--resume'), true)
  const c = lane('build', { hear: () => true, unheard: () => 'never asked' }); c.r.submit('dqtfc', order('k9page', U1)); await settle()
  c.r.stop('dqtfc'); c.runs[0].end(143); await settle()
  assert.equal(c.runs.length, 1, 'negative: a stopped build keeps its words for its next start, nothing starts by itself')
  const d = lane('build', { hear: () => true }); d.r.submit('dqtfc', order('k9page', U1))
  assert.deepEqual(d.r.submit('dqtfc', words('k9page', U1, 'пока место готовится')), { ok: true, queued: 1 }, 'negative: while its place is made the words wait in the queue')

  // the relay and the bridge: a walled builder hears through the core, the build alone has the hooks
  const relay = req(join(ROOT, 'lib', 'agent-kit', 'hook-relay-run.cjs'))
  assert.deepEqual(relay.planOf('/n', 'build-words', 'el', 'stop'), { script: '/n/lib/agent-kit/build-words.cjs', args: ['el', 'stop'] })
  assert.equal(relay.planOf('/n', 'build-words', 'el', 'rm'), null, 'negative: no other event')
  const relayed = relay.relayHooks({ Stop: [{ hooks: [{ type: 'command', command: '/usr/bin/node', args: ['/n/lib/agent-kit/build-words.cjs', 'el', 'stop'], timeout: 10 }] }] }, { node: '/usr/bin/node', relay: '/n/lib/agent-kit/hook-relay.cjs' })
  assert.deepEqual(relayed.hooks.Stop[0].hooks[0], { type: 'command', timeout: 10, command: '/usr/bin/node', args: ['/n/lib/agent-kit/hook-relay.cjs', 'build-words', 'stop'] })
  const bridge = readFileSync(join(ROOT, 'app', '[lang]', '(architectLayer)', 'architect', 'kits', '_agent-kit', 'core', 'server', 'bridge.cjs'), 'utf8')
  // 993-5 hole 5: the same expression goes on with a matter's own hooks (matter-answer.cjs) — the build's branch is unchanged
  // 993-11-2 (a200425a0): the run's own hooks are `own`; the progress hook of every run (what it does now) joins them, never in their place
  assert.match(bridge, /const own = build \? \{ PostToolUse: \[\{ matcher: '\*', hooks: \[hear\('post'\)\] \}\], Stop: \[\{ hooks: \[hear\('stop'\)\] \}\] \}\s*: to \? \{ PreToolUse: \[\{ matcher: 'Bash', hooks: \[held\('pre'\)\] \}\], Stop: \[\{ hooks: \[held\('stop'\)\] \}\] \} : null/)
  assert.match(bridge, /const runHooks = act \? \{ \.\.\.\(own \?\? \{\}\), PreToolUse: \[\.\.\.\(own\?\.PreToolUse \?\? \[\]\), \{ matcher: '\*', hooks: \[act\] \}\] \} : own\n/, 'the progress hook is added beside the run\x27s own')
  assert.match(bridge, /const to = !build && !walled && job\.why !== 'cover' && /, 'negative: never a build, a walled run or a cover')
})

await t('the conversation is remembered from its first word: a core that dies in the middle goes on in it, told of the cut — and one that had not begun starts anew', async () => {
  const b = lane('build'); b.r.submit('dqtfc', order('k9page', U1)); await settle()
  assert.deepEqual(b.state().ran, {}, 'nothing was said yet'); b.runs[0].init(); assert.deepEqual(b.state().ran, { k9page: m.buildSession(U1) })
  // the core is gone: another process of the same node, the same state on the disk
  const c = lane('build', {}, b.world); c.r.restart('dqtfc'); await settle()
  assert.deepEqual([c.runs[0].args.includes('--resume'), /run-cut/.test(c.runs[0].stdin), /build k9page/.test(c.runs[0].stdin)], [true, true, true])
  const d = lane('build'); d.r.submit('dqtfc', order('k9form', U2)); await settle()
  const e = lane('build', {}, d.world); e.r.restart('dqtfc'); await settle()
  assert.deepEqual([e.runs[0].args.includes('--session-id'), /run-cut/.test(e.runs[0].stdin)], [true, false], 'negative: it had not said a word')
})

await t('the run a dead core left is ended before the same conversation goes on — only while its command line holds that conversation', async () => {
  if (process.platform === 'win32') return
  const idle = 'setInterval(() => {}, 1000)'
  const mine = spawn(process.execPath, ['-e', idle, '--', `--resume=${m.buildSession(U1)}`], { stdio: 'ignore' })
  const stranger = spawn(process.execPath, ['-e', idle, '--', '--resume=99999999-9999-4999-8999-999999999999'], { stdio: 'ignore' })
  try {
    await new Promise((r) => setTimeout(r, 300))
    const b = lane('build', { stale: m.endStale }); b.r.submit('dqtfc', order('k9page', U1)); await settle(); b.runs[0].init()
    const st = b.state(); st.running.pid = mine.pid; writeFileSync(join(b.world.root, 'data', 'services', 'dqtfc', 'builds.json'), JSON.stringify(st))
    const c = lane('build', { stale: m.endStale }, b.world); c.r.restart('dqtfc'); await settle()
    await new Promise((r) => setTimeout(r, 200))
    assert.deepEqual([mine.exitCode !== null || mine.signalCode !== null, c.runs.length], [true, 1], 'the old run is gone, the new one goes on')
    assert.equal(m.endStale(stranger.pid, m.buildSession(U1)), false, 'negative: a process that is not that conversation lives')
    assert.equal(stranger.exitCode, null)
    assert.equal(m.endStale(0, m.buildSession(U1)), false)
  } finally { for (const x of [mine, stranger]) { x.kill('SIGKILL'); x.unref() } }
})

await t('a wrong guess about the conversation is settled by the program\'s own refusal, once: «already in use» — it goes on, «No conversation found» — it begins', async () => {
  const b = lane('build'); b.r.submit('dqtfc', order('k9page', U1)); await settle()
  const say = (run, text) => run.err(text)
  say(b.runs[0], 'Error: Session ID 6f593234-5506-5962-a9a8-b2cb19634dfd is already in use.\n'); b.runs[0].end(1); await settle()
  assert.deepEqual([b.runs.length, b.runs[1].args.includes('--resume'), b.ended.length, b.acts], [2, true, 0, ['take k9page']], 'the same slot, the same place')
  b.runs[1].done(); await settle(); assert.deepEqual([b.ended[0].code, b.ended[0].resume, b.r.status('dqtfc').running], [0, true, null])
  const c = lane('build', { transcript: () => true }); c.r.submit('dqtfc', order('k9form', U2)); await settle()
  say(c.runs[0], 'No conversation found with session ID: x\n'); c.runs[0].end(1); await settle(); assert.equal(c.runs[1].args.includes('--session-id'), true)
  say(c.runs[1], 'Error: Session ID x is already in use.\n'); c.runs[1].end(1); await settle(); assert.deepEqual([c.runs.length, c.ended[0].code], [2, 1], 'negative: once — never round and round')
  const d = lane('build'); d.r.submit('dqtfc', order('k9page', U3)); await settle(); say(d.runs[0], 'not logged in\n'); d.runs[0].end(1); await settle(); assert.deepEqual([d.runs.length, d.ended.length], [1, 1], 'negative: another refusal is an end')
})

await t('the folder of a conversation as Claude Code names it: a dot, an underscore, a space, letters that are not Latin, a name past 200 signs', () => {
  const f = req(join(ROOT, 'lib', 'agent-kit', 'claude-folder.cjs')), home = join(tmp, 'claude-home')
  assert.equal(f.nameOf('/srv/node_1/WEB4-ITEMS/user/el/.builder'), '-srv-node-1-WEB4-ITEMS-user-el--builder')
  assert.equal(f.nameOf('C:\\Users\\Иван П\\node'), 'C--Users--------node')
  const long = `/${'long'.repeat(60)}/el`, dir = join(home, 'projects', `${f.nameOf(long)}-annwf6`); mkdirSync(dir, { recursive: true }); writeFileSync(join(dir, `${U1}.jsonl`), '')
  const { conversationFile } = req(join(ROOT, 'lib', 'agent-kit', 'resume.cjs'))
  assert.equal(conversationFile(long, U1, home), join(dir, `${U1}.jsonl`)); assert.equal(conversationFile(long, U2, home), null); assert.equal(conversationFile('/srv/x', U1, home), null)
})

await t('the bridge: a build stands in its copy with its own laws, place, sweep and checks; an element without the builder is refused in words; a landing pushes commits only', () => {
  const bridge = readFileSync(join(ROOT, 'app', '[lang]', '(architectLayer)', 'architect', 'kits', '_agent-kit', 'core', 'server', 'bridge.cjs'), 'utf8')
  const part = bridge.slice(bridge.indexOf('function runLaunch('), bridge.indexOf('// ── ПРОХОДЫ: ОЧЕРЕДЬ'))
  for (const line of [/const cwd = build \? ctx\?\.copy : dir/, /laneRunner\('build', \{\n  prepare: buildPlace, after: buildSwept,/, /builder\(\)\.knows\(serviceDir\(element\)\) \? buildRunner\(\)\.submit/, /'--no-commit'/, /onEnd: runFreed/, /FRACTERA_RUN_ROLE: build \? 'build' : 'matter'/]) assert.match(part, line)
  assert.match(bridge, /FRACTERA_RUN_ROLE: 'chat'/)
  // 983-8: the person hears a wait, a start again and a start that never was — by the element's own command
  assert.match(part, /onWait: \(element, job, w\) => tellBuild\(element, \{ chat: job\.chat, what: 'waits', why: w\.why, until: w\.until \}\)/)
  assert.match(part, /if \(ended\.failed\) tellBuild\(element, \{ chat: ended\.chat, what: 'failed'/)
  assert.match(part, /onEnd: \(element, ended\) => \{ runFreed\(\);/, 'whoever waits for memory still tries when a build ends')
  const b = req(join(ROOT, 'lib', 'agent-kit', 'builder.cjs'))
  const note = b.noteOf('/el', { copy: '/el/.builder', branch: 'build/k9page', conflict: ['a.ts'], left: ['x.png'] }, 25619)
  assert.match(note, /\/el\/\.builder \(branch build\/k9page\)\. THE MAIN FOLDER: \/el — [^]*npm --prefix \/el run[^]*Your port: 25619\.\n[^]*a\.ts — resolve[^]*\n[^]*x\.png\.$/)
  assert.equal(b.knows(join(tmp, 'el')), false)
})

rmSync(tmp, { recursive: true, force: true })
console.log(`===BUILD_LANE_TEST=== ${passed} passed${process.exitCode ? ', FAILED' : ''}`)
