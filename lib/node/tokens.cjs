'use strict'
// HOW MUCH EACH ROLE OF AN ELEMENT READS (node step 993-1; Roma, 2026-12-20, Telegram 3184: «…категорически, чуть ли не на уровне сторожа,
// запрещать даже попытку подгрузить в модель что-либо избыточное…»; the strategy development-docs/…/new-steps/993/). ONE reader of the
// ledgers the node already writes — never a second meter:
//   logs/turns-<el>.jsonl    the face (Штаб): one line per turn (lib/agent-kit/turn-usage.cjs, 970-1; 993-1 fixed its Telegram boundary
//                            and added `start` and `trigger`)
//   logs/matters-<el>.jsonl  the matter runs: words · clock · step · review (the Secretary) · cover (lib/agent-kit/matter-run.cjs)
//   logs/builds-<el>.jsonl   the builder's runs
// and, asked (`journals`), Claude Code's own transcripts of the element for the START of every conversation — what a role carries before
// it does anything. 🔒 Numbers and the role's marker only: never a word of the talk (a record's `last` and every text stay unread).
const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')

const n = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0)
const ID = /^[a-z][a-z0-9-]{0,39}$/

/** The lines of a JSONL file as objects; a broken line is skipped, a missing file is empty. */
function readJsonl(file) {
  let text = ''
  try { text = fs.readFileSync(file, 'utf8') } catch { return [] }
  const out = []
  for (const line of text.split('\n')) {
    if (!line.trim()) continue
    try { out.push(JSON.parse(line)) } catch { /* a broken line never breaks the count */ }
  }
  return out
}

/** Tokens by model → one sum { in, cw, cr, out, calls }. */
function sumModels(models) {
  const s = { in: 0, cw: 0, cr: 0, out: 0, calls: 0 }
  for (const u of Object.values(models ?? {})) { s.in += n(u.in); s.cw += n(u.cw); s.cr += n(u.cr); s.out += n(u.out); s.calls += n(u.calls) }
  return s
}

const bucket = () => ({ runs: 0, calls: 0, in: 0, cw: 0, cr: 0, out: 0, starts: [], models: {} })
function add(b, s, model, start = null) {
  b.runs += 1; b.calls += s.calls; b.in += s.in; b.cw += s.cw; b.cr += s.cr; b.out += s.out
  if (model) b.models[model] = (b.models[model] ?? 0) + 1
  if (Number.isFinite(start) && start > 0) b.starts.push(start)
}
function close(b) {
  const st = b.starts
  const { starts, ...rest } = b
  return { ...rest, start: st.length ? { n: st.length, avg: Math.round(st.reduce((a, x) => a + x, 0) / st.length), max: Math.max(...st) } : null }
}

/** The role of a matter run: the Secretary's review, a cover, or a matter's executor by why it started. */
function matterRole(r) {
  if (r.kind === 'review' || /^review-/.test(String(r.chat ?? ''))) return 'secretary'
  if (r.why === 'cover') return 'cover'
  return `matter:${['words', 'clock', 'step'].includes(r.why) ? r.why : 'other'}`
}

/** A run's own tokens: the share of a resumed conversation (`result.own`), the whole result of a fresh one, else none (never a guess). */
function runTokens(r) {
  const res = r?.result
  if (!res) return null
  if (res.own?.tokens) return res.own.tokens
  return r.resume ? null : res.tokens ?? null
}

/** The ledgers of one element since a moment → roles with their sums. */
function fromLedgers(root, id, since = null) {
  const after = (at) => !since || String(at ?? '') >= since
  const roles = {}
  const role = (k) => (roles[k] ??= bucket())
  const triggers = {}
  for (const t of readJsonl(path.join(root, 'logs', `turns-${id}.jsonl`))) {
    if (!after(t.at)) continue
    const s = sumModels(t.models)
    const model = Object.keys(t.models ?? {})[0] ?? null
    add(role('face'), s, model, Number.isFinite(t.start) ? t.start : null)
    const tr = t.trigger ?? 'unknown'
    add((triggers[tr] ??= bucket()), s, model, Number.isFinite(t.start) ? t.start : null)
  }
  let unknown = 0
  for (const r of readJsonl(path.join(root, 'logs', `matters-${id}.jsonl`))) {
    if (!after(r.startedAt)) continue
    const tok = runTokens(r)
    if (!tok) { unknown += 1; continue }
    const s = sumModels(Object.fromEntries(Object.entries(tok).map(([m, u]) => [m, { ...u, calls: 0 }])))
    s.calls = n(r.result?.turns)
    add(role(matterRole(r)), s, Object.keys(tok)[0] ?? r.model ?? null)
  }
  for (const r of readJsonl(path.join(root, 'logs', `builds-${id}.jsonl`))) {
    if (!after(r.startedAt)) continue
    const tok = runTokens(r)
    if (!tok) { unknown += 1; continue }
    const s = sumModels(Object.fromEntries(Object.entries(tok).map(([m, u]) => [m, { ...u, calls: 0 }])))
    s.calls = n(r.result?.turns)
    add(role('builder'), s, Object.keys(tok)[0] ?? r.model ?? null)
  }
  return {
    roles: Object.fromEntries(Object.entries(roles).map(([k, b]) => [k, close(b)])),
    faceByTrigger: Object.fromEntries(Object.entries(triggers).map(([k, b]) => [k, close(b)])),
    runsWithoutTokens: unknown,
  }
}

