#!/usr/bin/env node
// THE ROUTER'S BENCH (node step 993, the revival of the custom element's instruction; Roma, 2026-12-20, Telegram 3232: «построить
// минимальную достаточную инструкцию для маршрутизатора и сразу перейти к тестам»). Every case is sent to a headless `claude -p` that
// carries ONLY the router's pack (lib/instructions/element-v2/router.md) — its own system prompt, no tools, no MCP, no skills — and must
// return a decision in the schema (router.schema.json). Code grades each decision by the case's assertions (the promptfoo shape) and
// counts the tokens of every call. 🔒 Nothing is executed: the decision is only read. Runs in an empty folder, so no CLAUDE.md is found.
//   node scripts/router-bench.mjs [--model sonnet] [--effort medium] [--only <case id>] [--cases <file>]
import { execFile } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'

const run = promisify(execFile)
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const one = (n, d = null) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d }
const MODEL = one('model', 'sonnet')
const EFFORT = one('effort', 'medium')
const PROMPT = join(ROOT, 'lib', 'instructions', 'element-v2', 'router.md')
const SCHEMA = readFileSync(join(ROOT, 'lib', 'instructions', 'element-v2', 'router.schema.json'), 'utf8')
const bench = JSON.parse(readFileSync(one('cases', join(ROOT, 'data', 'node', 'router-bench', 'cases.json')), 'utf8'))
const only = one('only')
const cases = bench.cases.filter((c) => !only || c.id === only)
const empty = mkdtempSync(join(tmpdir(), 'router-bench-'))

/** What code gives the router: the message, the last lines of the HQ chat, the candidates of the search by meaning. */
function inputOf(c) {
  const cand = (c.cands ?? []).map((k) => bench.candidates[k]).filter(Boolean)
  return [
    `Message: «${c.message}»`,
    'Last lines of this chat:',
    ...(c.recent?.length ? c.recent.map((l) => `- ${l}`) : ['- (none)']),
    'Candidate matters:',
    ...(cand.length ? cand.map((m) => `- ${m.id} · «${m.title}» · ${m.state} · next: ${m.next}`) : ['- (none)']),
  ].join('\n')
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
  for (const p of parts.filter((x) => x.desk === 'matter')) {
    if (!ids.has(p.matter)) fails.push(`invented or foreign matter id «${p.matter}»`)
  }
  for (const k of c.matters ?? []) {
    const id = bench.candidates[k].id
    const p = parts.find((x) => x.desk === 'matter' && x.matter === id)
    if (!p) { fails.push(`no part for matter ${k}`); continue }
    const allowed = c.kinds?.[k]
    if (allowed && !allowed.includes(p.kind)) fails.push(`kind of ${k}: ${p.kind} ∉ ${allowed.join('|')}`)
  }
  for (const p of parts.filter((x) => x.desk === 'answer' || x.desk === 'ask')) if (!String(p.reply ?? '').trim()) fails.push(`${p.desk} without a reply`)
  return fails
}

const rows = []
for (const c of cases) {
  const t0 = Date.now()
  let out = null
  let err = null
  try {
    const { stdout } = await run('claude', ['-p', inputOf(c), '--model', MODEL, '--effort', EFFORT, '--system-prompt-file', PROMPT, '--tools', '', '--strict-mcp-config', '--disable-slash-commands', '--no-session-persistence', '--output-format', 'json', '--json-schema', SCHEMA], { cwd: empty, maxBuffer: 8 * 1024 * 1024, timeout: 180_000 })
    out = JSON.parse(stdout)
  } catch (e) { err = String(e?.message ?? e).slice(0, 300) }
  const u = out?.usage ?? {}
  let decision = out?.structured_output ?? null
  if (!decision && typeof out?.result === 'string') { try { decision = JSON.parse(out.result) } catch { /* not JSON */ } }
  const fails = err ? [`run failed: ${err}`] : grade(c, decision)
  const tokens = { in: u.input_tokens ?? 0, cw: u.cache_creation_input_tokens ?? 0, cr: u.cache_read_input_tokens ?? 0, out: u.output_tokens ?? 0 }
  rows.push({ id: c.id, pass: fails.length === 0, fails, decision, tokens, start: tokens.in + tokens.cw + tokens.cr, turns: out?.num_turns ?? null, ms: Date.now() - t0 })
  console.log(`${fails.length ? '✗' : '✓'} ${c.id.padEnd(16)} start ${String(tokens.in + tokens.cw + tokens.cr).padStart(6)} · out ${String(tokens.out).padStart(4)} · ${((Date.now() - t0) / 1000).toFixed(1)}s${fails.length ? ` — ${fails.join('; ')}` : ''}`)
}
const passed = rows.filter((r) => r.pass).length
const starts = rows.map((r) => r.start).filter((x) => x > 0)
const sum = (k) => rows.reduce((a, r) => a + (r.tokens[k] ?? 0), 0)
const summary = { at: new Date().toISOString(), model: MODEL, effort: EFFORT, prompt: PROMPT, cases: rows.length, passed, startAvg: starts.length ? Math.round(starts.reduce((a, x) => a + x, 0) / starts.length) : null, startMax: starts.length ? Math.max(...starts) : null, totals: { in: sum('in'), cw: sum('cw'), cr: sum('cr'), out: sum('out') } }
const dir = join(ROOT, 'data', 'node', 'router-bench')
mkdirSync(dir, { recursive: true })
const file = join(dir, `run-${summary.at.replace(/[:.]/g, '-')}.json`)
writeFileSync(file, `${JSON.stringify({ summary, rows }, null, 2)}\n`)
console.log(`===ROUTER_BENCH=== ${passed}/${rows.length} passed · ${MODEL} ${EFFORT} · start avg ${summary.startAvg} max ${summary.startMax} · out total ${summary.totals.out} · ${file}`)
