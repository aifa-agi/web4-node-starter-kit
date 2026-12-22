// Node step 993-1 — how much each role of an element reads: the node's own ledgers and Claude Code's transcripts, numbers and role markers
// only. A synthetic root and a synthetic home in the shapes the node and Claude Code write; no model, no network. Exit code 1 on a miss.
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const t = createRequire(import.meta.url)(join(ROOT, 'lib', 'node', 'tokens.cjs'))
let passed = 0
const test = (name, fn) => { try { fn(); passed++; console.log(`  ✓ ${name}`) } catch (e) { process.exitCode = 1; console.log(`  ✗ ${name}\n    ${e.message}`) } }
const jl = (rows) => `${rows.map((r) => (typeof r === 'string' ? r : JSON.stringify(r))).join('\n')}\n`
const SECRET = 'Купил уголки для ящика'

const root = mkdtempSync(join(tmpdir(), 'tokens-root-'))
const home = mkdtempSync(join(tmpdir(), 'tokens-home-'))
try {
  mkdirSync(join(root, 'logs'), { recursive: true })
  writeFileSync(join(root, 'logs', 'turns-kub97.jsonl'), jl([
    { at: '2026-12-19T10:00:00Z', element: 'kub97', models: { 'claude-sonnet-5-5': { in: 1, cw: 1, cr: 999, out: 1, calls: 1 } }, calls: 1 },
    { at: '2026-12-20T13:57:33Z', element: 'kub97', models: { 'claude-sonnet-5-5': { in: 8, cw: 1823, cr: 789878, out: 853, calls: 4 } }, calls: 4, start: 196976, trigger: 'telegram' },
    '{broken line',
    { at: '2026-12-20T13:50:08Z', element: 'kub97', models: { 'claude-sonnet-5-5': { in: 6, cw: 1500, cr: 586266, out: 945, calls: 3 } }, calls: 3, start: 195000, trigger: 'task' },
  ]))
  writeFileSync(join(root, 'logs', 'matters-kub97.jsonl'), jl([
    { element: 'kub97', chat: 'review-2026-12-20', why: 'clock', kind: 'review', model: 'haiku', resume: false, startedAt: '2026-12-20T10:00:03Z', result: { ok: true, turns: 5, last: SECRET, tokens: { 'claude-haiku-5-5': { in: 9, cw: 70000, cr: 126101, out: 3000, usd: 0.01 } } } },
    { element: 'kub97', chat: 'mxpdvinxf903a71f', why: 'words', model: 'haiku', resume: true, startedAt: '2026-12-20T11:00:00Z', result: { ok: true, turns: 3, last: SECRET, tokens: { 'claude-haiku-5-5': { in: 1, cw: 1, cr: 900000, out: 1 } }, own: { costUsd: 0.002, tokens: { 'claude-haiku-5-5': { in: 2, cw: 500, cr: 60000, out: 200 } } } } },
    { element: 'kub97', chat: 'mxrfznot60536553', why: 'words', model: 'haiku', resume: true, startedAt: '2026-12-20T12:00:00Z', result: { ok: true, turns: 2, last: SECRET, tokens: { 'claude-haiku-5-5': { in: 1, cw: 1, cr: 800000, out: 1 } } } },
    { element: 'kub97', chat: 'mxvs39h5ddee23fb', why: 'cover', model: 'haiku', resume: false, startedAt: '2026-12-20T11:44:21Z', result: { ok: true, turns: 5, tokens: { 'claude-haiku-5-5': { in: 8, cw: 63154, cr: 177711, out: 3624 } } } },
  ]))
  writeFileSync(join(root, 'logs', 'builds-kub97.jsonl'), jl([
    { element: 'kub97', chat: 'mxvs39h5ddee23fb', why: 'order', model: 'opus', resume: false, startedAt: '2026-12-20T11:44:30Z', result: { ok: true, turns: 60, tokens: { 'claude-opus-5-5': { in: 50, cw: 700000, cr: 11217373, out: 90000 } } } },
    { element: 'kub97', chat: 'mxvs39h5ddee23fb', why: 'order', model: 'opus', resume: false, startedAt: '2026-12-20T12:50:03Z', result: null, stopped: true },
  ]))

  test('the ledgers by role since a day: the face, the Secretary, a matter (its own share of a resumed run), a cover, the builder', () => {
    const r = t.fromLedgers(root, 'kub97', '2026-12-20')
    assert.equal(r.roles.face.runs, 2, 'the 19th left out, the broken line skipped')
    assert.equal(r.roles.face.cr, 789878 + 586266)
    assert.deepEqual(r.roles.face.start, { n: 2, avg: 195988, max: 196976 })
    assert.equal(r.faceByTrigger.telegram.runs, 1)
    assert.equal(r.roles.secretary.cr, 126101)
    assert.equal(r.roles['matter:words'].cr, 60000, 'a resumed run counts its own share, never the whole conversation')
    assert.equal(r.roles.cover.runs, 1)
    assert.equal(r.roles.builder.cr, 11217373)
    assert.equal(r.runsWithoutTokens, 2, 'NEGATIVE: a resumed run without its own share and a stopped build are named, never guessed')
  })

  // a transcript of the face and one of the Secretary, in the element's journal folder of a fake home
  const dir = join(root, 'WEB4-ITEMS', 'user', 'kub97')
  const jdir = join(home, '.claude', 'projects', t.slug(dir))
  mkdirSync(jdir, { recursive: true })
  mkdirSync(`${jdir}--builder`, { recursive: true })
  const ans = (id, cw, cr, ts) => ({ type: 'assistant', timestamp: ts, message: { id, model: 'claude-sonnet-5-5', usage: { input_tokens: 2, cache_creation_input_tokens: cw, cache_read_input_tokens: cr, output_tokens: 10 }, content: [{ type: 'text' }] } })
  writeFileSync(join(jdir, 'aaaaaaaa-face.jsonl'), jl([
    { type: 'user', timestamp: '2026-12-20T09:30:00Z', message: { content: '<pasted_content id="x">Build process: …' } },
    ans('m1', 53538, 18418, '2026-12-20T09:30:41Z'), ans('m1', 53538, 18418, '2026-12-20T09:30:41Z'),
    { type: 'user', isMeta: true, origin: { kind: 'channel' }, timestamp: '2026-12-20T13:57:15Z', message: { content: `<channel source="plugin:telegram:telegram">${SECRET}</channel>` } },
    ans('m2', 306, 196668, '2026-12-20T13:57:19Z'),
  ]))
  writeFileSync(join(jdir, 'bbbbbbbb-review.jsonl'), jl([
    { type: 'user', timestamp: '2026-12-20T10:00:03Z', message: { content: '⟦node · matter-run · clock · 10:00⟧ The matter «Утренний разбор» (review-2026-12-20): its clock entry fell due.' } },
    ans('r1', 40000, 18019, '2026-12-20T10:00:05Z'),
  ]))
  writeFileSync(join(`${jdir}--builder`, 'cccccccc-build.jsonl'), jl([
    { type: 'user', timestamp: '2026-12-20T11:44:30Z', message: { content: '⟦node · build-run · order · 11:44⟧ The build «Landing» (mxvs39h5ddee23fb): build this.' } },
    ans('b1', 57000, 506, '2026-12-20T11:44:40Z'),
  ]))

  test('the transcripts: the start each role carries, by the marker of its first line; every message counted once', () => {
    const j = t.fromJournals(root, dir, 'kub97', '2026-12-20', home)
    assert.deepEqual(j.roles.face.start, { n: 1, avg: 2 + 53538 + 18418, max: 2 + 53538 + 18418 })
    assert.equal(j.roles.face.calls, 2, 'm1 written twice is one call')
    assert.equal(j.roles.secretary.start.avg, 2 + 40000 + 18019)
    assert.equal(j.roles.builder.runs, 1, 'the builder\'s copy folder is read too')
    assert.equal(t.conversationRole('⟦node · matter-run · words · 00:19⟧ The matter «Ремонт» (mxpdvinxf903a71f): …'), 'matter:words')
    assert.equal(t.conversationRole('hello'), 'face')
  })

  test('NEGATIVE: no word of the talk in anything the reader returns', () => {
    const all = JSON.stringify({ l: t.fromLedgers(root, 'kub97'), j: t.fromJournals(root, dir, 'kub97', null, home) })
    assert.ok(!all.includes('уголки') && !all.includes(SECRET), 'the words stay where they were')
    assert.equal(t.fromLedgers(root, 'nobody').runsWithoutTokens, 0, 'an element without ledgers is empty, not an error')
  })
  // 993-12 — the router's journal (an old line without the split, a new one with it), the paid calls, the raises, the whole node
  mkdirSync(join(root, 'data', 'node', 'router-live'), { recursive: true })
  writeFileSync(join(root, 'data', 'node', 'router-live', 'kub97.jsonl'), jl([
    { at: '2026-12-19T09:00:00Z', msg: 1, desks: ['answer'], act: 'code', calls: [{ model: 'sonnet', start: 4000, out: 100, ms: 5000 }], ms: 6000 },
    { at: '2026-12-21T21:45:21Z', msg: 175, desks: ['answer'], act: 'code', calls: [{ model: 'sonnet', start: 4033, out: 483, ms: 7767 }], ms: 10896 },
    { at: '2026-12-22T01:00:00Z', msg: 180, desks: ['new', 'answer'], unsure: true, act: 'pass', why: `hand x: ${SECRET}`, calls: [{ model: 'sonnet', start: 4100, out: 300, in: 2, cw: 700, cr: 3398, usd: 0.0044, ms: 7000 }, { model: 'opus', start: 4100, out: 200, usd: 0.02, ms: 9000, err: 'timeout' }], ms: 17000 },
  ]))
  test('993-12 the router: messages by code and face, desks, calls by model, failed, the price only where the call told it', () => {
    const r = t.fromRouter(root, 'kub97', '2026-12-20')
    assert.equal(r.messages, 2, 'the 19th left out')
    assert.equal(r.code, 1); assert.equal(r.face, 1); assert.equal(r.unsure, 1)
    assert.deepEqual(r.desks, { answer: 2, new: 1 })
    assert.deepEqual(r.models, { sonnet: 2, opus: 1 })
    assert.equal(r.calls, 3); assert.equal(r.failed, 1); assert.equal(r.start, 4033 + 4100 + 4100); assert.equal(r.out, 483 + 300 + 200)
    assert.equal(r.usd, 0.0244); assert.equal(r.priced, 2, 'NEGATIVE: the old line without a price is counted, never priced')
    assert.equal(r.msAvg, Math.round((10896 + 17000) / 2))
    assert.equal(t.fromRouter(root, 'nobody').usd, null, 'no line — no price, never a zero')
  })

  test('993-12 a run\'s price: its own share, a fresh run whole, a resumed run without its share none', () => {
    assert.equal(t.runUsd({ resume: true, result: { costUsd: 0.2275, own: { costUsd: 0.0147 } } }), 0.0147)
    assert.equal(t.runUsd({ resume: false, result: { costUsd: 0.005 } }), 0.005)
    assert.equal(t.runUsd({ resume: false, result: { tokens: { a: { usd: 0.001 }, b: { usd: 0.002 } } } }), 0.003)
    assert.equal(t.runUsd({ resume: true, result: { costUsd: 0.2275 } }), null, 'NEGATIVE: the whole conversation\'s price is never one run\'s')
    const l = t.fromLedgers(root, 'kub97', '2026-12-20')
    assert.equal(l.roles.face.usd, null, 'the face: Claude Code keeps no price of a turn')
  })

  mkdirSync(join(root, 'data', 'services', 'kub97', 'usage'), { recursive: true })
  mkdirSync(join(root, 'data', 'services', 'kub97', 'matters'), { recursive: true })
  writeFileSync(join(root, 'data', 'services', 'kub97', 'usage', '2026-12-21.jsonl'), jl([
    { at: '2026-12-21T10:00:00Z', who: 'voice/transcribe', provider: 'openai', model: 'gpt-4o-mini-transcribe', ok: true, tokensIn: 300, tokensOut: 40 },
    { at: '2026-12-21T10:05:00Z', who: 'voice/transcribe', provider: 'openai', model: 'gpt-4o-mini-transcribe', ok: false, reason: 'no-funds', message: SECRET },
    { at: '2026-12-21T11:00:00Z', who: 'web-search', provider: 'exa', ok: true, for: 'kub97', payer: 'own', costMicros: 5000 },
  ]))
  writeFileSync(join(root, 'data', 'services', 'kub97', 'matters', 'raises.jsonl'), jl([
    { at: Date.parse('2026-12-19T10:00:00Z'), chat: 'm1', from: 'claude-haiku-5-5', to: 'sonnet' },
    { at: Date.parse('2026-12-21T10:00:00Z'), chat: 'm1', from: 'claude-haiku-5-5', to: 'opus', effort: 'max' },
  ]))
  test('993-12 the paid calls and the raises: refusals by the provider\'s reason, a native\'s told cost, raises from → to', () => {
    const p = t.fromUsage(t.usageLines(root, 'kub97', '2026-12-21'))
    assert.equal(p.calls, 3); assert.equal(p.refused, 1)
    assert.deepEqual(p.providers.openai.reasons, { 'no-funds': 1 })
    assert.equal(p.providers.openai.in, 300); assert.equal(p.providers.openai.usd, null, 'OpenAI tells no price per call — none')
    assert.equal(p.providers.exa.usd, 0.005)
    assert.equal(t.fromUsage(t.usageLines(root, 'kub97', '2026-12-22')).calls, 0, 'since a later day — nothing')
    const r = t.fromRaises(root, 'kub97', '2026-12-20')
    assert.equal(r.raises, 1, 'an epoch at before --since is left out'); assert.deepEqual(r.pairs, { 'haiku→opus': 1 })
  })

  mkdirSync(join(root, 'WEB4-ITEMS-REGISTRY'), { recursive: true })
  writeFileSync(join(root, 'WEB4-ITEMS-REGISTRY', 'web4-items.json'), JSON.stringify({ services: [{ id: 'kub97', kind: 'user' }, { id: 'auth', kind: 'core' }, { id: '../x' }] }))
  writeFileSync(join(root, 'logs', 'turns-build.jsonl'), jl([{ at: '2026-12-21T12:00:00Z', element: 'build', models: { 'claude-opus-5-5': { in: 10, cw: 5000, cr: 400000, out: 2000, calls: 5 } }, calls: 5, trigger: 'telegram' }]))
  test('993-12 the whole node in one answer: every element of the registry, the core\'s main agent, the quiet ones named, the totals', () => {
    const all = t.nodeOf(root, '2026-12-20')
    assert.deepEqual(Object.keys(all.elements), ['kub97']); assert.deepEqual(all.quiet, ['auth'], 'an element with nothing is named, not drawn')
    assert.equal(all.core.roles.face.cr, 400000, 'the core\'s main agent from its own turns')
    assert.equal(all.total.router.messages, 2); assert.equal(all.total.paid.refused, 1); assert.equal(all.total.raises, 1)
    assert.equal(all.total.claude.cr, 789878 + 586266 + 126101 + 60000 + 177711 + 11217373 + 400000)
    const e = all.elements.kub97
    assert.equal(e.usd, Math.round((e.roles.secretary.usd ?? 0) * 1e6 + 0.0244 * 1e6 + 0.005 * 1e6 + (e.roles.cover?.usd ?? 0) * 1e6 + (e.roles['matter:words']?.usd ?? 0) * 1e6 + (e.roles.builder?.usd ?? 0) * 1e6) / 1e6)
    assert.ok(!('../x' in all.elements), 'NEGATIVE: an id that is not an element id is never read as a path')
    const text = JSON.stringify(all)
    assert.ok(!text.includes('уголки') && !text.includes(SECRET), 'NEGATIVE: no word of the talk — a refusal\'s message and the router\'s why stay unread')
  })
} finally {
  rmSync(root, { recursive: true, force: true })
  rmSync(home, { recursive: true, force: true })
}
console.log(`===TOKENS_TEST=== ${passed} passed`)
