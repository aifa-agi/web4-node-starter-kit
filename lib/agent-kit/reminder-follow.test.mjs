// 989-5 — the open reminder follows the talk (Roma 2026-12-19, Telegram 2942, 2947: «предыдущее напоминание всегда удаляется, чтобы в
// ленте переписки оставалось только одно последнее»). No network: Telegram is a spy. Run: node --test lib/agent-kit/reminder-follow.test.mjs
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'

const require = createRequire(import.meta.url)
const f = require('./reminder-follow.cjs')
const p = require('./progress.cjs')
const notices = require('../node/notices.cjs')

const CARD = '<b>⏰ 15:30 · Пора забрать Аву и Лео</b>\nШкола в Хайбери, ворота закрывают в 15:40.'
const MARKUP = { inline_keyboard: [[{ text: '📲 Открыть', web_app: { url: 'https://kub97.example/tg?open=notice:r1' } }]] }

/** A node: the element «shop» with its bot (chat 42, zone of the Canaries) and one open reminder, its copy kept with its body. */
function node({ age = 60_000, seen = false, body = true } = {}) {
  const root = mkdtempSync(path.join(tmpdir(), 'reminder-follow-'))
  for (const [el, chat] of [['shop', '42'], ['build', '7']]) {
    const dir = path.join(root, 'data', 'services', el, 'channel', 'telegram')
    mkdirSync(dir, { recursive: true })
    writeFileSync(path.join(dir, '.env'), `TELEGRAM_BOT_TOKEN=T-${el}\n`)
    writeFileSync(path.join(dir, 'access.json'), JSON.stringify({ allowFrom: [chat] }))
    writeFileSync(path.join(dir, 'person.json'), JSON.stringify({ lang: 'ru' }))
    writeFileSync(path.join(dir, 'zone.json'), JSON.stringify({ tz: 'Atlantic/Canary' }))
    writeFileSync(path.join(dir, 'bot.pid'), String(process.pid))
  }
  mkdirSync(path.join(root, 'data', 'node', 'progress'), { recursive: true })
  const at = new Date(Date.now() - age).toISOString()
  const copy = { bot: 'shop', chat: '42', id: 300, ...(body ? { body: { text: CARD, parse_mode: 'HTML', link_preview_options: { is_disabled: true }, reply_markup: MARKUP } } : {}) }
  writeFileSync(notices.file(root), JSON.stringify([{ id: 'r1', at, from: 'shop', who: 'Рома 2', kind: 'reminder', text: 'Пора забрать Аву и Лео', seenAt: seen ? at : null,
    msgs: [{ bot: 'build', chat: '7', id: 10 }, copy] }]))
  return root
}

/** Telegram as a spy: every call kept in order; a send answers with the next message number (or with `refuse` once). */
function spy({ refuse = null } = {}) {
  const calls = []
  let id = 1000
  let refused = false
  const tg = async (token, method, body) => {
    calls.push({ token, method, body })
    if (method === 'sendMessage' && refuse && !refused) { refused = true; return { ok: false, description: refuse } } // 639: остаётся (a test's spy of the follow's copy)
    return method === 'sendMessage' ? { ok: true, result: { message_id: ++id } } : { ok: true, result: true } // 639: остаётся (a test's spy of the follow's copy)
  }
  globalThis.fetch = async (url, init) => {
    const [, token, method] = /\/bot([^/]+)\/(\w+)$/.exec(String(url)) ?? []
    return { json: async () => tg(token, method, JSON.parse(init.body)) }
  }
  p.impl.vanishLater = () => {}
  return { calls, tg }
}
const withLock = async (file, fn) => fn()
const copyOf = (root) => notices.read(root)[0].msgs.find((m) => m.bot === 'shop')
const reply = (id, chat = '42') => ({ hook_event_name: 'PostToolUse', tool_name: 'mcp__plugin_telegram_telegram__reply', tool_input: { chat_id: chat, text: 'ok' }, tool_response: `sent (id: ${id})`, session_id: 's-1' })

test('the card is the storyboard\'s: the bold «⏰ HH:MM · first line», the other words, the live overdue line', () => {
  assert.equal(f.cardHtml('Пора забрать Аву и Лео\nШкола в Хайбери, ворота закрывают в 15:40.', '15:30'), CARD)
  assert.equal(f.cardHtml('a <b> & c', '09:05'), '<b>⏰ 09:05 · a &lt;b&gt; &amp; c</b>')
  const at = Date.UTC(2026, 11, 19, 15, 30, 49)
  const unix = Date.UTC(2026, 11, 19, 15, 30, 0) / 1000
  assert.equal(f.overdueHtml(at, '15:30', 'ru'), `<b>❗️ Срок прошёл <tg-time unix="${unix}" format="r">в 15:30</tg-time></b>`)
  assert.equal(f.overdueHtml(at, '15:30', 'en'), `<b>❗️ Was due <tg-time unix="${unix}" format="r">at 15:30</tg-time></b>`)
  assert.equal(f.overdueHtml(at, '15:30', 'ru', false), '<b>❗️ Срок прошёл в 15:30</b>')
  assert.equal(f.hhmmAt(node(), 'shop', at), '15:30', 'the Canaries are on UTC in December')
})

