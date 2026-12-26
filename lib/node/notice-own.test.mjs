// 989-9 — an element's own copy of a reminder, with its matters: the core is the ONE sender in the element's chat (G1, G3), the matters
// ride the notice (G2). Pure checks of the door's field, the keyboard and the store; no network. Run: node --test lib/node/notice-own.test.mjs
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'

const require = createRequire(import.meta.url)
const own = require('./notice-own.cjs')
const notices = require('./notices.cjs')
const done = require('./notice-done.cjs')

const FILE = { thread: 'mxpdvinxf903a71f', entry: 'e-1734600000-ab', step: null, title: 'Ремонт выдвижного ящика шкафа', href: '/ru/tg/projects/home/upkeep/mxpdvinxf903a71f' }
const FILE2 = { thread: 'mxrfznot60536553', entry: 'e-1734600000-cd', step: 'mxrfzq0000000001', title: 'Заменить главный кран холодной и горячей воды в доме', href: '/ru/tg/projects/home/dom/mxrfznot60536553' }

test('the door field: absent → null; one and three matters → kept as sent; a long title clipped', () => {
  assert.deepEqual(own.ownOf(undefined), { ok: true, own: null })
  const one = own.ownOf({ text: '⏰ Как продвигается «Ремонт»?', files: [FILE] })
  assert.equal(one.ok, true)
  assert.deepEqual(one.own.files, [FILE])
  const three = own.ownOf({ files: [FILE, FILE2, { ...FILE, thread: 'mxsgbb89f06e142c', href: '/en/tg/projects/product/roadmap/mxsgbb89f06e142c' }] })
  assert.equal(three.own.files.length, 3)
  assert.equal(three.own.text, '')
  const long = own.ownOf({ files: [{ ...FILE, title: 'я'.repeat(300) }] })
  assert.equal(long.own.files[0].title.length, 120)
  assert.ok(long.own.files[0].title.endsWith('…'))
  assert.deepEqual(own.ownOf({}).own, { text: '', files: [] })
})

test('NEGATIVE: a foreign host, a climb, another file, a bad id, nine matters, a wrong shape → refused with a reason', () => {
  const bad = [
    { files: [{ ...FILE, href: 'https://evil.example/ru/tg/projects/home/upkeep/mxpdvinxf903a71f' }] },
    { files: [{ ...FILE, href: '//evil.example/tg/projects/home/upkeep/mxpdvinxf903a71f' }] },
    { files: [{ ...FILE, href: '/ru/tg/projects/../admin/mxpdvinxf903a71f' }] },
    { files: [{ ...FILE, href: '/ru/admin/home/upkeep/mxpdvinxf903a71f' }] },
    { files: [{ ...FILE, href: '/ru/tg/projects/home/upkeep/mxrfznot60536553' }] },
    { files: [{ ...FILE, thread: 'X; DROP' }] },
    { files: [{ ...FILE, step: '../x' }] },
    { files: [{ ...FILE, title: '   ' }] },
    { files: Array.from({ length: 9 }, () => FILE) },
    { files: 'all' },
    { text: 5 },
    { text: 'я'.repeat(1501) },
    'own',
    [FILE],
  ]
  for (const raw of bad) {
    const r = own.ownOf(raw)
    assert.equal(r.ok, false, JSON.stringify(raw).slice(0, 80))
    assert.ok(r.reason.length > 10)
  }
})

test('the keyboard: one row per matter — «✅ Выполнить» signed with its index and «💬 <title>» into its file', () => {
  const urls = []
  const rows = own.rowsOf([FILE, FILE2], { doneFor: (i) => { urls.push(i); return `https://core.example/api/node/tg-app?el=kub97&view=done&r=n1&f=${i}&s=x` }, origin: 'https://kub97.example.com', lang: 'ru' })
  assert.deepEqual(urls, [0, 1])
  assert.equal(rows.length, 2)
  assert.deepEqual(rows[0].map((b) => b.text), ['✅ Выполнить', '💬 Ремонт выдвижного ящика шкафа'])
  assert.equal(rows[0][1].web_app.url, 'https://kub97.example.com/ru/tg/projects/home/upkeep/mxpdvinxf903a71f')
  assert.ok([...rows[1][1].text].length <= 42 && rows[1][1].text.endsWith('…'))
  assert.match(rows[1][0].web_app.url, /&f=1&/)
  // no HTTPS core → only the file's button; no Mini App → only «Выполнено»; English words
  assert.deepEqual(own.rowsOf([FILE], { doneFor: () => null, origin: 'https://kub97.example.com' })[0].map((b) => b.text), ['💬 Ремонт выдвижного ящика шкафа'])
  assert.deepEqual(own.rowsOf([FILE], { doneFor: () => 'https://c/x', origin: null, lang: 'en' })[0].map((b) => b.text), ['✅ Done'])
  // NEGATIVE: no matters, or no address at all → null (the caller keeps its one button of 989-6)
  assert.equal(own.rowsOf([], { doneFor: () => 'https://c/x', origin: 'https://o' }), null)
  assert.equal(own.rowsOf([FILE], { doneFor: () => null, origin: null }), null)
})

