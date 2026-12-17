// THE NODE CHECKS A FINISHED COPY AND LANDS IT (node step 983-3). Roma, 2026-12-17 (Telegram 2004, 2006): the builder works in its own copy of
// the code; ready and checked — it is merged into the main folder. The builder never writes the main folder: it asks («merge»), the node does:
//   ready      nothing unsaved, the main folder's work in the branch (`builder-merge.mjs`, as the element)
//   prebuild   the copy's WHOLE prebuild, then
//   build      `next build` — the prebuild checks no types and prerenders nothing: a commit could pass it and fail at «разверни»
//   land       a fast-forward of the main folder; new code came meanwhile — once more, three rounds at most
// Red — the main folder is as it was and the answer holds the guard's own lines: they are the builder's next thing to fix.
// 🔒 LANDED IS NOT LIVE: the deploy stays the person's word. 🔒 ONE NEXT BUILD AT A TIME on this machine where it can be helped: the check waits for a
// deploy in progress, and nothing lands in an element while its own deploy or preview reads the folder.
// The answer is asked for again and again by the element's `npm run builder -- merge` (GET of the door): a check takes minutes.
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const { spawn: spawnChild } = require('node:child_process')
const { causeOf } = require('../deploy/build-failure.cjs')
const builder = require('./builder.cjs')

