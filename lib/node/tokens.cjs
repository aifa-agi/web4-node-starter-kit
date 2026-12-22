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
// 993-12 (Roma, 2026-12-21, Telegram 3519: «хорошо было бы иметь метод который возвращает из базы данных один целостный ответ»): the same
// reader takes the router's journal (data/node/router-live/<el>.jsonl), the paid-call ledgers (lib/usage-ledger.cjs — OpenAI and the
// natives' providers) and the person's raises (data/services/<el>/matters/raises.jsonl); `nodeOf` answers for every element at once.
// A price is only the one the CLI or the provider told (a run's `costUsd`, a call's `usd`, a native's `costMicros`) — never a price list.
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

const usdOf = (v) => Math.round(v * 1e6) / 1e6
const bucket = () => ({ runs: 0, calls: 0, in: 0, cw: 0, cr: 0, out: 0, usd: 0, priced: 0, starts: [], models: {} })
function add(b, s, model, start = null, usd = null) {
  b.runs += 1; b.calls += s.calls; b.in += s.in; b.cw += s.cw; b.cr += s.cr; b.out += s.out
  if (model) b.models[model] = (b.models[model] ?? 0) + 1
  if (Number.isFinite(start) && start > 0) b.starts.push(start)
  if (Number.isFinite(usd)) { b.usd += usd; b.priced += 1 }
}
/** A bucket closed: `usd` — the sum of the prices that were told, over `priced` of `runs`; none told — null, never a zero. */
function close(b) {
  const st = b.starts
  const { starts, usd, ...rest } = b
  return { ...rest, usd: b.priced ? usdOf(usd) : null, start: st.length ? { n: st.length, avg: Math.round(st.reduce((a, x) => a + x, 0) / st.length), max: Math.max(...st) } : null }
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

/** 993-12: a run's own price as the CLI told it — the share of a resumed conversation (`result.own.costUsd`), the whole result of a fresh
 *  one; a resumed run without its share — none (its `costUsd` is the whole conversation's, measured 970-1: $0.0147 own of $0.2275). */
function runUsd(r) {
  const res = r?.result
  if (!res) return null
  if (Number.isFinite(res.own?.costUsd)) return res.own.costUsd
  if (r.resume) return null
  if (Number.isFinite(res.costUsd)) return res.costUsd
  const told = Object.values(res.tokens ?? {}).map((u) => u?.usd).filter(Number.isFinite)
  return told.length ? told.reduce((a, x) => a + x, 0) : null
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
    add(role(matterRole(r)), s, Object.keys(tok)[0] ?? r.model ?? null, null, runUsd(r))
  }
  for (const r of readJsonl(path.join(root, 'logs', `builds-${id}.jsonl`))) {
    if (!after(r.startedAt)) continue
    const tok = runTokens(r)
    if (!tok) { unknown += 1; continue }
    const s = sumModels(Object.fromEntries(Object.entries(tok).map(([m, u]) => [m, { ...u, calls: 0 }])))
    s.calls = n(r.result?.turns)
    add(role('builder'), s, Object.keys(tok)[0] ?? r.model ?? null, null, runUsd(r))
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

// ── 993-12: the router, the paid calls, the raises, the whole node ──

/** The router's journal of one element since a moment: what it decided and what it cost. Never `why` (an error's text) — numbers only. */
function fromRouter(root, id, since = null) {
  const r = { messages: 0, code: 0, face: 0, unsure: 0, calls: 0, failed: 0, start: 0, out: 0, usd: 0, priced: 0, ms: 0, desks: {}, models: {} }
  for (const l of readJsonl(path.join(root, 'data', 'node', 'router-live', `${id}.jsonl`))) {
    if (since && String(l.at ?? '') < since) continue
    r.messages += 1
    if (l.act === 'code') r.code += 1
    else r.face += 1
    if (l.unsure) r.unsure += 1
    r.ms += n(l.ms)
    for (const d of Array.isArray(l.desks) ? l.desks : []) r.desks[d] = (r.desks[d] ?? 0) + 1
    for (const c of Array.isArray(l.calls) ? l.calls : []) {
      r.calls += 1
      if (c.err) r.failed += 1
      r.start += n(c.start); r.out += n(c.out)
      if (Number.isFinite(c.usd)) { r.usd += c.usd; r.priced += 1 }
      if (c.model) r.models[c.model] = (r.models[c.model] ?? 0) + 1
    }
  }
  const { ms, usd, ...rest } = r
  return { ...rest, usd: r.priced ? usdOf(usd) : null, msAvg: r.messages ? Math.round(ms / r.messages) : null }
}

/** The paid calls of one ledger's lines (lib/usage-ledger.cjs): by provider — calls, refused and the provider's reason codes, tokens,
 *  and a native's cost when it told one (`costMicros`). A refusal's `message` is never read. Pure. */
function fromUsage(lines) {
  const out = { calls: 0, refused: 0, providers: {} }
  for (const l of lines) {
    const p = (out.providers[String(l.provider || 'unknown')] ??= { calls: 0, refused: 0, in: 0, out: 0, usd: 0, priced: 0, models: {}, reasons: {} })
    out.calls += 1; p.calls += 1
    if (l.ok === false) { out.refused += 1; p.refused += 1; const why = String(l.reason || 'unknown').slice(0, 40); p.reasons[why] = (p.reasons[why] ?? 0) + 1 }
    p.in += n(l.tokensIn); p.out += n(l.tokensOut)
    if (Number.isFinite(l.costMicros)) { p.usd += l.costMicros / 1e6; p.priced += 1 }
    if (l.model) p.models[String(l.model)] = (p.models[String(l.model)] ?? 0) + 1
  }
  for (const p of Object.values(out.providers)) p.usd = p.priced ? usdOf(p.usd) : null
  return out
}

/** The lines of a paid-call ledger since a moment: an element's own (`data/services/<id>/usage/`), or the core's (`id` null). */
function usageLines(root, id, since = null) {
  const { readDayAt, daysAt } = require('../usage-ledger.cjs')
  const dir = id ? path.join(root, 'data', 'services', id, 'usage') : path.join(root, 'data', 'node', 'usage')
  const day = since ? since.slice(0, 10) : null
  return daysAt(dir).filter((d) => !day || d >= day).flatMap((d) => readDayAt(d, dir)).filter((l) => !since || String(l.at ?? '') >= since)
}

const family = (m) => /(opus|sonnet|haiku)/.exec(String(m ?? '').toLowerCase())?.[1] ?? 'other'
/** The person's raises in one element (the template's lib/matters/raises.mjs; `at` is epoch ms): how many, from which model to which. */
function fromRaises(root, id, since = null) {
  const from = since ? Date.parse(since) : null
  const r = { raises: 0, pairs: {} }
  for (const l of readJsonl(path.join(root, 'data', 'services', id, 'matters', 'raises.jsonl'))) {
    const at = typeof l.at === 'number' ? l.at : Date.parse(l.at)
    if (from !== null && !(at >= from)) continue
    r.raises += 1
    const k = `${family(l.from)}→${family(l.to)}`
    r.pairs[k] = (r.pairs[k] ?? 0) + 1
  }
  return r
}

/** One element in one answer: its roles, the router, its paid calls, its raises, and the price that was told. */
function elementOf(root, id, since = null) {
  const l = fromLedgers(root, id, since)
  const router = fromRouter(root, id, since)
  const paid = fromUsage(usageLines(root, id, since))
  const raises = fromRaises(root, id, since)
  const told = [...Object.values(l.roles).map((b) => b.usd), router.usd, ...Object.values(paid.providers).map((p) => p.usd)].filter(Number.isFinite)
  const runs = Object.values(l.roles).reduce((a, b) => a + b.runs, 0)
  return { roles: l.roles, faceByTrigger: l.faceByTrigger, runsWithoutTokens: l.runsWithoutTokens, router, paid, raises,
    usd: told.length ? usdOf(told.reduce((a, x) => a + x, 0)) : null, quiet: !runs && !router.messages && !paid.calls && !raises.raises }
}

/** 993-12: the whole node in one answer — every element of the registry and the core (its main agent's turns `build`, its own ledger). */
function nodeOf(root, since = null) {
  let services = []
  try { services = JSON.parse(fs.readFileSync(path.join(root, 'WEB4-ITEMS-REGISTRY', 'web4-items.json'), 'utf8')).services ?? [] } catch { /* none */ }
  const elements = {}
  const quiet = []
  for (const id of [...new Set(services.map((s) => String(s?.id ?? '')).filter((x) => ID.test(x)))]) {
    const e = elementOf(root, id, since)
    if (e.quiet) quiet.push(id)
    else { delete e.quiet; elements[id] = e }
  }
  const core = { roles: fromLedgers(root, 'build', since).roles, paid: fromUsage(usageLines(root, null, since)) }
  const roles = [...Object.values(elements).flatMap((e) => Object.values(e.roles)), ...Object.values(core.roles)]
  const sum = (k) => roles.reduce((a, b) => a + n(b[k]), 0)
  const told = [...Object.values(elements).map((e) => e.usd), ...Object.values(core.roles).map((b) => b.usd), ...Object.values(core.paid.providers).map((p) => p.usd)].filter(Number.isFinite)
  const total = {
    claude: { runs: sum('runs'), calls: sum('calls'), in: sum('in'), cw: sum('cw'), cr: sum('cr'), out: sum('out') },
    router: { messages: Object.values(elements).reduce((a, e) => a + e.router.messages, 0), calls: Object.values(elements).reduce((a, e) => a + e.router.calls, 0) },
    paid: { calls: core.paid.calls + Object.values(elements).reduce((a, e) => a + e.paid.calls, 0), refused: core.paid.refused + Object.values(elements).reduce((a, e) => a + e.paid.refused, 0) },
    raises: Object.values(elements).reduce((a, e) => a + e.raises.raises, 0),
    usd: told.length ? usdOf(told.reduce((a, x) => a + x, 0)) : null,
  }
  return { since, elements, core, quiet, total, unpriced: 'the face turns (Claude Code keeps no price of an interactive turn) and the router before 993-12' }
}

module.exports = { readJsonl, sumModels, matterRole, runTokens, runUsd, fromLedgers, slug, journalDirs, conversationRole, conversationOf, fromJournals, fromRouter, fromUsage, usageLines, fromRaises, elementOf, nodeOf, ID }