// ── Claude Code's transcripts: the START of each conversation ──
const slug = (p) => String(p).replace(/[^a-zA-Z0-9]/g, '-')

/** Where Claude Code keeps an element's conversations: the node's login and the element's own, the element and its builder's copy. */
function journalDirs(root, dir, id, home = os.homedir()) {
  const s = slug(dir)
  const bases = [path.join(home, '.claude', 'projects'), path.join(root, 'data', 'services', id, 'claude', 'projects')]
  return bases.flatMap((b) => [path.join(b, s), path.join(b, `${s}--builder`)])
    .filter((d) => { try { return fs.statSync(d).isDirectory() } catch { return false } })
}

/** The role of a conversation, from the marker of its first line only. */
function conversationRole(head) {
  const h = String(head ?? '').trimStart()
  let m = /^⟦node · matter-run · (\w+) · [^⟧]*⟧[^(]*\(([^)]{1,80})\)/.exec(h)
  if (m) return /^review-/.test(m[2]) ? 'secretary' : `matter:${m[1]}`
  if (h.startsWith('⟦node · matter-run')) return 'matter:other'
  if (h.startsWith('⟦node · build-run')) return 'builder'
  return 'face'
}

/** One transcript → { at, role, model, calls, start, in, cw, cr, out } — numbers and the role only. */
function conversationOf(file) {
  const seen = new Set()
  let role = null
  let at = null
  let model = null
  let start = null
  let calls = 0
  let cr = 0
  let cw = 0
  let fresh = 0
  let out = 0
  for (const r of readJsonl(file)) {
    if (!role && r.type === 'user') {
      const c = r.message?.content
      const head = typeof c === 'string' ? c.slice(0, 200) : Array.isArray(c) ? String(c.find((b) => b?.type === 'text')?.text ?? '').slice(0, 200) : ''
      if (head) { role = conversationRole(head); at = r.timestamp ?? null }
    }
    if (r.type !== 'assistant' || !r.message?.usage) continue
    const key = r.message.id ?? r.requestId ?? r.uuid
    if (key && seen.has(key)) continue
    if (key) seen.add(key)
    if (r.message.model === '<synthetic>') continue // Claude Code's own placeholder, no API call
    const u = r.message.usage
    if (start === null) start = n(u.input_tokens) + n(u.cache_creation_input_tokens) + n(u.cache_read_input_tokens)
    model = String(r.message.model ?? model ?? 'unknown')
    calls += 1
    cr += n(u.cache_read_input_tokens); cw += n(u.cache_creation_input_tokens); fresh += n(u.input_tokens); out += n(u.output_tokens)
  }
  return calls ? { at, role: role ?? 'face', model, calls, start, in: fresh, cw, cr, out } : null
}

/** Every conversation of an element since a moment → the starts by role. */
function fromJournals(root, dir, id, since = null, home = os.homedir()) {
  const roles = {}
  const list = []
  for (const d of journalDirs(root, dir, id, home)) {
    for (const f of fs.readdirSync(d).filter((x) => x.endsWith('.jsonl'))) {
      const c = conversationOf(path.join(d, f))
      if (!c || (since && String(c.at ?? '') < since)) continue
      list.push({ ...c, conversation: f.slice(0, 8) })
      add((roles[c.role] ??= bucket()), { in: c.in, cw: c.cw, cr: c.cr, out: c.out, calls: c.calls }, c.model, c.start)
    }
  }
  list.sort((a, b) => String(a.at).localeCompare(String(b.at)))
  return { roles: Object.fromEntries(Object.entries(roles).map(([k, b]) => [k, close(b)])), conversations: list }
}

module.exports = { readJsonl, sumModels, matterRole, runTokens, fromLedgers, slug, journalDirs, conversationRole, conversationOf, fromJournals, ID }
