// Core step 1002 (Roma, 2026-12-22, Telegram 3855): what the elements say goes to the Pult's list, the chat holds one line about all of it —
// at most once in five minutes, the next in the place of the last, gone when the list is opened or read. An element's words are kept by code
// at the wake door; the main agent gets them to judge, never to send on. A fake Telegram; no network, no model.
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const req = createRequire(import.meta.url)
const notices = req(join(ROOT, 'lib', 'node', 'notices.cjs'))
const digest = req(join(ROOT, 'lib', 'node', 'notice-digest.cjs'))
const words = req(join(ROOT, 'lib', 'node', 'element-words.cjs'))
let passed = 0
const t = async (name, fn) => { try { await fn(); passed++; console.log(`  ✓ ${name}`) } catch (e) { process.exitCode = 1; console.log(`  ✗ ${name}\n    ${e.message}`) } }
const tmp = mkdtempSync(join(tmpdir(), 'digest-'))
const MIN = 60_000

/** A node of its own: its bot with one admitted chat and an HTTPS address, a Telegram that remembers what stands in the chat. */
function node(name, { bot = true, tunnel = true } = {}) {
  const root = join(tmp, name)
  const d = join(root, 'data', 'services', 'build', 'channel', 'telegram')
  mkdirSync(d, { recursive: true })
  mkdirSync(join(root, 'logs'), { recursive: true })
  if (bot) { writeFileSync(join(d, '.env'), 'TELEGRAM_BOT_TOKEN=TOKEN-build\n'); writeFileSync(join(d, 'access.json'), JSON.stringify({ allowFrom: ['11'] })); writeFileSync(join(d, 'person.json'), JSON.stringify({ lang: 'ru' })) }
  if (tunnel) writeFileSync(join(root, 'logs', 'tunnel.json'), JSON.stringify({ url: 'https://node.example' }))
  const tg = { chat: new Map(), calls: [], down: false, next: 100 }
  const fetchFn = async (url, init) => {
    const method = String(url).split('/').pop()
    const body = JSON.parse(init.body)
    tg.calls.push({ method, body })
    if (tg.down) throw new Error('no route')
    // 639: исчезает — a fake Telegram, nothing is sent
    if (method === 'sendMessage') { tg.chat.set(++tg.next, body); return { json: async () => ({ ok: true, result: { message_id: tg.next } }) } }
    if (method === 'deleteMessage') return { json: async () => ({ ok: tg.chat.delete(body.message_id) }) }
    return { json: async () => ({ ok: tg.chat.has(body.message_id) }) }
  }
  const say = (text, from = 'kub97') => notices.add(root, { kind: 'words', from, who: 'Рома 2', text })
  return { root, tg, fetchFn, say, poke: (now) => digest.poke(root, { now, fetchFn }), opened: () => digest.opened(root, { fetchFn }), line: () => [...tg.chat.values()].map((m) => m.text) }
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

await t('the line counts in Russian and in English', () => {
  assert.deepEqual([1, 3, 7, 21, 112].map((n) => digest.line(n, 'ru')), ['🔔 У вас 1 уведомление от элементов', '🔔 У вас 3 уведомления от элементов', '🔔 У вас 7 уведомлений от элементов', '🔔 У вас 21 уведомление от элементов', '🔔 У вас 112 уведомлений от элементов'])
  assert.deepEqual([1, 7].map((n) => digest.line(n, 'en')), ['🔔 1 notice from your elements', '🔔 7 notices from your elements'])
})
await t('40 words in a minute — one line; five minutes later one line about all 40, the first is gone', async () => {
  const n = node('storm')
  const at = Date.now()
  for (let i = 0; i < 40; i++) { n.say(`слова ${i}`, `el${i % 8}`); await n.poke(at + i * 1000) }
  assert.deepEqual(n.line(), ['🔔 У вас 1 уведомление от элементов'])
  assert.equal(await n.poke(at + 4 * MIN), 'wait')
  assert.equal(await n.poke(at + 5 * MIN), 'sent')
  assert.deepEqual(n.line(), ['🔔 У вас 40 уведомлений от элементов'], 'one line stands in the chat')
  const m = [...n.tg.chat.values()][0]
  assert.equal(m.disable_notification, true, 'without a sound')
  assert.equal(m.reply_markup.inline_keyboard[0][0].web_app.url, 'https://node.example/api/node/tg-app?lang=ru&open=words:all')
  assert.ok(!JSON.stringify(m).includes('слова'), 'not a word of an element is in the chat')
  // 639: исчезает — the calls the fake Telegram saw
  assert.deepEqual(n.tg.calls.map((c) => c.method), ['sendMessage', 'sendMessage', 'deleteMessage'])
})
await t('negative: nothing new — silence, however many minutes pass', async () => {
  const n = node('quiet')
  assert.equal(await n.poke(), 'nothing')
  n.say('одно слово')
  const at = Date.now()
  await n.poke(at)
  for (let i = 1; i <= 60; i++) assert.equal(await n.poke(at + i * MIN), 'nothing')
  assert.equal(n.tg.calls.length, 1)
})
await t('everything read — the line leaves', async () => {
  const n = node('read')
  n.say('готово')
  await n.poke()
  notices.seenQuiet(n.root, notices.quietOpen(n.root)[0].at)
  assert.equal(await n.poke(), 'left')
  assert.deepEqual(n.line(), [])
  assert.equal(await n.poke(), 'nothing', 'and it is not taken away twice')
})
await t('the list opened — the line leaves, the unread stay in the list and are never announced again; the next words are', async () => {
  const n = node('opened')
  const at = Date.now()
  n.say('первое')
  await n.poke(at)
  assert.equal(await n.opened(), 'left')
  assert.deepEqual(n.line(), [])
  assert.equal(notices.quietOpen(n.root).length, 1, 'opened is not read')
  assert.equal(await n.poke(at + 10 * MIN), 'nothing')
  await wait(5)
  n.say('второе')
  assert.equal(await n.poke(at + MIN), 'wait', 'five minutes since the last line hold after an opening too')
  assert.equal(await n.poke(at + 10 * MIN), 'sent')
  assert.deepEqual(n.line(), ['🔔 У вас 2 уведомления от элементов'], 'the number is the list\'s own')
})
await t('a line nobody opened leaves after a day, the words stay', async () => {
  const n = node('old')
  const at = Date.now()
  n.say('вчерашнее')
  await n.poke(at)
  assert.equal(await n.poke(at + digest.OLD_MS - MIN), 'nothing')
  assert.equal(await n.poke(at + digest.OLD_MS), 'left')
  assert.deepEqual([n.line().length, notices.quietOpen(n.root).length], [0, 1])
})
await t('Telegram silent — the next minute tries again: a line not sent, a line not taken away', async () => {
  const n = node('down')
  const at = Date.now()
  n.say('слово')
  n.tg.down = true
  assert.equal(await n.poke(at), 'silent')
  n.tg.down = false
  assert.equal(await n.poke(at + MIN), 'sent')
  notices.seenQuiet(n.root, notices.quietOpen(n.root)[0].at)
  n.tg.down = true
  await n.poke(at + 2 * MIN)
  assert.equal(n.line().length, 1, 'it still stands')
  n.tg.down = false
  assert.equal(await n.poke(at + 3 * MIN), 'left')
  assert.equal(n.line().length, 0)
  // a line the person deleted by hand is a refusal, not a silence — it is not asked for ever
  n.say('ещё')
  await n.poke(at + 9 * MIN)
  n.tg.chat.clear()
  notices.seenQuiet(n.root, notices.quietOpen(n.root)[0].at)
  await n.poke(at + 10 * MIN)
  const calls = n.tg.calls.length
  await n.poke(at + 11 * MIN)
  assert.equal(n.tg.calls.length, calls)
})
await t('ten pokes at once send one line', async () => {
  const n = node('race')
  n.say('разом')
  const did = await Promise.all(Array.from({ length: 10 }, () => n.poke()))
  assert.equal(did.filter((x) => x === 'sent').length, 1)
  assert.equal(n.line().length, 1)
})
await t('negative: no bot, or no HTTPS address of the Pult — not ready, nothing is sent', async () => {
  for (const [name, o] of [['nobot', { bot: false }], ['noaddress', { tunnel: false }]]) {
    const n = node(name, o)
    n.say('слово')
    assert.equal(digest.ready(n.root), false, name)
    assert.equal(await n.poke(), 'not-ready', name)
    assert.equal(n.tg.calls.length, 0, name)
  }
  assert.equal(digest.ready(node('isready').root), true)
})

// the wake door's half: the template's sentence (scripts/ask-core.mjs --tell), bare with the node's key and marked with an element's own
const SAID = 'Working process: ⟦node · tell-core · kub97 · 23:07⟧ Element kub97 tells the architect: «Карты готовы: «Новое место» и «Дорога».\nНужен ваш взгляд.». Pass these words to the architect where they read you now, naming kub97 (skill answer-element). Nothing else: no plan, no build.'
const KEYED = `⟦node · from element kub97 — its own words⟧\n${SAID.replace(/⟦/g, '[').replace(/⟧/g, ']')}`
await t('an element\'s words are read out of its sentence, whole, with either key (negative: a question, a need, a task are none)', () => {
  const whole = 'Карты готовы: «Новое место» и «Дорога».\nНужен ваш взгляд.'
  assert.equal(words.wordsOf(SAID), whole)
  assert.equal(words.wordsOf(KEYED), whole)
  for (const x of ['Build process: Element kub97 asks about the node\'s architecture: «which door?». Answer from the core\'s instruction', 'Element kub97 needs a capability: «поиск» — need need-1', 'Поставь элементу задачу', '', null]) assert.equal(words.wordsOf(x), null)
})
await t('they are kept under the element the door knows; the main agent\'s line carries the node\'s own mark and forbids sending them on', () => {
  const n = node('take')
  const r = words.take(n.root, { from: 'kub97', who: 'Рома 2', text: KEYED, running: true })
  const [kept] = notices.quietOpen(n.root)
  assert.deepEqual([kept.id, kept.kind, kept.from, kept.who, kept.quiet, kept.away], [r.id, 'words', 'kub97', 'Рома 2', true, undefined])
  assert.match(r.line, /^Working process: ⟦node · tell-core · kub97 · \d\d:\d\d⟧ Element kub97 tells the architect: «Карты готовы/)
  assert.match(r.line, /never send them on/)
  assert.ok(!/Pass these words/.test(r.line))
  // negative: a question goes on as before; the core itself and a made-up name are no element
  assert.equal(words.take(n.root, { from: 'kub97', text: 'Element kub97 asks about …', running: true }), null)
  assert.equal(words.take(n.root, { from: 'build', text: SAID, running: true }), null)
  assert.equal(words.take(n.root, { from: '../core', text: SAID, running: true }), null)
  assert.equal(words.take(n.root, { text: SAID, running: true }), null)
  assert.equal(notices.quietOpen(n.root).length, 1)
})
await t('words that came while the main agent slept wait for it once; words it heard live do not', async () => {
  const n = node('away')
  words.take(n.root, { from: 'kub97', who: 'Рома 2', text: SAID, running: true })
  assert.deepEqual(words.unheard(n.root), [])
  words.take(n.root, { from: 's1f03', who: 'Геохрон', text: SAID.replace('Карты готовы', 'План готов'), running: false })
  const list = words.unheard(n.root)
  assert.deepEqual(list.map((x) => x.from), ['s1f03'])
  words.heard(n.root, list.at(-1).at)
  assert.deepEqual(words.unheard(n.root), [])
  assert.equal(notices.quietOpen(n.root).length, 2, 'the person\'s list is not touched by the agent\'s reading')
})
await t('the Pult\'s glance: how many, from how many, three names at most (negative: nothing unread → null)', () => {
  const n = node('glance')
  assert.equal(words.glance(n.root), null)
  notices.add(n.root, { kind: 'reminder', from: 'kub97', text: 'Позвонить' })
  assert.equal(words.glance(n.root), null, 'a reminder is not the elements\' words')
  for (const [from, who] of [['a1', 'Почта'], ['a2', 'Сайт'], ['a3', 'Дизайн'], ['a4', 'Геохрон'], ['a1', 'Почта']]) notices.add(n.root, { kind: 'words', from, who, text: 'готово' })
  const g = words.glance(n.root)
  assert.deepEqual([g.n, g.els, g.names], [5, 4, ['Почта', 'Геохрон', 'Дизайн']])
  assert.deepEqual(words.glance(n.root, (id) => id.toUpperCase()).names, ['A1', 'A4', 'A3'], 'the name of today, not of the day it was said')
})

rmSync(tmp, { recursive: true, force: true })
console.log(process.exitCode ? `===NOTICE_DIGEST_FAILED=== ${passed} passed` : `===NOTICE_DIGEST_OK=== ${passed} passed`)
