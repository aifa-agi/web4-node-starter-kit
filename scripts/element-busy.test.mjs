// 996: an element that says «busy» is not put to sleep in the middle of its work — and never keeps itself awake by a stale or broken mark.
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { test } from 'node:test'

const { busyOf, sleepOrder, FRESH_MS } = createRequire(import.meta.url)('../lib/node/element-busy.cjs')
const NOW = Date.parse('2026-12-22T15:00:00Z')
const root = mkdtempSync(join(tmpdir(), 'busy-'))
const mark = (id, v) => { mkdirSync(join(root, 'data', 'services', id), { recursive: true }); writeFileSync(join(root, 'data', 'services', id, 'busy.json'), typeof v === 'string' ? v : JSON.stringify(v)) }
const iso = (ms) => new Date(NOW + ms).toISOString()
process.on('exit', () => rmSync(root, { recursive: true, force: true }))

test('a fresh mark is read with its words and percent', () => {
  mark('geo', { at: iso(-30_000), what: 'the map  of Tenerife', percent: 41.6 })
  assert.deepEqual(busyOf(root, 'geo', NOW), { what: 'the map of Tenerife', percent: 42, at: iso(-30_000) })
})
test('NEGATIVE: stale, from the future, broken, without a time, no file → not busy', () => {
  mark('stale', { at: iso(-FRESH_MS - 1), what: 'x' })
  mark('future', { at: iso(FRESH_MS + 1000), what: 'x' })
  mark('broken', '{ "at": ')
  mark('timeless', { what: 'x', percent: 5 })
  for (const id of ['stale', 'future', 'broken', 'timeless', 'none']) assert.equal(busyOf(root, id, NOW), null, id)
})
test('a percent outside 0…100 is held, a missing one is null', () => {
  mark('a', { at: iso(0), percent: 900 }); mark('b', { at: iso(0), what: 'y' })
  assert.equal(busyOf(root, 'a', NOW).percent, 100)
  assert.equal(busyOf(root, 'b', NOW).percent, null)
})
const els = [{ id: 'light', mb: 100 }, { id: 'geo', mb: 400, busy: { what: 'x' } }, { id: 'heavy', mb: 300 }]
const none = () => 0
test('a busy one is never proposed for sleep, however heavy', () => {
  assert.deepEqual(sleepOrder(els, none).map((e) => e.id), ['heavy', 'light'])
})
test('in danger it goes last, after everyone else', () => {
  assert.deepEqual(sleepOrder(els, none, { danger: true }).map((e) => e.id), ['heavy', 'light', 'geo'])
})
test('NEGATIVE: with nobody busy the order is the old one — the smaller loss, then the heavier', () => {
  const loss = (e) => (e.id === 'heavy' ? 2 : 0)
  assert.deepEqual(sleepOrder(els.map(({ id, mb }) => ({ id, mb })), loss).map((e) => e.id), ['geo', 'light', 'heavy'])
})
