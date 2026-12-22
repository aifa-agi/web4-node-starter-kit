#!/usr/bin/env node
// HOW MUCH EACH ROLE OF AN ELEMENT READS (node step 993-1) — `lib/node/tokens.cjs` reads the node's own ledgers, no model, no network.
//   npm run tokens -- <element id> [--since YYYY-MM-DD] [--journals] [--json] [--save]
//   npm run tokens -- --node [--since YYYY-MM-DD] [--json]    993-12 (Roma 3519: «один целостный ответ»): every element of the node and
//                                                             the core's main agent in ONE answer — roles, the router, paid calls, raises,
//                                                             the price where the CLI or the provider told it
//     --journals  also Claude Code's transcripts: the START of every conversation (what a role carries before it works), by role
//     --save      the result into data/node/tokens/<element>-<date>.json — the baseline «before» of step 993 and every comparison after
// Prints only numbers and role names: never a word of the talk.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const require = createRequire(import.meta.url)
const t = require(join(ROOT, 'lib', 'node', 'tokens.cjs'))
const paths = require(join(ROOT, 'lib', 'web4-items', 'paths.cjs'))

const args = process.argv.slice(2)
const id = args.find((a) => !a.startsWith('--') && args[args.indexOf(a) - 1] !== '--since')
const one = (name) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : null }
const since = one('since')
const k = (v) => (v >= 1e6 ? `${(v / 1e6).toFixed(1)}M` : v >= 1e3 ? `${Math.round(v / 1e3)}k` : String(v))
const usd = (v) => (Number.isFinite(v) ? `$${v.toFixed(v < 1 ? 4 : 2)}` : '$?')

if (args.includes('--node')) {
  if (since && !/^\d{4}-\d{2}-\d{2}/.test(since)) { console.log('===TOKENS_FAIL=== --since YYYY-MM-DD'); process.exit(2) }
  const all = { at: new Date().toISOString(), ...t.nodeOf(ROOT, since) }
  if (args.includes('--json')) { console.log(JSON.stringify(all, null, 2)); process.exit(0) }
  const roles = (r) => Object.entries(r).map(([name, b]) => `${name} ${b.runs}× read ${k(b.cr)} out ${k(b.out)}${Number.isFinite(b.usd) ? ` ${usd(b.usd)}` : ''}`).join(' · ')
  console.log(`===TOKENS_NODE===${since ? ` since ${since}` : ''} · Claude ${all.total.claude.runs} runs, read ${k(all.total.claude.cr)}, written ${k(all.total.claude.cw)}, out ${k(all.total.claude.out)} · router ${all.total.router.messages} messages · paid calls ${all.total.paid.calls} (refused ${all.total.paid.refused}) · raises ${all.total.raises} · told price ${usd(all.total.usd)}`)
  console.log(`  core (main agent): ${roles(all.core.roles) || 'nothing'}${all.core.paid.calls ? ` · paid ${all.core.paid.calls} (refused ${all.core.paid.refused})` : ''}`)
  for (const [el, e] of Object.entries(all.elements)) {
    const r = e.router
    const paid = Object.entries(e.paid.providers).map(([p, x]) => `${p} ${x.calls}${x.refused ? ` (refused ${x.refused}: ${Object.entries(x.reasons).map(([w, c]) => `${w} ${c}`).join(', ')})` : ''}${Number.isFinite(x.usd) ? ` ${usd(x.usd)}` : ''}`).join(', ')
    const routerText = r.messages ? ` · router ${r.messages} (code ${r.code}, face ${r.face}${r.unsure ? `, unsure ${r.unsure}` : ''}; ${r.calls} calls${r.failed ? `, failed ${r.failed}` : ''}; start ${k(r.start)} out ${k(r.out)}${Number.isFinite(r.usd) ? ` ${usd(r.usd)}` : ''}; ${Math.round((r.msAvg ?? 0) / 100) / 10} s avg)` : ''
    const raisesText = e.raises.raises ? ` · raises ${Object.entries(e.raises.pairs).map(([p, c]) => `${p} ${c}`).join(', ')}` : ''
    console.log(`  ${el}: ${roles(e.roles) || 'no runs'}${routerText}${paid ? ` · paid ${paid}` : ''}${raisesText} · told ${usd(e.usd)}`)
  }
  if (all.quiet.length) console.log(`  quiet: ${all.quiet.join(', ')}`)
  console.log(`  no price told: ${all.unpriced}`)
  process.exit(0)
}
if (!id || !t.ID.test(id)) { console.log('===TOKENS_FAIL=== npm run tokens -- <element id> [--since YYYY-MM-DD] [--journals] [--json] [--save] | --node [--since YYYY-MM-DD] [--json]'); process.exit(2) }
if (since && !/^\d{4}-\d{2}-\d{2}/.test(since)) { console.log('===TOKENS_FAIL=== --since YYYY-MM-DD'); process.exit(2) }

