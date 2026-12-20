// 989-12 — the tap and the follow reach the matter (Roma 2026-12-19, Telegram 2942, 2947 and his storyboard: one card that follows the talk,
// «✅ Выполнено»). The element's door is a fake, Telegram is a spy, no network. Run: node --test lib/node/reminder-door.test.mjs
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'

const require = createRequire(import.meta.url)
const d = require('./notice-done.cjs')
const rd = require('./reminder-door.cjs')
const notices = require('./notices.cjs')
const follow = require('../agent-kit/reminder-follow.cjs')

const CARD = '<b>⏰ 15:30 · Пора забрать Аву и Лео</b>\nШкола в Хайбери.'
const ID = (c) => c.repeat(12)
const FILES = [
  { thread: ID('a'), entry: 'e-1766158200-aa', step: null, title: 'Забрать Аву и Лео', href: `/ru/tg/projects/life/family/${ID('a')}` },
  { thread: ID('b'), entry: 'e-1766158200-bb', step: ID('s'), title: 'Колёса на зиму', href: `/ru/tg/projects/life/car/${ID('b')}` },
]
const doneBtn = (f) => ({ text: '✅ Выполнено', web_app: { url: `https://t.example/api/node/tg-app?el=shop&view=done&lang=ru&r=r1&f=${f}&s=x` } })
const fileBtn = (x) => ({ text: `💬 ${x.title}`, web_app: { url: `https://shop.example${x.href}` } })

/** A node: «shop» with its bot (chat 42, the Canaries), one open reminder of `n` matters sent `age` ago, its copy kept with its body. */
function node({ n = 1, age = 30 * 60_000 } = {}) {
  const root = mkdtempSync(path.join(tmpdir(), 'reminder-door-'))
  const dir = path.join(root, 'data', 'services', 'shop', 'channel', 'telegram')
  mkdirSync(dir, { recursive: true })
  writeFileSync(path.join(dir, '.env'), 'TELEGRAM_BOT_TOKEN=T-shop\n')
  writeFileSync(path.join(dir, 'access.json'), JSON.stringify({ allowFrom: ['42'] }))
  writeFileSync(path.join(dir, 'person.json'), JSON.stringify({ lang: 'ru' }))
  writeFileSync(path.join(dir, 'zone.json'), JSON.stringify({ tz: 'Atlantic/Canary' }))
  mkdirSync(path.join(root, 'data', 'node', 'progress'), { recursive: true })
  const files = FILES.slice(0, n)
  const rows = files.map((x, i) => [doneBtn(i), fileBtn(x)])
  writeFileSync(notices.file(root), JSON.stringify([{ id: 'r1', at: new Date(Date.now() - age).toISOString(), from: 'shop', who: 'Рома 2', kind: 'reminder', text: 'Пора забрать Аву и Лео', seenAt: null, files,
    msgs: [{ bot: 'build', chat: '7', id: 10 }, { bot: 'shop', chat: '42', id: 300, body: { text: CARD, parse_mode: 'HTML', link_preview_options: { is_disabled: true }, reply_markup: { inline_keyboard: rows } } }] }]))
  return root
}
/** Telegram as a spy: a send answers with the next message number. */
function spy() {
  const calls = []
  let id = 1000
  return { calls, tg: async (token, method, body) => { calls.push({ method, body }); return method === 'sendMessage' ? { ok: true, result: { message_id: ++id } } : { ok: true, result: true } } } // 639: остаётся (a test's spy)
}
/** The element's door: answers in turn; every call kept. `null` — silent. */
function door(...answers) {
  const calls = []
  return { calls, door: async (root, element, body) => { calls.push({ element, body }); const a = answers.length > 1 ? answers.shift() : answers[0]; return a } }
}
const ok = (json) => ({ status: 200, json })
const tap = (root, f, o) => d.done(root, 'shop', 'r1', d.sig('T-shop', 'shop', 'r1', f), { token: 'T-shop', lang: 'ru', f, ...o })
const kept = (root) => notices.read(root)[0]
const edits = (s) => s.calls.filter((c) => c.method === 'editMessageText')
const lock = async (file, fn) => fn()

test('one file: the tap goes to the element\'s door ONCE with its entry and the reminder\'s second, then the card says done', async () => {
  const root = node()
  const s = spy()
  const el = door(ok({ ok: true, did: 'next', title: 'Забрать Аву и Лео' }))
  const r = await tap(root, 0, { tg: s.tg, door: el.door })
  assert.equal(el.calls.length, 1)
  assert.deepEqual(el.calls[0], { element: 'shop', body: { entry: FILES[0].entry, since: rd.sinceOf(kept(root)) } })
  assert.equal(r.ok, true)
  assert.equal(r.did, 'next')
  assert.equal(r.late >= 29, true)
  const [e] = edits(s)
  assert.match(e.body.text, /^<b>⏰ 15:30 · Пора забрать Аву и Лео<\/b>\nШкола в Хайбери\.\n\n<b>✅ Выполнено в \d\d:\d\d · на \d+ минут[уы]? позже<\/b>$/)
  assert.deepEqual(e.body.reply_markup, { inline_keyboard: [] })
  assert.ok(kept(root).seenAt && kept(root).doneAt, 'closed, with its moment')
  assert.equal(kept(root).files[0].why, 'done')
  assert.equal(kept(root).files[0].by, 'tap')
})

