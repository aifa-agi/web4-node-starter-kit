// THE PROGRAM THAT KEEPS A BUILDER'S COPY, run AS THE ELEMENT (node step 983): `node builder-act.mjs <act> '<json>'` → its last line is
// `===BUILDER_ACT=== {"ok":…}`. Started by the core only (`builder.cjs`), behind a server's wall as fe-<id> through the helper's `run`.
//   take · status · drop — the copy (`builder-copy.mjs`)      ready · land — the merge (`builder-merge.mjs`)
//   sweep — every process that still works in the copy is stopped and named: a `next dev` forgotten by a run outlives it, writes into the folder
//           and holds its port (✗ 2026-12-17: one wrote into an element's moved folder, and no element came back after a core build)
import { readdirSync, readFileSync, readlinkSync, realpathSync } from 'node:fs'
import { join, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { COPY, Stop, drop, run, status, take } from './builder-copy.mjs'
import { land, ready } from './builder-merge.mjs'

const MARK = '===BUILDER_ACT=== '
const wait = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms)

/** This user's processes whose working folder is the copy or inside it: `{ pid, what, exe, argv }` — its name, the program it runs, its first
 *  two words. Windows tells nobody a process's folder — none. */
export function workingIn(folder) {
  let real
  try { real = realpathSync(folder) } catch { return [] }
  const inside = (p) => p === real || p.startsWith(real + sep)
  const out = []
  if (process.platform === 'linux') {
    for (const pid of readdirSync('/proc').filter((n) => /^\d+$/.test(n))) {
      try {
        if (!inside(readlinkSync(`/proc/${pid}/cwd`).replace(/ \(deleted\)$/, ''))) continue
        const p = { pid: Number(pid), what: readFileSync(`/proc/${pid}/comm`, 'utf8').trim() }
        try { p.exe = readlinkSync(`/proc/${pid}/exe`) } catch { /* gone */ }
        try { p.argv = readFileSync(`/proc/${pid}/cmdline`, 'utf8').split('\0').slice(0, 2).join(' ') } catch { /* gone */ }
        out.push(p)
      } catch { /* another user's, or gone */ }
    }
  } else if (process.platform === 'darwin') {
    let pid = 0
    for (const l of run('lsof', ['-a', '-d', 'cwd', '-u', String(process.getuid()), '-Fpn']).out.split('\n')) {
      if (l[0] === 'p') pid = Number(l.slice(1))
      else if (l[0] === 'n' && inside(l.slice(1))) {
        const exe = run('ps', ['-o', 'comm=', '-p', String(pid)]).out.trim()
        out.push({ pid, what: exe.split('/').pop(), exe, argv: run('ps', ['-o', 'args=', '-p', String(pid)]).out.trim().split(/\s+/).slice(0, 2).join(' ') })
      }
    }
  }
  return out.filter((p) => p.pid !== process.pid)
}
const alive = (pid) => { try { process.kill(pid, 0); return true } catch (e) { return e?.code === 'EPERM' } }

/**
 * Claude Code, however it was started (✗ the bench of 2026-12-17: the kernel of macOS names it by its version, «2.1.351»): the program `claude`,
 * the native installer's `…/claude/versions/<version>`, or npm's package run by node.
 */
const AGENT = /(^|[\s/\\])claude(\s|$)|[/\\]claude[/\\]versions[/\\][^/\\\s]+|@anthropic-ai[/\\]claude-code[/\\]/
export const agentLike = (p) => AGENT.test(`${p.what ?? ''} ${p.exe ?? ''} ${p.argv ?? ''}`)

/** Without the builder's own session and what it started: a check that ends (its time is up, «stop») takes away only its own processes —
 *  the core started them, so no `claude` of the copy stands above them. */
function withoutAgent(found) {
  const by = new Map(found.map((p) => [p.pid, agentLike(p)]))
  const parent = (pid) => {
    if (process.platform !== 'linux') return Number(run('ps', ['-o', 'ppid=', '-p', String(pid)]).out.trim()) || 0
    try { return Number(/^PPid:\s*(\d+)/m.exec(readFileSync(`/proc/${pid}/status`, 'utf8'))?.[1]) || 0 } catch { return 0 }
  }
  const agents = (pid, depth = 0) => by.has(pid) && depth < 40 && (by.get(pid) || agents(parent(pid), depth + 1))
  return found.filter((p) => !agents(p.pid))
}

export function sweep({ dir, check = false }) {
  const copy = join(dir, COPY), stopped = []
  const send = (list, signal) => { for (const p of list) try { process.kill(p.pid, signal) } catch { /* gone */ } }
  // a server that is being stopped may still bear a worker: looked at again until nobody is there (✗ the bench of 2026-12-17: one was missed)
  for (let round = 0; round < 6; round++) {
    const found = check ? withoutAgent(workingIn(copy)) : workingIn(copy)
    if (!found.length) return { ok: true, stopped, left: [] }
    stopped.push(...found.map((p) => p.what))
    send(found, round < 2 ? 'SIGTERM' : 'SIGKILL')
    for (let i = 0; i < 15 && found.some((p) => alive(p.pid)); i++) wait(200)
    send(found.filter((p) => alive(p.pid)), 'SIGKILL')
    wait(200)
  }
  return { ok: true, stopped, left: (check ? withoutAgent(workingIn(copy)) : workingIn(copy)).map((p) => `${p.what} ${p.pid}`) }
}

/** 983-4: the place of a build is made clean first — what a stopped core left working in the copy (its `claude`, a check) belongs to nobody now. */
function takeClean(input) {
  const s = sweep({ dir: input.dir })
  const r = take(input)
  return s.stopped.length ? { ...r, swept: s.stopped } : r
}
const ACTS = { take: takeClean, status, drop, ready, land, sweep }
// a program when it is started, a module when a test reads `agentLike`
if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  const [act, input] = process.argv.slice(2)
  let answer
  try { answer = Object.hasOwn(ACTS, act ?? '') ? ACTS[act](JSON.parse(input ?? '{}')) : { ok: false, reason: 'no-such-act', detail: `acts: ${Object.keys(ACTS).join(', ')}` } } catch (e) {
    answer = e instanceof Stop ? { ok: false, reason: e.reason, ...(e.detail ? { detail: e.detail } : {}), ...e.more } : { ok: false, reason: 'error', detail: String(e?.message ?? e).slice(-400) }
  }
  console.log(`${MARK}${JSON.stringify(answer)}`)
}
