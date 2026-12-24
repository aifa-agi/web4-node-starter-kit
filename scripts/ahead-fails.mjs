// WHAT A MODEL READ OF A TIME AHEAD, GRADED (node step 1009): one rule for both benches — the router's (scripts/router-bench.mjs) and the ears' of a
// matter's own chat (scripts/listener-bench.mjs). `spot` — the root of the place's word, false: no place may be named; `minutes` — the number, null: none
// said; `wait` — how many of them a queue takes, null: none; `what` — the kinds that are right, false: none. A field the case does not name is not graded. 🔒 `minutes` is read as the live hook reads it: said, or from two ends.
import { createRequire } from 'node:module'
const { aheadOf } = createRequire(import.meta.url)('../lib/agent-kit/route-hook.cjs')

/** @param {Record<string, any> | null} p what came back @param {{ spot?: string | false, minutes?: number | null, wait?: number | null, what?: string[] | false }} rule → the failures */
export function aheadFails(p, rule) {
  if (!p) return []
  const got = aheadOf(p)
  const fails = []
  if ('spot' in rule) {
    if (rule.spot === false && got.spot) fails.push(`spot «${got.spot}» — no place was named`)
    if (rule.spot && !new RegExp(rule.spot, 'i').test(got.spot ?? '')) fails.push(`spot «${got.spot ?? '—'}» ≠ ${rule.spot}`)
    if (got.spot && got.spot.split(/\s+/).length > 5) fails.push(`spot is a sentence: «${got.spot}»`)
  }
  if ('minutes' in rule && (got.minutes ?? null) !== rule.minutes) fails.push(`minutes ${got.minutes ?? '—'} ≠ ${rule.minutes ?? '—'}`)
  if ('wait' in rule && (got.wait ?? null) !== rule.wait) fails.push(`wait ${got.wait ?? '—'} ≠ ${rule.wait ?? '—'}`)
  if (rule.what === false && got.what) fails.push(`what ${got.what} — no kind here`)
  if (Array.isArray(rule.what) && !rule.what.includes(got.what)) fails.push(`what ${got.what ?? '—'} ∉ ${rule.what.join('|')}`)
  return fails
}

/** The cases of a bench, `lanes` at a time, their results in the cases' own order: one after another sixty calls take ten minutes, six at a time two.
 *  @template C, R @param {C[]} cases @param {number} lanes @param {(c: C) => Promise<R>} run @returns {Promise<R[]>} */
export async function inLanes(cases, lanes, run) {
  const out = new Array(cases.length)
  let next = 0
  const lane = async () => { while (next < cases.length) { const i = next++; out[i] = await run(cases[i]) } }
  await Promise.all(Array.from({ length: Math.max(1, Math.min(lanes, cases.length)) }, lane))
  return out
}
