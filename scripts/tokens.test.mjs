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
} finally {
  rmSync(root, { recursive: true, force: true })
  rmSync(home, { recursive: true, force: true })
}
console.log(`===TOKENS_TEST=== ${passed} passed`)