test('990-1: the secretary\'s question — ONE wide button per matter, its title, into its chat with ?review=<id>', () => {
  const signed = []
  const rows = own.rowsOf([FILE, FILE2], { doneFor: (i) => { signed.push(i); return 'https://c/x' }, origin: 'https://kub97.example.com', lang: 'ru', ask: true, id: 'n7' })
  assert.equal(rows.length, 2)
  assert.deepEqual(rows.map((r) => r.length), [1, 1])
  assert.equal(rows[0][0].text, 'Ремонт выдвижного ящика шкафа')
  assert.equal(rows[0][0].web_app.url, 'https://kub97.example.com/ru/tg/projects/home/upkeep/mxpdvinxf903a71f?review=n7')
  assert.ok(!rows.flat().some((b) => /Выполнено|💬/.test(b.text)))
  assert.deepEqual(signed, [])
  // the card's settle finds the row by its file (rowIsFile reads the path before «?»)
  assert.equal(require('./reminder-door.cjs').rowIsFile(rows[0], 0, FILE.thread), true)
  // NEGATIVE: a reminder that is not the question keeps 989-9's two buttons; a question with no Mini App falls back to them too
  assert.deepEqual(own.rowsOf([FILE], { doneFor: () => 'https://c/x', origin: 'https://kub97.example.com', ask: false, id: 'n7' })[0].map((b) => b.text), ['✅ Выполнить', '💬 Ремонт выдвижного ящика шкафа'])
  assert.deepEqual(own.rowsOf([FILE], { doneFor: () => 'https://c/x', origin: null, ask: true, id: 'n7' })[0].map((b) => b.text), ['✅ Выполнить'])
})

test('the words and the origin: the leading ⏰ is never doubled; only an HTTPS origin is used', () => {
  assert.equal(own.stripClock('⏰ Пора вспомнить о делах:\n• «A»'), 'Пора вспомнить о делах:\n• «A»')
  assert.equal(own.stripClock('Заменить главный кран воды'), 'Заменить главный кран воды')
  assert.equal(own.originOf('https://kub97.throughsongs.com/en/tg'), 'https://kub97.throughsongs.com')
  assert.equal(own.originOf('http://127.0.0.1:24690/tg'), null)
  assert.equal(own.originOf('nonsense'), null)
})

test('the store keeps the matters of a reminder, and only of a reminder', () => {
  const root = mkdtempSync(path.join(tmpdir(), 'notice-own-'))
  mkdirSync(path.join(root, 'data', 'node'), { recursive: true })
  const r = notices.add(root, { kind: 'reminder', from: 'kub97', who: 'Рома 2', text: 'Пора вспомнить о делах', files: [FILE, FILE2] })
  assert.deepEqual(notices.find(root, r.id).files, [FILE, FILE2])
  const plain = notices.add(root, { kind: 'reminder', from: 'kub97', text: 'Позвонить маме' })
  assert.equal('files' in notices.find(root, plain.id), false)
  const other = notices.add(root, { kind: 'work', from: 'kub97', text: 'стоит', files: [FILE] })
  assert.equal('files' in notices.find(root, other.id), false)
})

test('the done link signs the file index: one row\'s link never closes another\'s', () => {
  const root = mkdtempSync(path.join(tmpdir(), 'notice-own-sig-'))
  const s0 = done.sig('T-kub97', 'kub97', 'n1', 0)
  const s1 = done.sig('T-kub97', 'kub97', 'n1', 1)
  assert.notEqual(s0, s1)
  assert.equal(done.signatureOk('T-kub97', 'kub97', 'n1', s0, 0), true)
  // NEGATIVE: row 0's signature with index 1, or without an index → refused
  assert.equal(done.signatureOk('T-kub97', 'kub97', 'n1', s0, 1), false)
  assert.equal(done.signatureOk('T-kub97', 'kub97', 'n1', s0, null), false)
  // a reminder without matters keeps 989-6's signature exactly
  assert.equal(done.sig('T-kub97', 'kub97', 'n1'), done.sig('T-kub97', 'kub97', 'n1', null))
  assert.equal(done.sig('T-kub97', 'kub97', 'n1', 9), done.sig('T-kub97', 'kub97', 'n1'))
  writeFileSync(path.join(root, 'x'), '')
})

test('989-14: the secretary\'s question — own.ask true kept, a non-boolean refused; a file path in a language xx-YY passes', () => {
  const q = own.ownOf({ text: 'Эти дела ещё живы?', files: [FILE], ask: true })
  assert.equal(q.ok, true)
  assert.equal(q.own.ask, true)
  assert.equal(own.ownOf({ files: [FILE] }).own.ask, undefined, 'a reminder carries no ask')
  assert.equal(own.ownOf({ files: [FILE], ask: 'yes' }).ok, false)
  const br = { ...FILE, href: `/pt-BR/tg/projects/home/upkeep/${FILE.thread}` }
  assert.equal(own.ownOf({ files: [br] }).ok, true)
  // NEGATIVE: not a language — refused
  assert.equal(own.ownOf({ files: [{ ...FILE, href: `/ptBR/tg/projects/home/upkeep/${FILE.thread}` }] }).ok, false)
  assert.equal(own.ownOf({ files: [{ ...FILE, href: `/pt-br-x/tg/projects/home/upkeep/${FILE.thread}` }] }).ok, false)
  const root = mkdtempSync(path.join(tmpdir(), 'notice-ask-'))
  mkdirSync(path.join(root, 'data', 'node'), { recursive: true })
  assert.equal(notices.add(root, { kind: 'reminder', from: 'shop', text: 'Эти дела ещё живы?', files: [FILE], ask: true }).ask, true)
  assert.equal(notices.add(root, { kind: 'work', from: 'shop', text: 'x', ask: true }).ask, undefined, 'only a reminder keeps ask')
})

test('1018: only a reminder of a custom element is heard in its own bot first; the memory, the node and every signal keep the main chat', () => {
  assert.equal(own.ownFirst({ kind: 'reminder', from: 'kub97', native: false }), true)
  for (const n of [{ kind: 'reminder', from: 'memory', native: true }, { kind: 'reminder', from: 'build', native: false }, { kind: 'load', from: 'kub97', native: false }, { kind: 'bot', from: 'kub97', native: false }]) assert.equal(own.ownFirst(n), false, JSON.stringify(n))
})
