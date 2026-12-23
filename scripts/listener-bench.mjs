#!/usr/bin/env node
// THE LISTENER'S BENCH (993-10 item 11; Roma, 2026-12-21, Telegram 3497: «внутри чата с секретарём должны работать те же слушатели?», 3499:
// «Хорошо это мы утвердили»). Words written in a matter's own chat never pass the router — the matter is known. One small pack
// (lib/instructions/element-v2/listener.md) reads a form of them: a place, a time and what the day needs of it, displeasure; code acts on them at the matter's answer.
// Every case goes through the router's one bare start (lib/agent-kit/router-run.cjs, `pack: 'listener'`); code grades it. A whole pass writes
// listener.receipt.json (the pack, its schema, the cases, the model) — npm run check:packs refuses another text.
//   node scripts/listener-bench.mjs [--model haiku] [--effort medium] [--only <id>] [--times 1] [--lanes 6]
import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { aheadFails, inLanes } from './ahead-fails.mjs'
import { sha, text } from './check-packs.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const { decide } = createRequire(import.meta.url)('../lib/agent-kit/router-run.cjs')
const { inputOf } = createRequire(import.meta.url)('../lib/agent-kit/matter-listen.cjs')
const DIR = join(ROOT, 'lib', 'instructions', 'element-v2')
const args = process.argv.slice(2)
const one = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d }
const model = one('model', 'haiku'), effort = one('effort', 'medium'), only = one('only', null), times = Number(one('times', 1))
const files = { pack: join(DIR, 'listener.md'), schema: join(DIR, 'listener.schema.json'), cases: join(DIR, 'listener.cases.json') }
const before = Object.fromEntries(Object.entries(files).map(([k, f]) => [k, sha(text(f))]))
const bench = JSON.parse(readFileSync(files.cases, 'utf8'))
const cases = bench.cases.filter((c) => !only || c.id === only)

/** What a case expects against what came back → the failures (empty = pass). */
export function grade(c, d) {
  if (!d || typeof d !== 'object') return ['nothing in the schema']
  const fails = []
  const place = String(d.place ?? '').trim()
  if (Boolean(place) !== c.place) fails.push(`place ${place ? `«${place}»` : '—'}, wanted ${c.place ? 'one' : 'none'}`)
  if (place && place.split(/\s+/).length > 4) fails.push(`place is a sentence: «${place}»`)
  if ((String(d.when ?? '').trim() || null) !== c.when) fails.push(`when ${d.when ?? '—'} ≠ ${c.when ?? '—'}`)
  if (c.ahead) fails.push(...aheadFails(d, c.ahead))
  if (d.displeased !== c.displeased) fails.push(`displeased ${d.displeased} ≠ ${c.displeased}`)
  return fails
}

let bad = 0
const calls = await inLanes(Array.from({ length: times }, () => cases).flat(), Number(one('lanes', 6)), async (c) => {
  const r = await decide(inputOf({ said: c.message, now: c.now ?? bench.now, recent: c.recent ?? [] }), { model, effort, pack: 'listener', timeoutMs: 60_000 })
  const fails = r.err ? [`run failed: ${r.err}`] : grade(c, r.decision)
  if (fails.length) bad += 1
  console.log(`${fails.length ? '✗' : '✓'} ${c.id.padEnd(18)} ${(r.ms / 1000).toFixed(1)}s ${String(r.start).padStart(5)}+${String(r.tokens.out).padStart(3)} $${(r.usd ?? 0).toFixed(4)}${fails.length ? ` ✗ ${fails.join('; ')}` : ''}`)
  return r
})
const mid = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)] ?? 0
console.log(`===LISTENER_BENCH=== ${model} ${effort}: ${calls.length - bad}/${calls.length} · median ${(mid(calls.map((r) => r.ms)) / 1000).toFixed(1)} s, $${mid(calls.map((r) => r.usd ?? 0)).toFixed(4)}`)
const same = Object.entries(files).every(([k, f]) => sha(text(f)) === before[k])
if (!only && !bad && same) {
  writeFileSync(join(DIR, 'listener.receipt.json'), `${JSON.stringify({ hash: before.pack, schema: before.schema, model, effort, sets: { 'listener.cases.json': { cases: cases.length, passed: cases.length, hash: before.cases } } }, null, 2)}\n`)
  console.log('===LISTENER_RECEIPT=== written')
}
process.exit(bad ? 1 : 0)
