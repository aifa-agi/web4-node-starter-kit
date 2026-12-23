#!/usr/bin/env node
// THE ROUTER'S BENCH (node step 993, the revival of the custom element's instruction; Roma, 2026-12-20, Telegram 3232: «построить
// минимальную достаточную инструкцию для маршрутизатора и сразу перейти к тестам»; 3237–3245: his description merged with mine and the
// ladder «если задание точное и понятное — Sonnet, если сложное — один вызов на максимальной модели на максимальном усилии»). Every case
// is sent to a headless `claude -p` that carries ONLY the router's pack (lib/instructions/element-v2/router.md) — its own system prompt,
// no tools, no MCP, no skills — and must return a decision in the schema (router.schema.json). THE LADDER: a decision with `sure: false`
// (or none) goes once to the top model on the same input, and that decision is final. Code grades each decision by the case's
// assertions (the promptfoo shape) and counts the tokens and seconds of every call. 🔒 Nothing is executed: the decision is only read.
// Runs in an empty folder, so no CLAUDE.md is found.
// 993-4 THE RECEIPT: a whole run of a set (no --only) on a pack and schema that did not change during the run writes that set into
// lib/instructions/element-v2/router.receipt.json (a failed run removes it); a whole pass on a smaller text lowers the ratchet in
// locks.json by itself. npm run check:packs refuses a pack whose text is not the one its bench passed on every set of its lock.
//   node scripts/router-bench.mjs [--model sonnet] [--effort medium] [--top opus] [--top-effort max] [--no-ladder] [--only <id>] [--cases <file>] [--lanes 6]
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'
import { aheadFails, inLanes } from './ahead-fails.mjs'
import { bytes, sha, text } from './check-packs.mjs'
const routerRun = createRequire(import.meta.url)('../lib/agent-kit/router-run.cjs')

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const one = (n, d = null) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d }
const MODEL = one('model', 'sonnet')
const EFFORT = one('effort', 'medium')
const TOP = one('top', 'opus')
const TOP_EFFORT = one('top-effort', 'max')
const LADDER = !args.includes('--no-ladder')
// 993-16: `--packs <dir>` benches a DRAFT copy of this folder (router.md, router.schema.json, locks.json) — the live router reads the
// real folder, so a draft never answers the person before it passed; its receipt is written into the draft, to be copied with it.
// absolute: `claude` runs in an empty folder, where a relative pack path finds nothing and every call fails in 0.15 s (2026-12-22)
const PACKS = resolve(one('packs', join(ROOT, 'lib', 'instructions', 'element-v2')))
const PROMPT = join(PACKS, 'router.md')
const SCHEMA_FILE = join(PACKS, 'router.schema.json')
const CASES = one('cases', join(ROOT, 'data', 'node', 'router-bench', 'cases.json'))
const bench = JSON.parse(readFileSync(CASES, 'utf8'))
// What this run is about to pass: the hashes are taken BEFORE the first call and compared after the last one.
const PACK_HASH = sha(text(PROMPT))
const SCHEMA_HASH = sha(text(SCHEMA_FILE))
const CASES_HASH = sha(text(CASES))
const only = one('only')
const cases = bench.cases.filter((c) => !only || c.id === only)

/** What code gives the router — the same text the live hook builds (lib/agent-kit/router-run.cjs `inputText`). */
function inputOf(c) {
  const cands = (c.cands ?? []).map((k) => bench.candidates[k]).filter(Boolean)
  return routerRun.inputText({ message: c.message, now: c.now ?? bench.now, recent: c.recent ?? [], cands, memory: c.memory ?? [] })
}
/** The part a case's key points at: a candidate's key → its matter part; «new» → the first new part. */
function partOf(parts, key) {
  if (key === 'new') return parts.find((x) => x.desk === 'new') ?? null
  const id = bench.candidates[key]?.id
  return parts.find((x) => x.desk === 'matter' && x.matter === id) ?? null
}