test('a second tap → 410, the door is not asked again', async () => {
  const root = node()
  const el = door(ok({ ok: true, did: 'step', title: 'x' }))
  await tap(root, 0, { tg: spy().tg, door: el.door })
  const again = await tap(root, 0, { tg: spy().tg, door: el.door })
  assert.deepEqual(again, { ok: false, reason: 'gone', status: 410 })
  assert.equal(el.calls.length, 1)
})

test('NEGATIVE: the element silent → nothing changes — no edit, the notice open, the file unmarked; the page is told', async () => {
  const root = node()
  const s = spy()
  const r = await tap(root, 0, { tg: s.tg, door: door(null).door })
  assert.deepEqual(r, { ok: false, reason: 'element-silent', status: 503 })
  assert.equal(s.calls.length, 0)
  assert.equal(kept(root).seenAt, null)
  assert.equal(kept(root).files[0].why, undefined)
})

test('NEGATIVE: a page that is not the door (an element without it: 404 of HTML) is a refusal, never «gone»', async () => {
  const root = node()
  const s = spy()
  const r = await tap(root, 0, { tg: s.tg, door: door({ status: 404, json: null }).door })
  assert.deepEqual(r, { ok: false, reason: 'element-refused', status: 502 })
  assert.equal(s.calls.length, 0)
  assert.equal(kept(root).seenAt, null)
})

test('the matter had it already (cancelled) → the card tells the truth «✖️ Отменено», closed without doneAt', async () => {
  const root = node()
  const s = spy()
  const r = await tap(root, 0, { tg: s.tg, door: door(ok({ ok: true, did: null, why: 'closed', title: 'x' })).door })
  assert.equal(r.why, 'closed')
  assert.equal(r.did, undefined)
  assert.match(edits(s)[0].body.text, /\n\n<b>✖️ Отменено<\/b>$/)
  assert.ok(kept(root).seenAt)
  assert.equal(kept(root).doneAt, undefined)
})

test('NEGATIVE: the link of one row never opens another row — its index is signed', async () => {
  const root = node({ n: 2 })
  const el = door(ok({ ok: true, did: 'step', title: 'x' }))
  const r = await d.done(root, 'shop', 'r1', d.sig('T-shop', 'shop', 'r1', 0), { token: 'T-shop', tg: spy().tg, lang: 'ru', f: 1, door: el.door })
  assert.deepEqual(r, { ok: false, reason: 'bad-signature', status: 403 })
  assert.equal(el.calls.length, 0)
})

test('two files: the first tap — its line under the card, its row gone, the other row and the overdue line stay; the last tap closes it', async () => {
  const root = node({ n: 2 })
  const s1 = spy()
  await tap(root, 1, { tg: s1.tg, door: door(ok({ ok: true, did: 'step', title: 'Колёса на зиму' })).door })
  const [e1] = edits(s1)
  assert.match(e1.body.text, /Школа в Хайбери\.\n\n<b>✅ «Колёса на зиму» — выполнено в \d\d:\d\d<\/b>\n\n<b>❗️ Срок прошёл <tg-time /)
  assert.deepEqual(e1.body.reply_markup.inline_keyboard, [[doneBtn(0), fileBtn(FILES[0])]])
  assert.equal(kept(root).seenAt, null, 'one matter still open')
  assert.match(kept(root).msgs[1].body.text, /— выполнено в \d\d:\d\d<\/b>$/, 'the kept body carries the line — the follow re-sends it')
  const s2 = spy()
  await tap(root, 0, { tg: s2.tg, door: door(ok({ ok: true, did: 'next', title: 'Забрать Аву и Лео' })).door })
  const [e2] = edits(s2)
  assert.match(e2.body.text, /выполнено в \d\d:\d\d<\/b>\n<b>✅ «Забрать Аву и Лео» — выполнено в \d\d:\d\d<\/b>$/)
  assert.deepEqual(e2.body.reply_markup, { inline_keyboard: [] })
  assert.ok(kept(root).seenAt && kept(root).doneAt)
})

