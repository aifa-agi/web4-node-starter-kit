// ПРЕДЫДУЩАЯ РАБОЧАЯ ВЕРСИЯ ЭЛЕМЕНТА — для отката (шаг 287).
//
// Слово владельца 2026-09-24: «…зайдёте в ядро на вкладку дашборд развертываний и выполните откат до предыдущей рабочей
// версии». Источник первый — журнал развёртываний `logs/deploy-history.jsonl` (его пишет `scripts/deploy-elements.mjs`
// после каждого развёртывания: элемент, версия, успех, время): последняя УСПЕШНАЯ версия, отличная от текущей.
// Журнала ещё нет (узел развёртывался до 287) — история реестра в git: последняя другая версия, успех неизвестен, и это
// говорится (`source: 'git'`).
//
// 🔒 1008-2: AN ELEMENT BUILT FROM ITS OWN COMMITS GOES BACK TO A COMMIT, NEVER TO A NUMBER OF THE REGISTRY. ✗ Read in the code 2026-12-23: a born
// element's registry version is its TEMPLATE's tag — «вернуть» changed that number, built the very same files and reported success. For it the
// previous version is the last commit that was live before the one that runs (`previousLive`, `source: 'live'`), and `version-back.mjs` brings its
// files. `previousOf` answers for any element; the registry's road below stays for the natives built from Fractera's tags.
const { readFileSync, existsSync, statSync } = require('node:fs')
const { join } = require('node:path')
const { execFile, execFileSync } = require('node:child_process')
const code = require('./element-code.cjs')

const ROOT = process.cwd()
const REGISTRY_REL = 'WEB4-ITEMS-REGISTRY/web4-items.json'

function currentVersion(id) {
  try {
    const reg = JSON.parse(readFileSync(join(ROOT, REGISTRY_REL), 'utf8'))
    return (reg.services || []).find((s) => s.id === id)?.version ?? null
  } catch {
    return null
  }
}

function fromHistory(id, current) {
  const file = join(ROOT, 'logs', 'deploy-history.jsonl')
  if (!existsSync(file)) return null
  const lines = readFileSync(file, 'utf8').split(/\r?\n/).filter(Boolean)
  for (let i = lines.length - 1; i >= 0; i--) {
    try {
      const e = JSON.parse(lines[i])
      if (e.id === id && e.ok && e.version && e.version !== current) return { version: e.version, at: e.at, source: 'history' }
    } catch { /* битая строка — пропустить */ }
  }
  return null
}

// 815-9 (measured 2026-11-20 on the Mac: 625 ms per element, 5.7 s for the deployments board, the core frozen for all of it — the dead
// clicks of Telegram 239): the registry's history is read ONCE per new commit of the registry — one `git log`, then each version map
// parsed once and kept here; every element is then a walk in memory. ✗ Before: up to 60 `git show` per element, per request.
let history = { key: null, at: 0, maps: [] }
const KEEP_MS = 5 * 60_000
function registryHistory() {
  // the key: the registry file as it is now — a new version or a commit changes it; at most five minutes old otherwise
  let key = null
  try { const st = statSync(join(ROOT, REGISTRY_REL)); key = `${st.mtimeMs}:${st.size}` } catch { /* no registry */ }
  if (key && key === history.key && Date.now() - history.at < KEEP_MS) return history.maps
  const shas = execFileSync('git', ['log', '--format=%H', '-n', '60', '--', REGISTRY_REL], { cwd: ROOT, encoding: 'utf8', windowsHide: true })
    .split(/\r?\n/).filter(Boolean)
  // every version of the registry in ONE git process (cat-file --batch: «<sha> blob <size>\n<content>\n» per object)
  const out = execFileSync('git', ['cat-file', '--batch'], { cwd: ROOT, input: shas.map((sha) => `${sha}:${REGISTRY_REL}`).join('\n') + '\n', windowsHide: true, maxBuffer: 64 * 1024 * 1024 })
  const maps = []
  let at = 0
  for (let i = 0; i < shas.length && at < out.length; i++) {
    const nl = out.indexOf(10, at)
    const head = out.subarray(at, nl).toString('utf8').split(' ')
    at = nl + 1
    if (head[1] !== 'blob') { maps.push({}); continue }
    const size = Number(head[2])
    try { maps.push(Object.fromEntries((JSON.parse(out.subarray(at, at + size).toString('utf8')).services || []).map((x) => [x.id, x.version]))) } catch { maps.push({}) }
    at += size + 1
  }
  history = { key, at: Date.now(), maps }
  return maps
}

function fromGit(id, current) {
  try {
    for (const m of registryHistory()) {
      const v = m[id]
      if (v && v !== current) return { version: v, at: null, source: 'git' }
    }
  } catch { /* нет git — нечего сказать */ }
  return null
}

