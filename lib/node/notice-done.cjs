'use strict'
// «ВЫПОЛНЕНО» ON A REMINDER IN AN ELEMENT'S OWN CHAT — ONE TAP, NO MODEL (node step 989-6). Roma 2026-12-19, Telegram 2942, 2947 and his
// storyboard (`data/services/s1f03/geochron-landing/secretary.ru.html`, REM: one button «✅ Выполнено»): the person taps, the card says
// when it was done and how late, and the reminder stops following the talk (989-5).
// Why a web_app button: the official Telegram plugin answers and drops every press but its own `perm:` ones, and while the element's
// session runs only the plugin reads that bot (989-main.md, facts) — a callback would never reach the node.
// The button opens the core's one-purpose page of THAT element (`/api/node/tg-app?el=<id>&view=done`, like 898-5's `view=claude`), locked
// by its own bot: the launch data signed with its token, the person among the chats it admitted (`element-door.ts`). The page posts
// `notice-done` with the reminder's id and the link's signature — an HMAC of the element and the id keyed by that bot's token, which only
// the node and Telegram hold: a forged or foreign link does nothing.
// 🔒 The element's own calendar is never written here (967: moving its entry is the element's act); the card is the core's own message.
// 🔒 No line to the element's agent from here — only agents talk to agents (CLAUDE.md §6); the secretary's replan after «Выполнено» waits
//    for its own door (Geochron's «check», secretary TZ §12).
const crypto = require('node:crypto')
const notices = require('./notices.cjs')

// 989-9: a reminder of several matters has a button per file — its index `f` is signed too, so one row's link never closes another's
const fOf = (f) => (Number.isInteger(f) && f >= 0 && f < 8 ? f : null)
const sig = (token, element, id, f = null) => crypto.createHmac('sha256', String(token)).update(`notice-done:${element}:${id}${fOf(f) === null ? '' : `:${fOf(f)}`}`).digest('base64url').slice(0, 22)

/** The «✅ Выполнено» button's address for a reminder of `element`, or null without its bot or an HTTPS address of the core. `f` — the
 *  file's index of a reminder of matters (989-9), signed with it. */
function doneUrl(root, element, id, lang = 'ru', f = null) {
  const tg = require('./person-asks-telegram.cjs')
  const bot = tg.bot(root, element)
  const base = tg.httpsBase(root)
  if (!bot || !base || !id) return null
  return `${base}/api/node/tg-app?el=${encodeURIComponent(element)}&view=done&lang=${lang === 'en' ? 'en' : 'ru'}&r=${encodeURIComponent(id)}${fOf(f) === null ? '' : `&f=${fOf(f)}`}&s=${sig(bot.token, element, id, f)}`
}

function signatureOk(token, element, id, s, f = null) {
  const want = Buffer.from(sig(token, element, id, f))
  const got = Buffer.from(String(s ?? ''))
  return got.length === want.length && crypto.timingSafeEqual(got, want)
}

/** «на 30 минут позже» / «30 min late»; under a minute — on time, ''. */
function lateText(min, lang = 'ru') {
  if (!(min >= 1)) return ''
  const h = Math.floor(min / 60)
  const m = min % 60
  if (lang === 'en') return h ? `${h} h ${m} min late` : `${min} min late`
  if (h) return `на ${h} ч ${m} мин позже`
  const m10 = min % 10
  const m100 = min % 100
  const word = m10 === 1 && m100 !== 11 ? 'минуту' : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? 'минуты' : 'минут'
  return `на ${min} ${word} позже`
}

/** The card's last line: «✅ Выполнено в 16:00 · на 30 минут позже». */
function doneLine(hhmm, min, lang = 'ru') {
  const late = lateText(min, lang)
  return `<b>✅ ${lang === 'en' ? 'Done at' : 'Выполнено в'} ${hhmm}${late ? ` · ${late}` : ''}</b>`
}

async function tgCall(token, method, body) {
  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/${method}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(10_000) })
    return await r.json()
  } catch { return { ok: false } }
}

/**
 * The person tapped «Выполнено»: the signature checked, the reminder closed (like «Понятно»: the follow stops, the Mini Apps forget it,
 * `doneAt` kept) and its copies in the element's own chat edited — the card, its done line, no button.
 * @param {{ token: string, tg?: (token: string, method: string, body: object) => Promise<any>, lang?: string, now?: number, f?: number | null }} o
 * @returns {Promise<{ ok: true, late: number, at: string } | { ok: false, reason: string, status: number }>}
 */
async function done(root, element, id, s, { token, tg = tgCall, lang = 'ru', now = Date.now(), f = null }) {
  if (!token || !signatureOk(token, element, id, s, f)) return { ok: false, reason: 'bad-signature', status: 403 }
  const n = notices.read(root).find((x) => x.id === id)
  if (!n || n.from !== element || n.kind !== 'reminder' || n.seenAt) return { ok: false, reason: 'gone', status: 410 }
  const follow = require('../agent-kit/reminder-follow.cjs')
  const late = Math.max(0, Math.floor((now - Math.floor(Date.parse(n.at) / 60_000) * 60_000) / 60_000))
  const hhmm = follow.hhmmAt(root, element, now)
  if (!notices.seen(root, id, { from: element, done: true })) return { ok: false, reason: 'gone', status: 410 }
  for (const m of (n.msgs ?? []).filter((x) => x.bot === element && x.body && typeof x.body.text === 'string')) {
    await tg(token, 'editMessageText', { chat_id: m.chat, message_id: m.id, text: `${m.body.text}\n\n${doneLine(hhmm, late, lang)}`, parse_mode: 'HTML',
      link_preview_options: { is_disabled: true }, reply_markup: { inline_keyboard: [] } })
  }
  return { ok: true, late, at: hhmm }
}

module.exports = { doneUrl, done, doneLine, lateText, signatureOk, sig }