/** The case's assertions → a list of failures (empty = pass). */
function grade(c, decision) {
  const fails = []
  const parts = Array.isArray(decision?.parts) ? decision.parts : null
  if (!parts) return ['no decision in the schema']
  const got = parts.map((p) => p.desk).sort()
  const want = [...c.desks].sort()
  if (JSON.stringify(got) !== JSON.stringify(want)) fails.push(`desks ${JSON.stringify(got)} ≠ ${JSON.stringify(want)}`)
  const ids = new Set((c.cands ?? []).map((k) => bench.candidates[k]?.id))
  for (const p of parts.filter((x) => x.desk === 'matter')) if (!ids.has(p.matter)) fails.push(`invented or foreign matter id «${p.matter}»`)
  for (const k of c.matters ?? []) if (!partOf(parts, k)) fails.push(`no part for matter ${k}`)
  for (const [field, rule] of [['kind', c.kinds], ['unit', c.units], ['where', c.where]]) {
    for (const [k, allowed] of Object.entries(rule ?? {})) {
      const p = partOf(parts, k)
      if (p && !allowed.includes(p[field])) fails.push(`${field} of ${k}: ${p[field] ?? '—'} ∉ ${allowed.join('|')}`)
    }
  }
  for (const field of ['when', 'until']) {
    for (const [k, value] of Object.entries(c[field] ?? {})) {
      const p = partOf(parts, k)
      if (p && p[field] !== value) fails.push(`${field} of ${k}: ${p[field] ?? '—'} ≠ ${value}`)
    }
  }
  // 993-10 (Roma 3486, 3494): the listeners — a place where the act of THIS message happened (true: named, false: none), and the person's
  // displeasure with the previous answer (the whole message)
  for (const [k, want] of Object.entries(c.place ?? {})) {
    const p = partOf(parts, k)
    const has = Boolean(String(p?.place ?? '').trim())
    if (p && has !== want) fails.push(`place of ${k}: ${has ? `«${p.place}»` : 'none'} — ${want ? 'a place was told' : 'no act at a place in this message'}`)
    if (p && has && p.place.trim().split(/\s+/).length > 4) fails.push(`place of ${k} is a sentence, not a kind: «${p.place}»`)
  }
  // 1009: what the day needs of a time ahead — `spot` the root of the place's word (false: none), `minutes`, `what` — the kinds that are right (false: none)
  for (const [k, rule] of Object.entries(c.ahead ?? {})) fails.push(...aheadFails(partOf(parts, k), rule).map((x) => `${k}: ${x}`))
  if (typeof c.displeased === 'boolean' && decision.displeased !== c.displeased) fails.push(`displeased ${decision.displeased ?? '—'} ≠ ${c.displeased}`)
  for (const p of parts.filter((x) => x.desk === 'answer' || x.desk === 'ask')) if (!String(p.reply ?? '').trim()) fails.push(`${p.desk} without a reply`)
  if (c.command) { const p = parts.find((x) => x.desk === 'command'); if (p && p.command !== c.command) fails.push(`command ${p.command ?? '—'} ≠ ${c.command}`) }
  if (c.asked) { const p = parts.find((x) => x.desk === 'new'); if (p && p.asked !== true) fails.push('new without asked: the person asked for it in so many words') }
  if (c.newUnit) { const p = parts.find((x) => x.desk === 'new'); if (p && p.unit !== c.newUnit) fails.push(`unit of new: ${p.unit ?? '—'} ≠ ${c.newUnit}`) }
  // The person's language (the examples are English since 2026-12-20, Roma 3255): a Russian message gets Russian words back.
  if (/[а-яё]/i.test(c.message)) {
    for (const p of parts) for (const f of ['text', 'title', 'reply']) if (p[f] && (f !== 'title' || p[f].trim().split(/\s+/).length > 1) && !/[а-яё]/i.test(p[f])) fails.push(`${p.desk} ${f} not in the person's language: «${p[f]}»`)
  }
  return fails
}

/** One headless call of the router's pack — the one start of lib/agent-kit/router-run.cjs (bare: no tools, no MCP, no skills). */
const decide = (input, model, effort) => routerRun.decide(input, { model, effort, packDir: PACKS })
const line = (r, f) => `${r.model} ${String(r.start).padStart(5)}+${String(r.tokens.out).padStart(4)} ${(r.ms / 1000).toFixed(1)}s${f.length ? ` ✗ ${f.join('; ')}` : ''}`
const rows = await inLanes(cases, Number(one('lanes', 6)), async (c) => {
  const input = inputOf(c)
  const first = await decide(input, MODEL, EFFORT)
  const firstFails = first.err ? [`run failed: ${first.err}`] : grade(c, first.decision)
  const unsure = !first.decision || first.decision.sure !== true
  let top = null
  let topFails = null
  if (LADDER && unsure) {
    top = await decide(input, TOP, TOP_EFFORT)
    topFails = top.err ? [`run failed: ${top.err}`] : grade(c, top.decision)
  }
  const fails = top ? topFails : firstFails
  const row = { id: c.id, made: c.made ?? 'roma', pass: fails.length === 0, fails, firstPass: firstFails.length === 0, firstFails, sure: first.decision?.sure ?? null, first, top }
  console.log(`${fails.length ? '✗' : '✓'} ${c.id.padEnd(18)} ${unsure ? '?' : ' '} ${line(first, firstFails)}${top ? ` → ${line(top, topFails)}` : ''}`)
  return row
})

