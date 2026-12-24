// BACK TO AN EARLIER VERSION OF AN ELEMENT — BY A NEW COMMIT, ONE PLACE FOR EVERYBODY (node step 1008-2; born in 322). The owner, 2026-10-04: «откат
// новым коммитом», «Сохранить и откатить». Who comes here: a version chosen on the element's page or in its Mini App and the version that was live
// before — «Вернуть» of the deployments board, the Pult's window, an element's own «откати» (`element-rollback.ts` in the core's process); the
// machine's command when the sign-in is broken (`scripts/deploy-rollback.mjs`). The build is the caller's.
//
// 🔒 HISTORY IS NEVER REWRITTEN: the files of the chosen version lie down as a NEW commit; what stood unsaved is committed before it by the node's one
// rule (`settle`: never a key, never a big file), so any version, the one left behind too, comes back the same way.
// 🔒 ONLY THE CODE GOES BACK (1008-2, ✗ read in 322's code: the whole tree went back). What the node writes and what people and the agent write while
// the element runs stays as it is NOW: the three settings, the person's bots in the passport, the items they added to a direction, the agent's
// records and the product quiz (`node-writes.cjs`). A direction the old version does not know goes with its items — they stay in the history.
// 🔒 THE PASSPORT IS NEVER RESET, NOT FOR A MOMENT: the element reads it on every request — git's index takes the old text, the file is replaced once,
// by one rename, with the node's own fields already in it.
import { renameSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Stop, contains, git, inProgress, line, must, read, settle } from '../agent-kit/builder-copy.mjs'
import { machineArgs } from '../deploy/git-identity.mjs'
import code from '../deploy/element-code.cjs'
import nodeWrites from './node-writes.cjs'

const SUBJECT_MAX = 90
const write = (file, text) => { const tmp = `${file}.${process.pid}.tmp`; writeFileSync(tmp, text); renameSync(tmp, file) }

/** Lay the code of `to` over the folder that stands on `from`: the index and the files, without a commit. */
function lay(dir, to, from) {
  const names = (rev) => new Set(must(dir, ['ls-tree', '-r', '-z', '--name-only', rev], 'read').split('\0').filter(Boolean))
  const here = names(from), there = names(to)
  const passports = [...nodeWrites.PASSPORT_PATHS]
  const stay = [...here].filter((p) => nodeWrites.ITEMS.test(p) && there.has(p))
  must(dir, ['--no-literal-pathspecs', 'restore', `--source=${to}`, '--staged', '--worktree', '--', '.', ...nodeWrites.KEPT_ON_RETURN, ...[...stay, ...passports].map((p) => `:(exclude,literal)${p}`)], 'restore')
  for (const p of passports) {
    if (there.has(p)) {
      const [mode, , id] = line(dir, ['ls-tree', to, '--', p]).split(/\s+/)
      const old = must(dir, ['show', `${to}:${p}`], 'restore')
      must(dir, ['update-index', '--add', '--cacheinfo', `${mode},${id},${p}`], 'restore')
      write(join(dir, p), nodeWrites.passportBack(read(join(dir, p)), old) ?? old)
    } else if (here.has(p)) {
      must(dir, ['rm', '--quiet', '--cached', '--', p], 'restore')
      rmSync(join(dir, p), { force: true })
    }
  }
}

/**
 * The code of `commit` as a new commit on top of what the folder has.
 * → { ok: true, commit, target, saved, already } — `saved`: the commit of what stood unsaved; `already`: the folder held that code before (a return
 * whose build failed), only the build is left | { ok: false, error, detail? }. Nothing is left half-done: a failure lays the folder back.
 * @param {string} dir @param {string} commit
 */
export function versionBack(dir, commit) {
  if (!/^[0-9a-f]{7,40}$/i.test(commit)) return { ok: false, error: 'bad-commit' }
  // in the history of THIS element, not merely somewhere in its git
  const to = line(dir, ['rev-parse', '--verify', '--quiet', `${commit}^{commit}`])
  if (!to || !contains(dir, to)) return { ok: false, error: 'not-in-history' }
  if (inProgress(dir)) return { ok: false, error: 'folder-busy', detail: inProgress(dir) }
  const target = to.slice(0, 7)
  let from = null
  try {
    const saved = settle(dir, '', 'Сохранено перед откатом / Saved before rollback').commit
    from = line(dir, ['rev-parse', 'HEAD'])
    lay(dir, to, from)
    if (git(dir, ['diff', '--cached', '--quiet']).ok) {
      const running = code.runningOf(dir)
      if (running && !code.differs(dir, running, from)) return { ok: false, error: 'same-version' }
      return { ok: true, commit: from, target, saved, already: true }
    }
    const subject = code.plainSubject(line(dir, ['log', '-1', '--format=%s', to]))
    const said = subject.length > SUBJECT_MAX ? `${subject.slice(0, SUBJECT_MAX - 1).trimEnd()}…` : subject
    must(dir, [...machineArgs(), 'commit', '--quiet', '--no-verify', '-m', `Откат к ${target}: ${said} / Rollback to ${target}`], 'commit')
    return { ok: true, commit: line(dir, ['rev-parse', 'HEAD']), target, saved, already: false }
  } catch (e) {
    const detail = `${e instanceof Stop ? e.reason : 'error'}: ${(e instanceof Stop ? e.detail : e?.message) ?? ''}`.slice(0, 300)
    if (from) try { lay(dir, from, to) } catch { /* the folder is named in the answer; its history holds everything */ }
    return { ok: false, error: e?.reason === 'main-busy' ? 'folder-busy' : 'git-failed', detail }
  }
}
