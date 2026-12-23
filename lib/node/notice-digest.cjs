// ONE LINE FOR EVERYTHING THE ELEMENTS SAY (core step 1002). Roma, 2026-12-22, Telegram 3855: «представь что у нас сотни или 1000 элементов
// и каждой шлёт уведомление на что это будет похоже? … достаточно будет отправлять исчезающую надпись один раз в несколько минут: у вас икс
// уведомления от элементов открыть ведёт в пульт».
// What the elements say is kept as quiet notices (`notices.cjs`, QUIET) and read in the Pult; the chat holds at most ONE line about all of
// them — «🔔 У вас N уведомлений от элементов» with «📲 Открыть» into the Pult's list, sent without a sound. It is sent when something new was
// said since the last one and five minutes have passed; the next line takes the place of the last. It leaves when the person opens the list,
// when nothing is left unread, and after a day (Telegram lets a bot delete its own message for 48 hours). Telegram silent — the core's next
// minute tries again, the words are never lost: they are in the Pult. No model.
// Called by the wake door, by `sendNotice`, by the core's minute (`lib/main-agent-cron/runner.ts`) and by the Pult's door — all in the core's
// process, one after another (`globalThis`: two bundles of this file share one queue).
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const notices = require('./notices.cjs')

const EVERY_MS = 5 * 60_000
const OLD_MS = 24 * 3600_000
const QUEUE = '__web4NoticeDigest'
const file = (root) => path.join(root, 'data', 'node', 'notice-digest.json')

const WORDS = {
  ru: { line: { one: '🔔 У вас {n} уведомление от элементов', few: '🔔 У вас {n} уведомления от элементов', many: '🔔 У вас {n} уведомлений от элементов' }, open: '📲 Открыть' },
  en: { line: { one: '🔔 {n} notice from your elements', other: '🔔 {n} notices from your elements' }, open: '📲 Open' },
}

/** The line in the person's language: «🔔 У вас 7 уведомлений от элементов». */
function line(n, lang) {
  const w = (WORDS[lang] ?? WORDS.en).line
  const form = new Intl.PluralRules(WORDS[lang] ? lang : 'en').select(n)
  return (w[form] ?? w.many ?? w.other).replace('{n}', String(n))
}

/** { at — when the last line was sent, upto — the newest words it (or an opened list) covered, msgs — its messages still in the chat } */
function state(root) {
  try {
    const s = JSON.parse(fs.readFileSync(file(root), 'utf8'))
    return { at: typeof s.at === 'string' ? s.at : null, upto: typeof s.upto === 'string' ? s.upto : null, count: Number(s.count) || 0, msgs: Array.isArray(s.msgs) ? s.msgs : [] }
  } catch { return { at: null, upto: null, count: 0, msgs: [] } }
}
function save(root, s) {
  fs.mkdirSync(path.dirname(file(root)), { recursive: true })
  const tmp = `${file(root)}.tmp`
  fs.writeFileSync(tmp, `${JSON.stringify(s, null, 2)}\n`)
  fs.renameSync(tmp, file(root))
}

/** The line has somewhere to be sent and somewhere to lead: the main agent's bot with an admitted chat, and an HTTPS address of the Pult.
 *  Without it nothing is hushed — a notice goes whole, as before (`sendNotice`). */
function ready(root) {
  const tg = require('./person-asks-telegram.cjs')
  return Boolean(tg.bot(root, 'build') && tg.pultOpenUrl(root, 'en', 'words', 'all'))
}

/** Take messages out of the chat; the ones Telegram gave no answer about come back — the next minute tries them again. */
async function takeAway(root, msgs, fetchFn) {
  const { retract } = require('./notice-retract.cjs')
  const left = []
  for (const m of msgs) if ((await retract(root, [{ msgs: [m] }], { fetchFn })).silent) left.push(m)
  return left
}

/** One send to every admitted chat; the messages Telegram took. */
async function send(root, n, fetchFn) {
  const tg = require('./person-asks-telegram.cjs')
  const b = tg.bot(root, 'build')
  const lang = tg.langOf(root, 'build')
  const body = { text: line(n, lang), disable_notification: true, reply_markup: { inline_keyboard: [[{ text: (WORDS[lang] ?? WORDS.en).open, web_app: { url: tg.pultOpenUrl(root, lang, 'words', 'all') } }]] } }
  const msgs = []
  for (const chat of b.chats) {
    try {
      // 639: исчезает — not after 30 seconds: this module takes it away itself (opened, read, replaced, a day old)
      const r = await fetchFn(`https://api.telegram.org/bot${b.token}/sendMessage`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: chat, ...body }), signal: AbortSignal.timeout(10_000) })
      const j = await r.json().catch(() => null)
      if (j?.ok && Number.isInteger(j.result?.message_id)) msgs.push({ bot: 'build', chat, id: j.result.message_id })
    } catch { /* silent — the next minute */ }
  }
  return msgs
}

async function run(root, { now = Date.now(), fetchFn = fetch } = {}) {
  const s = state(root)
  const unread = notices.quietOpen(root)
  const leave = async () => { save(root, { ...s, msgs: await takeAway(root, s.msgs, fetchFn) }); return 'left' }
  if (!unread.length) return s.msgs.length ? leave() : 'nothing'
  if (s.upto && unread[0].at <= s.upto) return s.msgs.length && now - Date.parse(s.at ?? s.upto) >= OLD_MS ? leave() : 'nothing'
  if (s.at && now - Date.parse(s.at) < EVERY_MS) return 'wait'
  if (!ready(root)) return 'not-ready'
  const msgs = await send(root, unread.length, fetchFn)
  if (!msgs.length) return 'silent'
  // the new line stands first, then the last one leaves: the chat never shows none while something is unread
  save(root, { at: new Date(now).toISOString(), upto: unread[0].at, count: unread.length, msgs: [...msgs, ...(await takeAway(root, s.msgs, fetchFn))] })
  return 'sent'
}

async function runOpened(root, { fetchFn = fetch } = {}) {
  const s = state(root)
  const newest = notices.quietOpen(root)[0]?.at ?? null
  const upto = newest && (!s.upto || newest > s.upto) ? newest : s.upto
  if (!s.msgs.length && upto === s.upto) return 'nothing'
  save(root, { ...s, upto, msgs: await takeAway(root, s.msgs, fetchFn) })
  return 'left'
}

function queued(fn) {
  const next = Promise.resolve(globalThis[QUEUE]).catch(() => null).then(fn)
  globalThis[QUEUE] = next.catch(() => null)
  return next
}

/** Something quiet was kept, was read, or a minute passed: send, replace or take away the one line — or do nothing. What it did.
 * @param {string} root @param {{ now?: number, fetchFn?: typeof fetch }} [o] @returns {Promise<string>} */
const poke = (root, o) => queued(() => run(root, o))

/** The person opened the list: the line has done its work and leaves; what the list showed is never announced again.
 * @param {string} root @param {{ fetchFn?: typeof fetch }} [o] @returns {Promise<string>} */
const opened = (root, o) => queued(() => runOpened(root, o))

module.exports = { poke, opened, ready, line, state, file, EVERY_MS, OLD_MS }
