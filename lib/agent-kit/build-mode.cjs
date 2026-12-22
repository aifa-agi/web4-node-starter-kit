'use strict'
// THE NODE'S MODE OF BUILDING FOR SOME DAYS (core step 1000). Roma, 2026-12-22, Telegram 3792: «мы работаем только на модели опус на режим
// усилия Макс до 25 декабря. Проверяй всегда чтобы все элементы оставались на этом режиме когда речь заходит у строительстве». A wish of the
// architect for some days is DATA with its last day — `data/node/build-mode.json` { effort, day, until, said, at } — never an edit of the
// router's policy that travels to every server and that somebody must remember to take back. While it holds, code that is written on Opus is
// written on this effort: a build of an element's builder (`matter-run.cjs` jobOf) and a building session nobody chose an effort for
// (`bridge.cjs` agentArgs). It ends by itself at the end of its day on the person's wall.
// 🔒 The person's own choice stays above it — in a matter, in the Pult, in a command; Sonnet and Haiku run on medium (840-4); a session of the
// working process builds nothing and is never touched. No file, a broken one, a past day — no mode: everything as it was.
const fs = require('node:fs')
const path = require('node:path')
const zone = require('../node/person-zone.cjs')

const EFFORTS = ['low', 'medium', 'high', 'xhigh', 'max']
/** A mode for longer than two months is no mode but a rule — the policy's place (`lib/matters/routing.json` of the template). */
const LONGEST = 62 * 24 * 3600_000
const file = (root) => path.join(root, 'data', 'node', 'build-mode.json')
const readJson = (f) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')) } catch { return null } }

/** The mode that holds now → `{ effort, day, until, said }`, or null. */
function read(root, now = Date.now()) {
  const m = readJson(file(root))
  const end = Date.parse(m?.until)
  return m && EFFORTS.includes(m.effort) && Number.isFinite(end) && now < end ? { effort: m.effort, day: m.day ?? null, until: m.until, said: m.said ?? null } : null
}

/** The mode through the whole of `day` («YYYY-MM-DD» on the person's wall) → `{ ok, mode }` | `{ ok: false, reason }`. `said` — their words. */
function set(root, { effort, day, said }, now = Date.now()) {
  if (!EFFORTS.includes(effort)) return { ok: false, reason: `the effort is one of ${EFFORTS.join(', ')}` }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(day))) return { ok: false, reason: '--until YYYY-MM-DD — the last day it holds' }
  if (!String(said ?? '').trim()) return { ok: false, reason: '--said "<the person\'s own words>" — a mode of building is theirs, never yours' }
  const next = new Date(Date.parse(`${day}T00:00:00Z`) + 24 * 3600_000).toISOString().slice(0, 10)
  const until = zone.instant(`${next} 00:00`, zone.get(root)?.tz ?? zone.machine())
  if (!Number.isFinite(until) || until <= now) return { ok: false, reason: `${day} is over already` }
  if (until - now > LONGEST) return { ok: false, reason: 'longer than two months is a rule, not a mode: it goes into the policy by the person\'s word' }
  const mode = { effort, day, until: new Date(until).toISOString(), said: String(said).trim(), at: new Date(now).toISOString() }
  fs.mkdirSync(path.dirname(file(root)), { recursive: true })
  fs.writeFileSync(file(root), JSON.stringify(mode, null, 2) + '\n')
  return { ok: true, mode }
}
const off = (root) => { const had = fs.existsSync(file(root)); fs.rmSync(file(root), { force: true }); return had }

/**
 * Is the LIVE building session of this element behind the mode → `{ model, effort }` of the session, or null (it keeps the mode, no mode holds,
 * no session, or its talk builds nothing: an element with a builder writes code in the builder's runs, which take the mode by themselves).
 */
function behind(root, element, { mode = read(root), hasBuilder = false } = {}) {
  if (!mode || hasBuilder) return null
  const s = readJson(path.join(root, 'data', 'services', element, 'session-mode.json'))
  if (!s?.running) return null
  return s.model === 'opus' && EFFORTS.indexOf(s.effort) >= EFFORTS.indexOf(mode.effort) ? null : { model: s.model ?? 'default', effort: s.effort ?? 'default' }
}

module.exports = { EFFORTS, read, set, off, behind, file }