test('every second reply the reminder comes down: a silent new copy first, then the old one deleted; one copy stays', async () => {
  const root = node()
  const s = spy()
  const go = () => f.onReply(root, 'shop', '42', 'T-shop', { tg: s.tg, withLock, lang: 'ru' })
  assert.deepEqual(await go(), [])
  assert.equal(s.calls.length, 0, 'the first reply moves nothing')
  assert.deepEqual(await go(), [[300, 1001]])
  const [send, del] = s.calls
  assert.equal(send.method, 'sendMessage') // 639: остаётся (a test's spy of the follow's copy)
  assert.equal(send.body.disable_notification, true)
  assert.equal(send.body.chat_id, '42')
  assert.deepEqual(send.body.reply_markup, MARKUP)
  assert.ok(send.body.text.startsWith(`${CARD}\n\n<b>❗️ Срок прошёл <tg-time unix="`))
  assert.deepEqual([del.method, del.body], ['deleteMessage', { chat_id: '42', message_id: 300 }])
  assert.equal(copyOf(root).id, 1001)
  assert.equal(copyOf(root).body.text, CARD, 'the kept body never collects overdue lines')
  await go()
  assert.deepEqual(await go(), [[1001, 1002]], 'the next surfacing deletes the copy that is really there')
  assert.equal(s.calls.at(-1).body.message_id, 1001)
  assert.equal(notices.read(root)[0].msgs.find((m) => m.bot === 'build').id, 10, 'the main chat\'s duplicate never moves')
})

test('negative controls: another chat, «Понятно», an old reminder or one sent before 989-5 — nothing moves', async () => {
  for (const [why, root, chat] of [['another chat', node(), '99'], ['seen', node({ seen: true }), '42'], ['13 hours old', node({ age: 13 * 3600_000 }), '42'], ['no kept body', node({ body: false }), '42']]) {
    const s = spy()
    for (let i = 0; i < 4; i++) await f.onReply(root, 'shop', chat, 'T-shop', { tg: s.tg, withLock, lang: 'ru' })
    assert.equal(s.calls.length, 0, why)
  }
})

test('a refused date entity: the same line without it — the reminder never loses its copy', async () => {
  const root = node()
  const s = spy({ refuse: "Bad Request: can't parse entities: unsupported tag" })
  await f.onReply(root, 'shop', '42', 'T-shop', { tg: s.tg, withLock })
  await f.onReply(root, 'shop', '42', 'T-shop', { tg: s.tg, withLock })
  const sends = s.calls.filter((c) => c.method === 'sendMessage') // 639: остаётся (a test's spy of the follow's copy)
  assert.equal(sends.length, 2)
  assert.ok(!sends[1].body.text.includes('<tg-time'))
  assert.equal(s.calls.at(-1).method, 'deleteMessage')
})

test('the hook: a working process brings the reminder down after its second reply, and never cleans its replies', async () => {
  const root = node()
  const s = spy()
  await p.onPost(root, 'shop', reply(100), 'work')
  await p.onPost(root, 'shop', reply(101), 'work')
  const methods = s.calls.map((c) => c.method)
  assert.deepEqual(methods, ['sendMessage', 'deleteMessage']) // 639: остаётся (a test's spy of the follow's copy)
  assert.equal(s.calls[0].token, 'T-shop')
  assert.equal(copyOf(root).id, 1001)
})

test('the hook in a build: the card of 915-10 comes down first, the reminder after it — the reminder is the last message', async () => {
  const root = node()
  const s = spy()
  await p.onPrompt(root, 'shop')
  await p.onPost(root, 'shop', reply(100), 'build')
  await p.rememberCard(root, 'shop', '42', 101, { chat_id: '42', text: 'card', reply_markup: { inline_keyboard: [] } })
  await p.onPost(root, 'shop', reply(102), 'build')
  const sends = s.calls.filter((c) => c.method === 'sendMessage').map((c) => c.body.text) // 639: остаётся (a test's spy of the follow's copy)
  const card = sends.indexOf('card')
  const reminder = sends.findIndex((t) => t.startsWith(CARD))
  assert.ok(card >= 0 && reminder > card, `card at ${card}, reminder at ${reminder}`)
})

test('the main agent never follows: its replies move no reminder', async () => {
  const root = node()
  const s = spy()
  const list = notices.read(root)
  list[0].from = 'build'
  list[0].msgs = [{ bot: 'build', chat: '7', id: 300, body: { text: CARD, parse_mode: 'HTML' } }]
  writeFileSync(notices.file(root), JSON.stringify(list))
  for (const id of [100, 101, 102]) await p.onPost(root, 'build', { ...reply(id, '7') }, 'build')
  assert.ok(!s.calls.some((c) => c.method === 'deleteMessage' && c.body.message_id === 300))
  assert.ok(!readFileSync(notices.file(root), 'utf8').includes('"id":1001'))
})
