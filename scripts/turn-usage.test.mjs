// Node step 970-1 — the face's half of the ledger: a turn's tokens read from its transcript, each API call counted once, the turn bounded
// by the person's last prompt (never by a tool's answer). A synthetic transcript in the shape Claude Code writes; no model, no network.
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const u = createRequire(import.meta.url)(join(ROOT, 'lib', 'agent-kit', 'turn-usage.cjs'))
let passed = 0
const t = (name, fn) => { try { fn(); passed++; console.log(`  ✓ ${name}`) } catch (e) { process.exitCode = 1; console.log(`  ✗ ${name}\n    ${e.message}`) } }

const usage = (i, cw, cr, out) => ({ input_tokens: i, cache_creation_input_tokens: cw, cache_read_input_tokens: cr, output_tokens: out })
const said = (text) => JSON.stringify({ type: 'user', message: { role: 'user', content: text } })
const tool = (id) => JSON.stringify({ type: 'user', message: { role: 'user', content: [{ type: 'tool_result', tool_use_id: id, content: 'ok' }] } })
const meta = JSON.stringify({ type: 'user', isMeta: true, message: { role: 'user', content: 'a hook line' } })
const ans = (id, model, us, part = 'text') => JSON.stringify({ type: 'assistant', requestId: `req-${id}`, message: { id, model, usage: us, content: [{ type: part }] } })
const lines = [
  said('the previous prompt'),
  ans('m0', 'claude-sonnet-5-5', usage(9, 9, 9, 9)),
  said('Купил уголки для ящика'),
  ans('m1', 'claude-sonnet-5-5', usage(2, 45631, 9691, 118), 'thinking'),
  ans('m1', 'claude-sonnet-5-5', usage(2, 45631, 9691, 118), 'tool_use'),
  tool('t1'),
  meta,
  ans('m2', 'claude-sonnet-5-5', usage(2, 698, 55322, 646)),
  ans('m3', 'claude-haiku-5-5', usage(5, 0, 100, 7)),
]

t('a turn: the calls since the person\'s last prompt, each message once; a tool\'s answer and a hook line never end the turn', () => {
  const turn = u.turnOf(lines)
  assert.equal(turn.calls, 3, 'm1 written twice (two content parts) is one call; m0 belongs to the previous turn')
  assert.deepEqual(turn.models['claude-sonnet-5-5'], { in: 4, cw: 46329, cr: 65013, out: 764, calls: 2 })
  assert.deepEqual(turn.models['claude-haiku-5-5'], { in: 5, cw: 0, cr: 100, out: 7, calls: 1 })
})

t('negative: counting every line (no dedupe) or stopping at a tool\'s answer would give other numbers — both are told apart', () => {
  const noTool = u.turnOf(lines.slice(0, 5))
  assert.equal(noTool.calls, 1, 'only m1 before the tool answer, once')
  assert.equal(u.isPrompt([{ type: 'tool_result' }]), false)
  assert.equal(u.isPrompt('слово'), true)
  assert.equal(u.isPrompt([{ type: 'text', text: 'x' }, { type: 'image' }]), true)
  assert.equal(u.turnOf([said('nothing answered yet')]), null, 'no call — no line in the ledger')
})

t('the record: one line per turn into logs/turns-<element>.jsonl, no word of the talk in it; a bad element or a missing transcript writes nothing', () => {
  const root = mkdtempSync(join(tmpdir(), 'turns-'))
  try {
    const tr = join(root, 'talk.jsonl')
    writeFileSync(tr, `${lines.join('\n')}\n`)
    const rec = u.record(root, 'kub97', tr, '754f5bd9-0aff-477a-95c7-5adf7e46c258', new Date('2026-12-16T01:30:00Z'))
    assert.equal(rec.calls, 3)
    const kept = readFileSync(join(root, 'logs', 'turns-kub97.jsonl'), 'utf8').trim().split('\n')
    assert.equal(kept.length, 1)
    assert.ok(!kept[0].includes('уголки') && !kept[0].includes('previous prompt'), 'the words stay in the chat')
    assert.equal(u.record(root, '../etc', tr), null)
    assert.equal(u.record(root, 'kub97', join(root, 'none.jsonl')), null)
  } finally { rmSync(root, { recursive: true, force: true }) }
})

console.log(`${passed} passed${process.exitCode ? ', FAILED' : ''}`)