const avg = (xs) => (xs.length ? Math.round(xs.reduce((a, x) => a + x, 0) / xs.length) : null)
const total = (calls) => ({ start: calls.reduce((a, r) => a + r.start, 0), out: calls.reduce((a, r) => a + r.tokens.out, 0) })
const firsts = rows.map((r) => r.first)
const tops = rows.map((r) => r.top).filter(Boolean)
const summary = {
  at: new Date().toISOString(), model: MODEL, effort: EFFORT, top: LADDER ? `${TOP} ${TOP_EFFORT}` : null, prompt: PROMPT, cases: rows.length,
  passed: rows.filter((r) => r.pass).length,
  firstPassed: rows.filter((r) => r.firstPass).length,
  unsure: rows.filter((r) => r.sure !== true).map((r) => r.id),
  sureButWrong: rows.filter((r) => r.sure === true && !r.firstPass).map((r) => r.id),
  topFixed: rows.filter((r) => r.top && !r.firstPass && r.pass).map((r) => r.id),
  topBroke: rows.filter((r) => r.top && r.firstPass && !r.pass).map((r) => r.id),
  startAvg: avg(firsts.map((r) => r.start).filter((x) => x > 0)),
  msAvg: avg(firsts.map((r) => r.ms)),
  topMsAvg: avg(tops.map((r) => r.ms)),
  totals: { first: total(firsts), top: total(tops) },
}
const dir = join(ROOT, 'data', 'node', 'router-bench')
mkdirSync(dir, { recursive: true })
const file = join(dir, `run-${summary.at.replace(/[:.]/g, '-')}.json`)
writeFileSync(file, `${JSON.stringify({ summary, rows }, null, 2)}\n`)
console.log(`===ROUTER_BENCH=== ${summary.passed}/${rows.length} with the ladder · ${MODEL} ${EFFORT} alone ${summary.firstPassed}/${rows.length} · unsure ${summary.unsure.length}${LADDER ? ` → ${TOP} ${TOP_EFFORT} fixed ${summary.topFixed.length}, broke ${summary.topBroke.length}` : ''} · sure but wrong: ${summary.sureButWrong.join(', ') || 'none'} · start avg ${summary.startAvg} · ${summary.msAvg} ms avg${tops.length ? `, top ${summary.topMsAvg} ms` : ''} · ${file}`)

// 993-4: the receipt and the ratchet (see the head of this file).
const setName = basename(CASES)
const lockSets = (() => { try { return JSON.parse(text(join(PACKS, 'locks.json'))).packs?.['router.md']?.sets ?? {} } catch { return {} } })()
if (only) console.log('===ROUTER_RECEIPT=== not written: a run with --only is not a whole set')
else if (!rows.some((r) => r.first?.decision || r.top?.decision)) console.log('===ROUTER_RECEIPT=== not written: no call answered — the environment failed, not the text (the receipt is left as it was)')
else if (!(setName in lockSets)) console.log(`===ROUTER_RECEIPT=== not written: ${setName} is not a set of the lock (${Object.keys(lockSets).join(', ')})`)
else if (sha(text(PROMPT)) !== PACK_HASH || sha(text(SCHEMA_FILE)) !== SCHEMA_HASH) console.log('===ROUTER_RECEIPT=== not written: the pack or its schema changed during the run')
else {
  const rFile = join(PACKS, 'router.receipt.json')
  let r = null
  try { r = JSON.parse(text(rFile)) } catch { r = null }
  if (!r || r.hash !== PACK_HASH || r.schema !== SCHEMA_HASH) {
    r = { _: 'Written only by scripts/router-bench.mjs (993-4): the sha256 of router.md and router.schema.json (UTF-8, LF) its bench ran on, and every set that passed whole on them. A hand edit of the pack, its schema or this file fails npm run check:packs.', pack: 'router.md', hash: PACK_HASH, schema: SCHEMA_HASH, sets: {} }
  }
  const whole = summary.passed === rows.length
  if (whole) r.sets[setName] = { at: summary.at, cases: rows.length, passed: summary.passed, casesHash: CASES_HASH, model: `${MODEL} ${EFFORT}`, top: summary.top }
  else delete r.sets[setName]
  writeFileSync(rFile, `${JSON.stringify(r, null, 2)}\n`)
  if (whole) {
    const lFile = join(PACKS, 'locks.json')
    const locks = JSON.parse(text(lFile))
    const lock = locks.packs?.['router.md']
    const size = bytes(text(PROMPT))
    const top = lock?.ratchet?.at(-1)?.bytes
    if (lock && top && size < top) {
      lock.ratchet.push({ at: summary.at.slice(0, 10), bytes: size, why: `the bench passed ${setName} whole on a smaller text` })
      writeFileSync(lFile, `${JSON.stringify(locks, null, 2)}\n`)
      console.log(`===ROUTER_RATCHET=== lowered ${top} → ${size} bytes`)
    }
  }
  console.log(`===ROUTER_RECEIPT=== ${whole ? `${setName} written` : `${setName} removed: ${summary.passed}/${rows.length}`} · sets passed on this text: ${Object.keys(r.sets).join(', ') || 'none'}`)
}
