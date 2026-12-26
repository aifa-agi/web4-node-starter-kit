#!/usr/bin/env node
// THE LOCKS' NEGATIVE CONTROLS (node step 993-4): a guard that never failed is not a guard. Each case spoils a copy of the router's
// pack in a temporary folder — heavier than the ceiling, grown without a raise, a raise without words, a date, a message number, a step
// number, the owner's name in Cyrillic, one letter changed without a bench, a changed schema, a set below its floor, a partial pass, no
// receipt, a set never run — and the guard must refuse it for THAT reason; the clean copy and two lines that only look like history
// must pass. In `prebuild`, beside scripts/check-packs.mjs. Reads only files in git.
import { copyFileSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { bytes, checkPack, checkText, historyLines, sha, text } from './check-packs.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const SRC = join(ROOT, 'lib', 'instructions', 'element-v2')
const PACK = text(join(SRC, 'router.md'))
const SCHEMA = text(join(SRC, 'router.schema.json'))
const AT = '2026-12-20'
// the router's real ceiling (993-16 raised it above 5120 — a constant here made the whole prebuild fail): its lock, never a number of the test
const CEILING = JSON.parse(readFileSync(join(SRC, 'locks.json'), 'utf8')).packs['router.md'].ceiling
let failed = 0

/** One case: a folder with the pack (as given), its schema and a receipt; the lock as given → the guard's problems. */
function run({ pack = PACK, schema = SCHEMA, receipt = 'match', lock = {}, sets = { 'a.json': { cases: 3, passed: 3 } } }) {
  const dir = mkdtempSync(join(tmpdir(), 'check-packs-'))
  try {
    writeFileSync(join(dir, 'router.md'), pack)
    writeFileSync(join(dir, 'router.schema.json'), schema)
    const r = receipt === 'match' ? { pack: 'router.md', hash: sha(pack), schema: sha(schema), sets }
      : receipt === 'original' ? { pack: 'router.md', hash: sha(PACK), schema: sha(SCHEMA), sets } : null
    if (r) writeFileSync(join(dir, 'router.receipt.json'), JSON.stringify(r))
    const full = { ceiling: CEILING, schema: 'router.schema.json', receipt: 'router.receipt.json', sets: { 'a.json': 3 }, ratchet: [{ at: AT, bytes: bytes(PACK) }], ...lock }
    return checkPack(dir, 'router.md', full)
  } finally { rmSync(dir, { recursive: true, force: true }) }
}
const raiseTo = (n) => ({ ratchet: [{ at: AT, bytes: bytes(PACK) }, { at: AT, bytes: n, raise: { by: 'the test', words: 'a raise for this case' } }] })
// a grown copy tests history and the ratchet, never the ceiling (its own case below): the ceiling rises with it
const grown = (tail) => { const p = PACK.replace(/\n$/, '') + tail + '\n'; return { pack: p, lock: { ceiling: Math.max(CEILING, bytes(p)), ...raiseTo(bytes(p)) } } }

function expect(name, problems, needle) {
  const ok = needle === null ? problems.length === 0 : problems.some((p) => p.includes(needle))
  if (!ok) failed++
  console.log(`${ok ? '✓' : '✗'} ${name}${ok ? '' : ` — expected ${needle === null ? 'no problem' : `«${needle}»`}, got: ${problems.join(' | ') || 'nothing'}`}`)
}

const base = PACK.replace(/\n$/, '') + '\n'
const pad = base + 'x'.repeat(CEILING + 1 - bytes(base) - 1) + '\n' // exactly one byte above the ceiling
if (bytes(pad) !== CEILING + 1) { console.log(`===PACKS_TEST_FAIL=== the spoiled copy is ${bytes(pad)} bytes, not ${CEILING + 1}`); process.exit(1) }
expect('the clean copy is held', run({}), null)
expect('«no longer than» and «YYYY-MM-DD HH:MM» are not history', run(grown('\nKeep it no longer than two sentences; a time is YYYY-MM-DD HH:MM.')), null)
expect('heavier than the ceiling', run({ pack: pad, lock: raiseTo(6000) }), `above the ceiling of ${CEILING}`)
expect('grown without a raise', run({ pack: PACK.replace(/\n$/, '') + '\nOne more rule.\n' }), 'above its ratchet')
expect('a raise without the decider\'s words', run({ pack: PACK.replace(/\n$/, '') + '\nOne more rule.\n', lock: { ratchet: [{ at: AT, bytes: bytes(PACK) }, { at: AT, bytes: bytes(PACK) + 50, raise: { by: 'someone' } }] } }), 'goes up')
expect('a date in the text', run(grown('\nThis rule came on 2026-12-20.')), 'a date')
expect('a date in Russian words', run(grown('\nПравило с 20 декабря.')), 'a date')
expect('a message number', run(grown('\nAs asked in Telegram 3254.')), 'a message number')
expect('a step number', run(grown('\nSince step 993.')), 'a step number')
expect('the owner\'s name in Cyrillic', run(grown('\nТак решил Рома.')), 'the owner\'s name')
expect('a history word', run(grown('\nThis previously went to the builder.')), 'a history word')
expect('one letter changed without a bench', run({ pack: PACK.replace('router', 'routex'), receipt: 'original' }), 'is not the one its bench passed')
expect('the schema changed without a bench', run({ schema: SCHEMA.replace('"desk"', '"desks"'), receipt: 'original' }), 'schema router.schema.json is not the one')
expect('a set below its floor', run({ sets: { 'a.json': { cases: 2, passed: 2 } } }), 'its floor is 3')
expect('a partial pass', run({ sets: { 'a.json': { cases: 3, passed: 2 } } }), 'a whole pass only')
expect('a set never run on this text', run({ lock: { sets: { 'a.json': 3, 'b.json': 1 } } }), 'the set b.json has not passed')
expect('no receipt', run({ receipt: null }), 'no receipt of its bench')
// 1015: a form the reader of a decision cannot read — a list of types, a null among the values; the bench said only «no decision»
const formWith = (field) => { const f = JSON.parse(SCHEMA); f.properties.probe = field; return JSON.stringify(f) }
expect('a form with a list of types', run({ schema: formWith({ type: ['string', 'null'] }) }), 'probe: a list of types')
expect('a null deep inside a list of the form', run({ schema: formWith({ type: 'array', items: { type: 'object', properties: { term: { enum: ['a', null] } } } }) }), 'probe[].term: null')
expect('a field that may be missing and is not required is held', run({ schema: formWith({ type: 'string', maxLength: 10 }) }), null)

// 993-8: a text without a bench (the soul, the secretary's and the builder's packs, the element's instruction) — bytes and history ratchet
const SOUL = text(join(ROOT, 'lib', 'agent-kit', 'soul.md'))
function runText(body, lock = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'check-texts-'))
  try {
    writeFileSync(join(dir, 'soul.md'), body)
    return checkText(dir, 'soul.md', { ceiling: 6144, ratchet: [{ at: AT, bytes: bytes(SOUL), history: historyLines(SOUL) }], ...lock })
  } finally { rmSync(dir, { recursive: true, force: true }) }
}
const up = (body, by = 'the test', words = 'a raise for this case') => ({ ratchet: [{ at: AT, bytes: bytes(SOUL), history: historyLines(SOUL) }, { at: AT, bytes: bytes(body), history: historyLines(body), raise: { by, words } }] })
const soulPlus = (tail) => SOUL.replace(/\n$/, '') + tail + '\n'
expect('text: the soul as it is, held', runText(SOUL), null)
expect('text: one rule more without a raise', runText(soulPlus('\nOne more rule.')), 'above its ratchet of')
expect('text: one rule more with the decider\'s words', runText(soulPlus('\nOne more rule.'), up(soulPlus('\nOne more rule.'))), null)
expect('text: a raise without words', runText(soulPlus('\nOne more rule.'), up(soulPlus('\nOne more rule.'), 'someone', '')), 'goes up')
expect('text: a history line inside the same bytes (a rule swapped for a dated one)', runText(SOUL.replace('The face — secondary', 'Since 2026-12-20 the face')), 'lines of history')
expect('text: heavier than its ceiling even with a raise', runText(soulPlus('\n' + 'x'.repeat(1100)), up(soulPlus('\n' + 'x'.repeat(1100)))), 'above the ceiling of 6144')
expect('text: a shorter text is held (the ratchet only stops growth)', runText(SOUL.slice(0, 2000)), null)

if (failed) { console.log(`===PACKS_TEST_FAIL=== ${failed} case(s)`); process.exit(1) }
console.log('===PACKS_TEST_OK=== 27 cases: the clean copies held, every spoiled copy refused for its own reason')