test('the follow: a peek «still due» → the copy comes down as before; ONE peek with every open file', async () => {
  const root = node({ n: 2 })
  const s = spy()
  const el = door(ok({ ok: true, peek: [{ entry: FILES[0].entry, due: true, why: null }, { entry: FILES[1].entry, due: true, why: null }] }))
  await follow.onReply(root, 'shop', '42', 'T-shop', { tg: s.tg, withLock: lock, door: el.door })
  assert.equal(el.calls.length, 0, 'the first reply only counts')
  const moved = await follow.onReply(root, 'shop', '42', 'T-shop', { tg: s.tg, withLock: lock, door: el.door })
  assert.equal(el.calls.length, 1)
  assert.equal(el.calls[0].body.peek.length, 2)
  assert.deepEqual(moved, [[300, 1001]])
  assert.deepEqual(s.calls.map((c) => c.method), ['sendMessage', 'deleteMessage']) // 639: остаётся (a test's spy)
  assert.equal(s.calls[0].body.reply_markup.inline_keyboard.length, 2)
})

test('the follow: every file settled in words → NO new copy, the card edited by why, closed', async () => {
  const root = node({ n: 2 })
  const s = spy()
  const el = door(ok({ ok: true, peek: [{ entry: FILES[0].entry, due: false, why: 'done' }, { entry: FILES[1].entry, due: false, why: 'moved' }] }))
  await follow.onReply(root, 'shop', '42', 'T-shop', { tg: s.tg, withLock: lock, door: el.door })
  await follow.onReply(root, 'shop', '42', 'T-shop', { tg: s.tg, withLock: lock, door: el.door })
  assert.deepEqual(s.calls.map((c) => c.method), ['editMessageText'])
  assert.match(s.calls[0].body.text, /Школа в Хайбери\.\n\n<b>✅ «Забрать Аву и Лео» — выполнено<\/b>\n<b>↪️ «Колёса на зиму» — перенесено<\/b>$/)
  assert.deepEqual(s.calls[0].body.reply_markup, { inline_keyboard: [] })
  assert.ok(kept(root).seenAt)
  assert.equal(kept(root).doneAt, undefined, 'one of them moved, not done')
})

test('the follow: one settled, one due → the new copy carries the line and only the open row', async () => {
  const root = node({ n: 2 })
  const s = spy()
  const el = door(ok({ ok: true, peek: [{ entry: FILES[0].entry, due: true, why: null }, { entry: FILES[1].entry, due: false, why: 'quiet' }] }))
  await follow.onReply(root, 'shop', '42', 'T-shop', { tg: s.tg, withLock: lock, door: el.door })
  await follow.onReply(root, 'shop', '42', 'T-shop', { tg: s.tg, withLock: lock, door: el.door })
  const [send] = s.calls
  assert.equal(send.method, 'sendMessage') // 639: остаётся (a test's spy)
  assert.match(send.body.text, /\n\n<b>🔕 «Колёса на зиму» — без напоминаний<\/b>\n\n<b>❗️ Срок прошёл/)
  assert.deepEqual(send.body.reply_markup.inline_keyboard, [[doneBtn(0), fileBtn(FILES[0])]])
  assert.equal(kept(root).seenAt, null)
})

test('NEGATIVE: the follow with a silent door → the copy comes down exactly as before, nothing marked', async () => {
  const root = node({ n: 2 })
  const s = spy()
  const el = door(null)
  await follow.onReply(root, 'shop', '42', 'T-shop', { tg: s.tg, withLock: lock, door: el.door })
  await follow.onReply(root, 'shop', '42', 'T-shop', { tg: s.tg, withLock: lock, door: el.door })
  assert.equal(el.calls.length, 1)
  assert.deepEqual(s.calls.map((c) => c.method), ['sendMessage', 'deleteMessage']) // 639: остаётся (a test's spy)
  assert.equal(s.calls[0].body.text.startsWith(CARD), true)
  assert.equal(kept(root).files.some((x) => x.why), false)
})

test('a plain reminder (no files) is followed exactly as 989-5 does — the door is never asked', async () => {
  const root = node({ n: 0 })
  const s = spy()
  const el = door(ok({ ok: true, peek: [] }))
  await follow.onReply(root, 'shop', '42', 'T-shop', { tg: s.tg, withLock: lock, door: el.door })
  await follow.onReply(root, 'shop', '42', 'T-shop', { tg: s.tg, withLock: lock, door: el.door })
  assert.equal(el.calls.length, 0)
  assert.deepEqual(s.calls.map((c) => c.method), ['sendMessage', 'deleteMessage']) // 639: остаётся (a test's spy)
})

