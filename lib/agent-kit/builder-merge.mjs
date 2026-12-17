// A FINISHED COPY INTO THE MAIN FOLDER — OR THE MAIN FOLDER UNTOUCHED (node step 983-3). Two acts of the element's program, between them the
// node's own check (`builder.cjs`: the copy's whole prebuild and `next build`):
//   ready   nothing unsaved in the copy, the main folder's work in the branch, the settings this build changed — in git; → the commit to check
//   land    that commit becomes the main folder's HEAD by a fast-forward, or a reason
// 🔒 A FAST-FORWARD ONLY: what was checked is what lands. Came new CODE into the main folder during the check — it goes into the branch and the
// check runs again (`again`); came only working data (a Mini App item, a document, the passport) — no check needs it, it lands at once.
// 🔒 THE LIVE FILES ARE NEVER RESET, NOT FOR A MOMENT: a settings file, the passport, a build's `tsconfig.json` with the node's unsaved values
// stand in a fast-forward's way. git is told that its index already holds the incoming version («keep index», git-read-tree, two-tree merge, cases
// 18–19 — measured 2026-12-17), moves HEAD and leaves the file alone; then the merged text replaces it by one rename.
import { existsSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { machineArgs } from '../deploy/git-identity.mjs'
import records from '../deploy/node-records.cjs'
import nodeWrites from '../web4-items/node-writes.cjs'
import { COPY, SETTINGS, Stop, again, branchOf, bring, contains, git, inProgress, json, laySettings, liftSettings, line, liveSettings, mergeSetting, must, ours, read, readState, same, settle, statusOf, unmerged, writeState } from './builder-copy.mjs'

/** Working data of the main folder: it changes while a build is checked, and no check of the code needs to run again for it. */
const DATA = [/^development-docs\//, /\/tg\/_projects\/(.+\/)?items\.json$/, /^OWN-SERVICE-PROPS\//, /^OWN-SERVICE-PROPS\.json$/]
const BUILD_OWNED = /(^|\/)(tsconfig\.json|next-env\.d\.ts)$/
const changed = (dir, from, to) => must(dir, ['diff', '--name-only', '--no-renames', '-z', from, to], 'diff').split('\0').filter(Boolean)
const blobOf = (dir, rev, path) => { const m = /^(\d+) blob ([0-9a-f]+)\t/.exec(line(dir, ['ls-tree', rev, '--', path])); return m ? { mode: m[1], id: m[2] } : null }
const textOf = (dir, rev, path) => { const r = git(dir, ['show', `${rev}:${path}`]); return r.ok ? r.out : null }
const write = (file, text) => { const tmp = `${file}.${process.pid}.tmp`; writeFileSync(tmp, text); renameSync(tmp, file) }

function copyOfBuild(dir, build) {
  const copy = join(dir, COPY)
  if (existsSync(copy) && ours(dir, copy)) again(copy, readState(copy), build)
  if (!existsSync(copy) || !ours(dir, copy) || branchOf(copy) !== `build/${build}`) throw new Stop('not-this-build', branchOf(copy) || 'no copy')
  return copy
}
/** Before the check. → { tip, head, files } (no files — the main folder holds everything of this build already) — or why not, with the files. */
export function ready({ dir, build }) {
  const copy = copyOfBuild(dir, build)
  const open = unmerged(copy)
  if (open.length) throw new Stop('conflict', '', { files: open })
  const unsaved = statusOf(copy).map((e) => e.path)
  if (unsaved.length || inProgress(copy)) throw new Stop('dirty-copy', inProgress(copy) ?? '', { files: unsaved.slice(0, 40) })
  if (inProgress(dir)) throw new Stop('main-busy', `${inProgress(dir)} in the main folder`)
  const settled = settle(dir, `before the merge of the build ${build}`)
  const head = line(dir, ['rev-parse', 'HEAD']), st = readState(copy)
  const conflict = bring(dir, copy, st, build, head)
  if (conflict.length) throw new Stop('conflict', '', { files: conflict })
  // the settings THIS build changed go into git: the committed text plus its own keys — never the live values of others
  const { live } = st.builds[build]
  const staged = []
  for (const f of SETTINGS) {
    const own = read(join(copy, f)), committed = textOf(copy, 'HEAD', f)
    if (own === null || committed === null || same(json(own), json(live[f]))) continue
    const next = mergeSetting(live[f], own, committed)
    if (same(json(next), json(committed))) continue
    const id = must(copy, ['hash-object', '-w', '--stdin'], 'settings', next).trim()
    must(copy, ['update-index', '--no-skip-worktree', '--', f], 'settings')
    must(copy, ['update-index', '--cacheinfo', `100644,${id},${f}`], 'settings')
    staged.push(f)
  }
  if (staged.length) {
    must(copy, [...machineArgs(), 'commit', '--quiet', '--no-verify', '-m', 'node: the settings this build changed'], 'settings')
    for (const f of staged) must(copy, ['update-index', '--skip-worktree', '--', f], 'settings')
  }
  const tip = line(copy, ['rev-parse', 'HEAD'])
  return { ok: true, tip, head, settled: settled.commit, files: changed(copy, head, tip).length }
}

/** After a green check of `tip`. → { commit, files, deps } | { again: true } — the main folder got new code, check once more. */
export function land({ dir, build, tip }) {
  const copy = copyOfBuild(dir, build), st = readState(copy)
  // what the prebuild itself generated belongs to the commit it checked
  if (statusOf(copy).length) {
    if (line(copy, ['rev-parse', 'HEAD']) !== tip) throw new Stop('moved')
    must(copy, ['add', '-A'], 'land')
    must(copy, [...machineArgs(), 'commit', '--quiet', '--no-verify', '-m', 'node: what the checks of this build generated'], 'land')
  } else if (line(copy, ['rev-parse', 'HEAD']) !== tip) throw new Stop('moved')
  if (inProgress(dir)) throw new Stop('main-busy', `${inProgress(dir)} in the main folder`)

  const round = () => {
    const head = line(dir, ['rev-parse', 'HEAD']), to = line(copy, ['rev-parse', 'HEAD'])
    if (!contains(copy, head)) return { moved: head }
    const incoming = new Set(changed(dir, head, to))
    const special = [], inWay = []
    for (const { xy, path } of statusOf(dir)) {
      if (!incoming.has(path)) continue
      if (xy === '??') { if (read(join(dir, path)) === textOf(dir, to, path)) rmSync(join(dir, path)); else inWay.push(path); continue }
      const kept = SETTINGS.includes(path) || BUILD_OWNED.test(path) || nodeWrites.PASSPORT_PATHS.has(path)
      if (kept && blobOf(dir, to, path)) special.push(path); else inWay.push(path)
    }
    return { head, to, incoming, special, inWay }
  }
  let r = round()
  // the main folder moved on, or its unsaved files stand where the build writes: both into the branch first
  if (r.moved || r.inWay.length) {
    const before = r.head ?? line(dir, ['merge-base', 'HEAD', line(copy, ['rev-parse', 'HEAD'])])
    const left = settle(dir, `before the merge of the build ${build}`).left
    const head = line(dir, ['rev-parse', 'HEAD'])
    const conflict = bring(dir, copy, st, build, head)
    if (conflict.length) throw new Stop('conflict', '', { files: conflict })
    if (changed(dir, before, head).some((f) => !DATA.some((re) => re.test(f)) && !SETTINGS.includes(f))) return { ok: true, again: true }
    r = round()
    if (r.moved) return { ok: true, again: true }
    if (r.inWay.length) throw new Stop('main-unsaved', '', { files: r.inWay, left })
  }
  const passports = r.special.filter((p) => nodeWrites.PASSPORT_PATHS.has(p)).map((p) => ({ p, now: read(join(dir, p)), base: textOf(dir, r.head, p) }))
  for (const p of r.special) {
    const b = blobOf(dir, r.to, p)
    must(dir, ['update-index', '--cacheinfo', `${b.mode},${b.id},${p}`], 'land')
  }
  const ff = git(dir, ['merge', '--quiet', '--ff-only', r.to])
  if (!ff.ok) { for (const p of r.special) git(dir, ['reset', '--quiet', '--', p]); throw new Stop('land', ff.err || ff.out) }
  // the live texts: what changed live meanwhile, then this build's own change
  const own = liftSettings(copy, st, build), was = st.builds[build]?.live ?? {}
  for (const [f, now] of Object.entries(liveSettings(dir))) { const next = mergeSetting(was[f], now, own[f]); if (!same(json(next), json(now))) write(join(dir, f), next) }
  for (const { p, now, base } of passports) { const next = mergePassport(base, now, textOf(dir, 'HEAD', p)); if (next !== null) write(join(dir, p), next) }
  // the branch has served; the copy stands on the main folder's commit with the live settings, ready for the next build
  delete st.builds[build]
  st.landed = { build, live: liveSettings(dir) }
  writeState(copy, st)
  git(copy, ['switch', '--quiet', '--detach'])
  git(dir, ['branch', '--quiet', '-D', `build/${build}`])
  laySettings(copy, st.landed.live)
  return { ok: true, commit: line(dir, ['rev-parse', 'HEAD']), from: r.head, files: [...r.incoming].slice(0, 200), deps: r.incoming.has('package-lock.json') }
}

/** The landed passport with the fields only the node writes as they stood live. */
export function mergePassport(base, now, landed) {
  const b = json(base ?? ''), n = json(now ?? ''), l = json(landed ?? '')
  return b && n && l ? `${JSON.stringify(records.merge3(b, n, l), null, 2)}\n` : null
}