function previousVersion(id) {
  const current = currentVersion(id)
  if (!current) return null
  return fromHistory(id, current) || fromGit(id, current)
}

// ── the commits that were live (1008-2) ──────────────────────────────────────────────────────────────────────────────────────────────────
/** git without blocking the core: the board asks for every element at once (815-8, 815-9). */
const ask = (dir, args) => new Promise((resolve) => {
  execFile('git', ['-C', dir, ...args], { encoding: 'utf8', windowsHide: true, timeout: 10_000, maxBuffer: 1024 * 1024 }, (e, out, err) => {
    resolve({ rc: e ? (typeof e.code === 'number' ? e.code : 2) : 0, out: String(out ?? '').trim(), err: String(err ?? '') })
  })
})
const LOOK_BACK = 40

/** Where HEAD of this folder stood at a moment (ms) — git's own log of HEAD, read once; older than that log — the dates of the main line. */
function headAt(dir) {
  let log = null
  return async (ms) => {
    log ??= (await ask(dir, ['log', '-g', '--date=unix', '--format=%H %gd', 'HEAD'])).out.split('\n').flatMap((l) => { const m = /^([0-9a-f]{40,64}) .*@\{(\d+)\}$/.exec(l); return m ? [{ sha: m[1], at: Number(m[2]) * 1000 }] : [] })
    const then = log.find((x) => x.at <= ms)
    if (then) return then.sha
    const line = await ask(dir, ['log', '-1', '--first-parent', '--format=%H', `--before=${new Date(ms).toISOString()}`])
    return line.rc === 0 && line.out ? line.out : null
  }
}
/** The commit a deployment put live. Written in its record since 1008-2 (a preview's record carries it in the version); an older record says only
 *  when it ended — then it is where HEAD stood when that build began. */
async function commitOf(dir, e, at) {
  const named = e.commit || (String(e.version ?? '').includes('+') ? String(e.version).split('+').pop() : null)
  if (named) { const r = await ask(dir, ['rev-parse', '--verify', '--quiet', `${named}^{commit}`]); return r.rc === 0 ? r.out : null }
  const ended = Date.parse(e.at ?? '')
  return Number.isFinite(ended) ? at(ended - (e.seconds > 0 ? e.seconds : 60) * 1000) : null
}

const seen = new Map() // id → { key, value }: the board asks every few seconds while a deployment goes, the answer changes only with one
/**
 * The version that was live before the running one and holds other code: { version, commit, subject, at, loose?, card?, source: 'live' } | null.
 * @param {string} root @param {string} id @param {string} dir the element's folder
 */
async function previousLive(root, id, dir) {
  const file = join(root, 'logs', 'deploy-history.jsonl')
  const ref = code.runningRef(dir)
  if (!ref || !existsSync(file)) return null
  const st = statSync(file)
  const key = `${dir}:${ref}:${st.mtimeMs}:${st.size}`
  if (seen.get(id)?.key === key) return seen.get(id).value
  const rows = readFileSync(file, 'utf8').split(/\r?\n/).filter((l) => l.includes(`"${id}"`)).flatMap((l) => { try { const e = JSON.parse(l); return e.id === id && e.ok ? [e] : [] } catch { return [] } })
  const running = await ask(dir, ['rev-parse', '--verify', '--quiet', `${ref}^{commit}`])
  let value = null
  const looked = new Set([running.out]), at = headAt(dir)
  for (const e of running.rc === 0 ? rows.slice(-LOOK_BACK).reverse() : []) {
    if (e.commit && [...looked].some((x) => x.startsWith(e.commit))) continue
    const commit = await commitOf(dir, e, at)
    if (!commit || looked.has(commit)) continue
    looked.add(commit)
    // gone from this element's history, or the same code under another name — nothing to bring back
    if ((await ask(dir, ['merge-base', '--is-ancestor', commit, 'HEAD'])).rc !== 0) continue
    if ((await ask(dir, ['diff', '--quiet', commit, running.out, ...code.COMPARED])).rc !== 1) continue
    const subject = code.plainSubject((await ask(dir, ['log', '-1', '--format=%s', commit])).out)
    value = { version: commit.slice(0, 7), commit, subject, at: e.at ?? null, ...(e.loose ? { loose: e.loose } : {}), ...(e.card ? { card: e.card } : {}), source: 'live' }
    break
  }
  seen.set(id, { key, value })
  return value
}

/** The version «Вернуть» brings back for this element: its own earlier commit, or — built from a tag of Fractera — the registry's earlier version. */
async function previousOf(root, id, dir) {
  if (code.ofCommits(dir)) return previousLive(root, id, dir)
  const p = previousVersion(id)
  return p ? { ...p, commit: null, subject: null } : null
}

module.exports = { previousVersion, previousLive, previousOf, currentVersion, REGISTRY_REL }