let kind = 'user'
try { kind = (JSON.parse(readFileSync(join(ROOT, 'WEB4-ITEMS-REGISTRY', 'web4-items.json'), 'utf8')).services ?? []).find((s) => s.id === id)?.kind ?? 'user' } catch { /* user */ }
const dir = paths.itemDirAt(ROOT, id, kind)

const result = { element: id, since, at: new Date().toISOString(), ledgers: t.fromLedgers(ROOT, id, since), router: t.fromRouter(ROOT, id, since), paid: t.fromUsage(t.usageLines(ROOT, id, since)), raises: t.fromRaises(ROOT, id, since) }
if (args.includes('--journals')) result.journals = t.fromJournals(ROOT, dir, id, since)

if (args.includes('--save')) {
  const f = join(ROOT, 'data', 'node', 'tokens', `${id}-${result.at.slice(0, 10)}.json`)
  mkdirSync(dirname(f), { recursive: true })
  writeFileSync(f, `${JSON.stringify(result, null, 2)}\n`)
  result.saved = f
}

if (args.includes('--json')) { console.log(JSON.stringify(result, null, 2)); process.exit(0) }

const row = (name, b) => `  ${name.padEnd(16)} runs ${String(b.runs).padStart(4)} · calls ${String(b.calls).padStart(5)} · read ${k(b.cr).padStart(7)} · written ${k(b.cw).padStart(6)} · out ${k(b.out).padStart(6)}${b.start ? ` · start avg ${k(b.start.avg)} max ${k(b.start.max)}` : ''}${Number.isFinite(b.usd) ? ` · told ${usd(b.usd)}` : ''} · ${Object.keys(b.models).join(', ')}`
console.log(`===TOKENS=== ${id}${since ? ` since ${since}` : ''}`)
console.log('ledgers (logs/turns, matters, builds):')
for (const [name, b] of Object.entries(result.ledgers.roles)) console.log(row(name, b))
if (Object.keys(result.ledgers.faceByTrigger).length) {
  console.log('the face by what began the turn:')
  for (const [name, b] of Object.entries(result.ledgers.faceByTrigger)) console.log(row(name, b))
}
if (result.router.messages) console.log(`the router: ${result.router.messages} messages (code ${result.router.code}, face ${result.router.face}), ${result.router.calls} calls ${JSON.stringify(result.router.models)}, start ${k(result.router.start)}, out ${k(result.router.out)}${Number.isFinite(result.router.usd) ? `, told ${usd(result.router.usd)}` : ''}`)
if (result.paid.calls) console.log(`paid calls: ${result.paid.calls} (refused ${result.paid.refused}) ${JSON.stringify(Object.fromEntries(Object.entries(result.paid.providers).map(([p, x]) => [p, x.calls])))}`)
if (result.raises.raises) console.log(`raises: ${JSON.stringify(result.raises.pairs)}`)
if (result.ledgers.runsWithoutTokens) console.log(`  (${result.ledgers.runsWithoutTokens} run(s) without their own tokens: stopped, or a resumed run before 970-1)`)
if (result.journals) {
  console.log('conversations (Claude Code transcripts) — the start each role carries:')
  for (const [name, b] of Object.entries(result.journals.roles)) console.log(row(name, b))
}
if (result.saved) console.log(`===TOKENS_SAVED=== ${result.saved}`)
