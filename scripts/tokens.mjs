#!/usr/bin/env node
// HOW MUCH EACH ROLE OF AN ELEMENT READS (node step 993-1) — `lib/node/tokens.cjs` reads the node's own ledgers, no model, no network.
//   npm run tokens -- <element id> [--since YYYY-MM-DD] [--journals] [--json] [--save]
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
if (!id || !t.ID.test(id)) { console.log('===TOKENS_FAIL=== npm run tokens -- <element id> [--since YYYY-MM-DD] [--journals] [--json] [--save]'); process.exit(2) }
if (since && !/^\d{4}-\d{2}-\d{2}/.test(since)) { console.log('===TOKENS_FAIL=== --since YYYY-MM-DD'); process.exit(2) }

let kind = 'user'
try { kind = (JSON.parse(readFileSync(join(ROOT, 'WEB4-ITEMS-REGISTRY', 'web4-items.json'), 'utf8')).services ?? []).find((s) => s.id === id)?.kind ?? 'user' } catch { /* user */ }
const dir = paths.itemDirAt(ROOT, id, kind)

const result = { element: id, since, at: new Date().toISOString(), ledgers: t.fromLedgers(ROOT, id, since) }
if (args.includes('--journals')) result.journals = t.fromJournals(ROOT, dir, id, since)

if (args.includes('--save')) {
  const f = join(ROOT, 'data', 'node', 'tokens', `${id}-${result.at.slice(0, 10)}.json`)
  mkdirSync(dirname(f), { recursive: true })
  writeFileSync(f, `${JSON.stringify(result, null, 2)}\n`)
  result.saved = f
}

if (args.includes('--json')) { console.log(JSON.stringify(result, null, 2)); process.exit(0) }

const k = (v) => (v >= 1e6 ? `${(v / 1e6).toFixed(1)}M` : v >= 1e3 ? `${Math.round(v / 1e3)}k` : String(v))
const row = (name, b) => `  ${name.padEnd(16)} runs ${String(b.runs).padStart(4)} · calls ${String(b.calls).padStart(5)} · read ${k(b.cr).padStart(7)} · written ${k(b.cw).padStart(6)} · out ${k(b.out).padStart(6)}${b.start ? ` · start avg ${k(b.start.avg)} max ${k(b.start.max)}` : ''} · ${Object.keys(b.models).join(', ')}`
console.log(`===TOKENS=== ${id}${since ? ` since ${since}` : ''}`)
console.log('ledgers (logs/turns, matters, builds):')
for (const [name, b] of Object.entries(result.ledgers.roles)) console.log(row(name, b))
if (Object.keys(result.ledgers.faceByTrigger).length) {
  console.log('the face by what began the turn:')
  for (const [name, b] of Object.entries(result.ledgers.faceByTrigger)) console.log(row(name, b))
}
if (result.ledgers.runsWithoutTokens) console.log(`  (${result.ledgers.runsWithoutTokens} run(s) without their own tokens: stopped, or a resumed run before 970-1)`)
if (result.journals) {
  console.log('conversations (Claude Code transcripts) — the start each role carries:')
  for (const [name, b] of Object.entries(result.journals.roles)) console.log(row(name, b))
}
if (result.saved) console.log(`===TOKENS_SAVED=== ${result.saved}`)