test('989-14: the secretary\'s question (ask) follows the talk with NO overdue line — negative control: a reminder has it', async () => {
  const root = node({ n: 1 })
  const list = notices.read(root)
  list[0].ask = true
  writeFileSync(notices.file(root), JSON.stringify(list))
  const s = spy()
  const el = door(ok({ ok: true, peek: [{ entry: FILES[0].entry, due: true, why: null }] }))
  await follow.onReply(root, 'shop', '42', 'T-shop', { tg: s.tg, withLock: lock, door: el.door })
  await follow.onReply(root, 'shop', '42', 'T-shop', { tg: s.tg, withLock: lock, door: el.door })
  assert.equal(s.calls[0].body.text, CARD)
  const r2 = node({ n: 1 })
  const s2 = spy()
  await follow.onReply(r2, 'shop', '42', 'T-shop', { tg: s2.tg, withLock: lock, door: el.door })
  await follow.onReply(r2, 'shop', '42', 'T-shop', { tg: s2.tg, withLock: lock, door: el.door })
  assert.match(s2.calls[0].body.text, /❗️ Срок прошёл/)
})

test('989-14: «review» is one of the kinds a matter run is recorded with (the week\'s table counts it)', () => {
  const mr = require('../agent-kit/matter-run.cjs')
  assert.ok(mr.KINDS.includes('review'))
})

test('989-13: the line before the person\'s message names each open matter of the reminder in THIS chat; elsewhere — nothing', async () => {
  const root = node({ n: 2 })
  const list = notices.read(root)
  list[0].files[1].why = 'done'
  writeFileSync(notices.file(root), JSON.stringify(list))
  const said = '<channel source="telegram" chat_id="42" message_id="7" user="roma" ts="2026-12-19T16:00:00Z">сделал</channel>'
  assert.equal(follow.chatOfPrompt(said), '42')
  const line = follow.openLine(root, 'shop', follow.chatOfPrompt(said))
  assert.match(line, /^⟦reminder · open · «Пора забрать Аву и Лео» · «Забрать Аву и Лео» · file a{12} · entry e-1766158200-aa · due \d\d:\d\d, 3\d min ago⟧ \(skill proactivity/)
  assert.equal(line.split('⟦').length - 1, 1, 'the settled file is not named')
  // NEGATIVE controls: the terminal (no chat), another chat, another element, a plain reminder — no line
  assert.equal(follow.chatOfPrompt('сделал'), null)
  assert.equal(follow.openLine(root, 'shop', null), null)
  assert.equal(follow.openLine(root, 'shop', '99'), null)
  assert.equal(follow.openLine(root, 'other', '42'), null)
  assert.equal(follow.openLine(node({ n: 0 }), 'shop', '42'), null)
})

test('990-3 settle: the element asks after a decision in its Mini App → ONE peek, the card edited at once, its row gone, the other stays', async () => {
  const root = node({ n: 2 })
  const s = spy()
  const el = door(ok({ ok: true, peek: [{ entry: FILES[0].entry, due: false, why: 'done' }, { entry: FILES[1].entry, due: true, why: null }] }))
  const n = await follow.settle(root, 'shop', 'r1', 'T-shop', { tg: s.tg, lang: 'ru', door: el.door })
  assert.equal(n, 1)
  assert.equal(el.calls.length, 1)
  assert.deepEqual(s.calls.map((c) => c.method), ['editMessageText'])
  assert.match(s.calls[0].body.text, /<b>✅ «Забрать Аву и Лео» — выполнено<\/b>/)
  assert.equal(s.calls[0].body.reply_markup.inline_keyboard.length, 1)
  assert.equal(kept(root).seenAt, null)
  // the second decision closes the card, no buttons left
  const s2 = spy()
  const el2 = door(ok({ ok: true, peek: [{ entry: FILES[1].entry, due: false, why: 'moved' }] }))
  assert.equal(await follow.settle(root, 'shop', 'r1', 'T-shop', { tg: s2.tg, lang: 'ru', door: el2.door }), 1)
  assert.match(s2.calls[0].body.text, /<b>↪️ «Колёса на зиму» — перенесено<\/b>$/)
  assert.deepEqual(s2.calls[0].body.reply_markup, { inline_keyboard: [] })
  assert.ok(kept(root).seenAt)
})

test('NEGATIVE 990-3 settle: nothing settled, a silent door, another element or an unknown notice → no edit', async () => {
  const root = node({ n: 2 })
  const s = spy()
  assert.equal(await follow.settle(root, 'shop', 'r1', 'T-shop', { tg: s.tg, door: door(ok({ ok: true, peek: [{ entry: FILES[0].entry, due: true, why: null }, { entry: FILES[1].entry, due: true, why: null }] })).door }), 0)
  assert.equal(await follow.settle(root, 'shop', 'r1', 'T-shop', { tg: s.tg, door: door(null).door }), 0)
  assert.equal(await follow.settle(root, 'other', 'r1', 'T-shop', { tg: s.tg, door: door(null).door }), null)
  assert.equal(await follow.settle(root, 'shop', 'nope', 'T-shop', { tg: s.tg, door: door(null).door }), null)
  assert.equal(s.calls.length, 0)
  assert.equal(kept(root).files.filter((x) => x.why).length, 0)
})
