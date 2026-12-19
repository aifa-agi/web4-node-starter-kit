// 989-6 — «✅ Выполнено» on a reminder in an element's own chat: one tap, no model (Roma 2026-12-19, Telegram 2942, 2947; the storyboard's
// one button). No network: Telegram is a spy. Run: node --test lib/node/notice-done.test.mjs
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const HERE = path.dirname(fileURLToPath(import.meta.url))
const d = require('./notice-done.cjs')
const notices = require('./notices.cjs')
const follow = require('../agent-kit/reminder-follow.cjs')
const page = require('./tg-app/element-page.cjs')

const CARD = '<b>⏰ 15:30 · Пора забрать Аву и Лео</b>\nШкола в Хайбери, ворота закрывают в 15:40.'
const PLANNED = Date.UTC(2026, 11, 19, 15, 30, 0)

/** A node: «shop» with its bot (chat 42, the Canaries), the core on an HTTPS tunnel, one open reminder sent at 15:30:49 UTC. */
function node({ tunnel = true } = {}) {
  const root = mkdtempSync(path.join(tmpdir(), 'notice-done-'))
  for (const [el, chat] of [['shop', '42'], ['build', '7']]) {
    const dir = path.join(root, 'data', 'services', el, 'channel', 'telegram')
    mkdirSync(dir, { recursive: true })
    writeFileSync(path.join(dir, '.env'), `TELEGRAM_BOT_TOKEN=T-${el}\n`)
    writeFileSync(path.join(dir, 'access.json'), JSON.stringify({ allowFrom: [chat] }))
    writeFileSync(path.join(dir, 'person.json'), JSON.stringify({ lang: 'ru' }))
    writeFileSync(path.join(dir, 'zone.json'), JSON.stringify({ tz: 'Atlantic/Canary' }))
  }
  mkdirSync(path.join(root, 'logs'), { recursive: true })
  if (tunnel) writeFileSync(path.join(root, 'logs', 'tunnel.json'), JSON.stringify({ url: 'https://t.example' }))
  mkdirSync(path.join(root, 'data', 'node'), { recursive: true })
  writeFileSync(notices.file(root), JSON.stringify([{ id: 'r1', at: new Date(PLANNED + 49_000).toISOString(), from: 'shop', who: 'Рома 2', kind: 'reminder', text: 'Пора забрать Аву и Лео', seenAt: null,
    msgs: [{ bot: 'build', chat: '7', id: 10 }, { bot: 'shop', chat: '42', id: 300, body: { text: CARD, parse_mode: 'HTML', reply_markup: { inline_keyboard: [[{ text: '✅ Выполнено', web_app: { url: 'x' } }]] } } }] }]))
  return root
}
const spy = () => { const calls = []; return { calls, tg: async (token, method, body) => { calls.push({ token, method, body }); return { ok: true, result: true } } } }
const open = (root) => notices.read(root)[0]

test('the button\'s address: the core\'s one-tap page of THAT element, signed by its bot; none without a bot or an HTTPS address', () => {
  const root = node()
  const url = d.doneUrl(root, 'shop', 'r1', 'ru')
  assert.equal(url, `https://t.example/api/node/tg-app?el=shop&view=done&lang=ru&r=r1&s=${d.sig('T-shop', 'shop', 'r1')}`)
  assert.equal(d.doneUrl(root, 'nobot', 'r1'), null)
  assert.equal(d.doneUrl(node({ tunnel: false }), 'shop', 'r1'), null)
  assert.notEqual(d.sig('T-shop', 'shop', 'r1'), d.sig('T-shop', 'shop', 'r2'), 'every reminder its own signature')
})

test('one tap: the reminder closed with its moment, the card in the element\'s chat edited — its done line, no button', async () => {
  const root = node()
  const s = spy()
  const r = await d.done(root, 'shop', 'r1', d.sig('T-shop', 'shop', 'r1'), { token: 'T-shop', tg: s.tg, lang: 'ru', now: PLANNED + 30 * 60_000 + 20_000 })
  assert.deepEqual(r, { ok: true, late: 30, at: '16:00' })
  assert.ok(open(root).seenAt && open(root).doneAt === open(root).seenAt)
  assert.equal(s.calls.length, 1, 'only the element\'s own copy is edited; the main chat\'s duplicate stays')
  const [e] = s.calls
  assert.equal(e.method, 'editMessageText')
  assert.deepEqual([e.body.chat_id, e.body.message_id], ['42', 300])
  assert.equal(e.body.text, `${CARD}\n\n<b>✅ Выполнено в 16:00 · на 30 минут позже</b>`)
  assert.deepEqual(e.body.reply_markup, { inline_keyboard: [] })
  assert.deepEqual(follow.following(root, 'shop', '42', PLANNED + 31 * 60_000), [], 'the reminder stops following the talk')
})

test('negative controls: a forged link, another element\'s link, a closed reminder — nothing changes', async () => {
  const cases = [
    ['forged', 'shop', 'AAAAAAAAAAAAAAAAAAAAAA', 'T-shop', 403],
    ['signed by another bot', 'shop', d.sig('T-build', 'shop', 'r1'), 'T-shop', 403],
    ['another element', 'build', d.sig('T-build', 'build', 'r1'), 'T-build', 410],
  ]
  for (const [why, el, sg, token, status] of cases) {
    const root = node()
    const s = spy()
    const r = await d.done(root, el, 'r1', sg, { token, tg: s.tg })
    assert.equal(r.status, status, why)
    assert.equal(open(root).seenAt, null, why)
    assert.equal(s.calls.length, 0, why)
  }
  const root = node()
  const s = spy()
  const sg = d.sig('T-shop', 'shop', 'r1')
  await d.done(root, 'shop', 'r1', sg, { token: 'T-shop', tg: s.tg })
  assert.equal((await d.done(root, 'shop', 'r1', sg, { token: 'T-shop', tg: s.tg })).status, 410, 'a second tap finds it closed')
  assert.equal(s.calls.length, 1)
})

test('the late words: Russian plurals, hours, on time; English', () => {
  const ru = (m) => d.lateText(m, 'ru')
  assert.deepEqual([0, 1, 2, 5, 11, 21, 22, 25, 30].map(ru), ['', 'на 1 минуту позже', 'на 2 минуты позже', 'на 5 минут позже', 'на 11 минут позже', 'на 21 минуту позже', 'на 22 минуты позже', 'на 25 минут позже', 'на 30 минут позже'])
  assert.equal(ru(75), 'на 1 ч 15 мин позже')
  assert.equal(d.lateText(30, 'en'), '30 min late')
  assert.equal(d.doneLine('16:00', 0, 'ru'), '<b>✅ Выполнено в 16:00</b>')
})

test('the page and the door: one call with the link\'s own words; the door takes it for ANY element with a bot, custom too', () => {
  const h = page.doneHtml('ru', 'shop')
  assert.match(h, /action:'notice-done',id:q\.get\('r'\)\|\|'',sig:q\.get\('s'\)\|\|''/)
  assert.match(h, /data-block="tg-element-done"/)
  assert.match(h, /web_app_close/)
  const door = readFileSync(path.join(HERE, 'tg-app', 'element-door.ts'), 'utf8')
  assert.ok(door.indexOf('"notice-done"') > 0 && door.indexOf('"notice-done"') < door.indexOf('"not-native"'), 'handled before the natives-only part')
  assert.match(door, /if \(view === "done"\) return asksTg\.bot\(process\.cwd\(\), id\) \? elementPage\.doneHtml\(lang, id\) : null/)
})