const ROUNDS = 3
const WAIT_MS = 30 * 60_000 // for somebody's deploy
const STEP_MS = 30 * 60_000 // one check: a slow server builds in minutes
// eslint-disable-next-line no-control-regex
const plain = (text) => String(text).replace(/\x1b\[[0-9;?]*[ -/]*[@-~]/g, '')

/** What a red check says, without its whole log: the lines of the guards and of the compiler, then its last ones. */
function wordsOf(text, { max = 40 } = {}) {
  const lines = plain(text).split(/\r?\n/).filter((l) => l.trim())
  const at = lines.findIndex((l) => /Failed to compile|Type error:|Build error occurred|Error occurred prerendering/.test(l))
  const told = at >= 0 ? lines.slice(at, at + 25) : lines.filter((l) => /^\s*(✗|✖|·\s*✗)|===\w*(FAIL|RED)\w*===|\berror TS\d+|AssertionError|^\s*(Error|TypeError|SyntaxError|ReferenceError)\b/.test(l))
  const tail = lines.slice(-12).filter((l) => !told.includes(l))
  return [...told.slice(0, max - tail.length), ...tail].map((l) => (l.length > 300 ? `${l.slice(0, 299)}…` : l))
}

/**
 * The checker of a node: `merge(element, build)` starts or tells that it goes on, `status(element)` says the stage or the answer, `stop(element)`
 * ends it. Its hands are given: `dirOf(element)`, `act` (the element's program), `spawn`, `deploying(element)` → the word of what holds the
 * folder or null, `landed(element, answer)` — after a landing (the push to GitHub).
 */
function createChecker({ root, dirOf, act = builder.act, spawn = spawnChild, wall = null, wallOpts = {}, deploying = () => null, landed = () => {}, now = () => Date.now(), pause = 5000, log = (s) => console.log(s) }) {
  const live = new Map()
  const theWall = () => wall ?? require('../hosting/element-wall.cjs')

  /** One command in the copy, as the element, its words into the log file of the element's data folder. → { rc, out } */
  function step(rec, args) {
    const polite = process.platform === 'win32' ? ['npm', args] : ['nice', ['-n', '10', 'npm', ...args]]
    const c = theWall().asElement(root, rec.copy, polite[0], polite[1], {}, wallOpts)
    return new Promise((resolve) => {
      let out = ''
      const child = spawn(c.cmd, c.args, { cwd: rec.copy, env: builder.cleanEnv(), stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true, shell: process.platform === 'win32' })
      rec.child = child
      const timer = setTimeout(() => { rec.timeout = true; void act(root, rec.dir, 'sweep', { check: true }); child.kill?.() }, STEP_MS)
      timer.unref?.()
      const take = (d) => { out += String(d); try { fs.appendFileSync(rec.log, d) } catch { /* the answer does not hang on a log */ } }
      child.stdout?.on('data', take)
      child.stderr?.on('data', take)
      child.on('error', (e) => take(`\n${e.message}\n`))
      child.on('close', (code) => { clearTimeout(timer); rec.child = null; resolve({ rc: code ?? 1, out }) })
    })
  }

  async function waited(rec) {
    const t0 = now()
    for (let who = deploying(rec.element); who; who = deploying(rec.element)) {
      if (rec.stopped) return false
      rec.stage = `waiting: ${who}`
      if (now() - t0 > WAIT_MS) return false
      await new Promise((r) => setTimeout(r, pause))
    }
    return true
  }

  async function go(rec) {
    const { element, build, dir } = rec
    for (let round = 1; round <= ROUNDS; round++) {
      rec.round = round
      rec.stage = 'ready'
      const r = await act(root, dir, 'ready', { build })
      if (!r.ok) return r
      // asked again after a landing (its command was cut by a time limit): there is nothing new, and minutes of checks would say the same
      if (r.files === 0 && r.tip === r.head) return { ok: true, already: true, commit: r.head }
      fs.mkdirSync(path.dirname(rec.log), { recursive: true })
      fs.writeFileSync(rec.log, `▶ ${new Date(now()).toISOString()} — the check of ${build}, round ${round}, commit ${r.tip}\n`)
      if (!(await waited(rec))) return { ok: false, reason: rec.stopped ? 'stopped' : 'deploy-in-progress' }
      for (const [stage, args] of [['prebuild', ['run', 'prebuild']], ['build', ['run', 'build', '--ignore-scripts']]]) {
        rec.stage = stage
        let s = await step(rec, args)
        let cause = s.rc === 0 ? null : causeOf(s.out)
        // a passing cause (the machine's memory, the network) — once more, by itself; everything else is the builder's
        if (cause?.passing && !rec.stopped && !rec.timeout) { log(`[builder] ${element}: ${stage} — ${cause.kind}, once more`); s = await step(rec, args); cause = s.rc === 0 ? null : causeOf(s.out) }
        if (rec.stopped) return { ok: false, reason: 'stopped' }
        if (s.rc !== 0) return { ok: false, reason: rec.timeout ? `${stage}-timeout` : `${stage}-red`, cause: cause?.kind ?? null, lines: wordsOf(s.out), log: rec.log }
      }
      if (!(await waited(rec))) return { ok: false, reason: rec.stopped ? 'stopped' : 'deploy-in-progress' }
      rec.stage = 'land'
      const l = await act(root, dir, 'land', { build, tip: r.tip })
      if (!l.ok || !l.again) return l
      log(`[builder] ${element}: new code came into the main folder during the check — round ${round + 1}`)
    }
    return { ok: false, reason: 'main-keeps-moving' }
  }

  function merge(element, build) {
    const on = live.get(element)
    if (on && !on.answer) return on.build === build ? status(element) : { ok: false, reason: 'another-merge', build: on.build }
    const dir = dirOf(element)
    if (!dir) return { ok: false, reason: 'no-agent-dir' }
    const rec = { element, build, dir, copy: builder.copyOf(dir), log: path.join(root, 'data', 'services', element, 'builder', 'check.log'), stage: 'ready', startedAt: now(), answer: null, child: null }
    live.set(element, rec)
    log(`[builder] ${element}: the check of ${build} started`)
    go(rec).catch((e) => ({ ok: false, reason: 'error', detail: String(e?.message ?? e).slice(-400) })).then((answer) => {
      rec.answer = { ...answer, seconds: Math.round((now() - rec.startedAt) / 1000) }
      log(`[builder] ${element}: the check of ${build} — ${answer.ok ? `landed ${String(answer.commit).slice(0, 7)}` : answer.reason} (${rec.answer.seconds} s)`)
      if (answer.ok && !answer.already) try { landed(element, rec.answer) } catch { /* the caller's hand */ }
    })
    return status(element)
  }

  /** The stage, or the answer of the last check of this element (kept until the next one). */
  function status(element) {
    const rec = live.get(element)
    if (!rec) return { ok: true, state: 'none' }
    return rec.answer ? { ...rec.answer, state: 'done', build: rec.build } : { ok: true, state: 'running', build: rec.build, stage: rec.stage, round: rec.round ?? 1, seconds: Math.round((now() - rec.startedAt) / 1000) }
  }

  /** The person stopped the build: the check ends, its processes are swept from the copy; the main folder was not touched. */
  async function stop(element) {
    const rec = live.get(element)
    if (!rec || rec.answer) return false
    rec.stopped = true
    await act(root, rec.dir, 'sweep', { check: true })
    try { rec.child?.kill?.() } catch { /* gone */ }
    return true
  }

  return { merge, status, stop, busy: (element) => Boolean(live.get(element) && !live.get(element).answer) }
}

module.exports = { createChecker, wordsOf, ROUNDS }
