// THE BUILDER, THE CORE'S SIDE (node step 983). The copy of an element's code is kept by a program of its own, `builder-act.mjs`: here it is
// started AS THE ELEMENT (behind the wall of a server — the helper's `run`, as fe-<id>; at home — a child of the core) and its one answer read.
// Nothing here holds the core up: a first copy takes half a minute, an `npm ci` in it minutes.
// 🔒 Only ids, a folder and a port go into its arguments: sudo writes its command lines into the system's journal.
'use strict'
const { execFile } = require('node:child_process')
const path = require('node:path')

const COPY = '.builder'
const MARK = '===BUILDER_ACT=== '
const programOf = (root) => path.join(root, 'lib', 'agent-kit', 'builder-act.mjs')
const copyOf = (dir) => path.join(dir, COPY)

/** The machine's environment, never the core's own: Next's marks would make the element's tools skip its `.env.local` (446-1). */
function cleanEnv(env = process.env) {
  const out = {}
  for (const [k, v] of Object.entries(env)) if (!/^(__NEXT|NEXT_|WEB4_|AGI_|FRACTERA_)/.test(k) && !['PORT', 'HOSTNAME', 'NODE_ENV', 'ELEMENT_DIR'].includes(k)) out[k] = v
  return out
}

/**
 * One act of the copy — `take { build, port }`, `ready { build }`, `land { build, tip }`, `sweep`, `status`, `drop` — as the element whose
 * folder is `dir`.
 * @returns {Promise<{ ok: boolean, reason?: string, detail?: string }>}
 */
function act(root, dir, verb, input = {}, { timeout = 20 * 60_000, wall = require('../hosting/element-wall.cjs'), wallOpts = {} } = {}) {
  const c = wall.asElement(root, dir, process.execPath, [programOf(root), verb, JSON.stringify({ ...input, dir })], {}, wallOpts)
  return new Promise((resolve) => {
    execFile(c.cmd, c.args, { cwd: dir, env: cleanEnv(), timeout, maxBuffer: 32 * 1024 * 1024, windowsHide: true, encoding: 'utf8' }, (err, stdout, stderr) => {
      const line = String(stdout ?? '').split('\n').reverse().find((l) => l.startsWith(MARK))
      if (line) { try { return resolve(JSON.parse(line.slice(MARK.length))) } catch { /* said below */ } }
      resolve({ ok: false, reason: err?.killed ? 'timeout' : 'program', detail: (String(stderr ?? '').trim() || err?.message || 'it said nothing').slice(-400) })
    })
  })
}

/**
 * 983-8: the element hears what became of its build while nobody of it runs — it waits (the account's limit, the machine's memory), it started
 * again, it never began: ITS OWN command (`npm run builder -- told`, the template's) edits the build's card for its person. Started AS the element
 * — the core's code speaks only to the element's own code; an element without that command hears nothing (`no-command`).
 * @param {{ chat: string, what: 'waits' | 'started' | 'failed', why?: string, until?: number | null }} input
 */
function tell(root, dir, input, { timeout = 60_000, wall = require('../hosting/element-wall.cjs'), wallOpts = {} } = {}) {
  const script = dir ? path.join(dir, 'scripts', 'builder.mjs') : ''
  if (!script || !require('node:fs').existsSync(script)) return Promise.resolve({ ok: false, reason: 'no-command' })
  const say = { chat: String(input.chat ?? '').slice(0, 64), what: input.what, ...(input.why ? { why: String(input.why).slice(0, 60) } : {}), ...(input.until ? { until: Number(input.until) } : {}) }
  const c = wall.asElement(root, dir, process.execPath, [script, 'told', JSON.stringify(say)], {}, wallOpts)
  return new Promise((resolve) => {
    execFile(c.cmd, c.args, { cwd: dir, env: cleanEnv(), timeout, maxBuffer: 1024 * 1024, windowsHide: true, encoding: 'utf8' }, (err, stdout, stderr) => {
      const line = String(stdout ?? '').split('\n').reverse().find((l) => l.startsWith('===BUILD_TOLD'))
      resolve(line ? { ok: line.startsWith('===BUILD_TOLD==='), said: line } : { ok: false, reason: err?.killed ? 'timeout' : 'program', detail: (String(stderr ?? '').trim() || err?.message || 'it said nothing').slice(-300) })
    })
  })
}

/** The end of a build's task: its place this time (`r` — the answer of `take`). The port and the folders may change between two runs, so they
 *  stand here and never in its laws (`builder.md`). */
function noteOf(dir, r, port) {
  const out = [`⟦node · your copy⟧ Your copy of the code: ${r.copy} (branch ${r.branch}). THE MAIN FOLDER: ${dir} — the person's commands run as \`npm --prefix ${dir} run …\`. Your port: ${port}.`]
  if (r.conflict?.length) out.push(`New code of the main folder meets yours in: ${r.conflict.join(', ')} — resolve and commit that first.`)
  if (r.left?.length) out.push(`Lies in the main folder outside git, so it is not in your copy: ${r.left.slice(0, 12).join(', ')}.`)
  return out.join('\n')
}

/** Does this element know the builder (its template's part)? Without it everything works as before (D8). */
const knows = (dir) => Boolean(dir && require('node:fs').existsSync(path.join(dir, 'lib', 'matters', 'builder.mjs')))

module.exports = { COPY, copyOf, cleanEnv, act, tell, noteOf, knows }
