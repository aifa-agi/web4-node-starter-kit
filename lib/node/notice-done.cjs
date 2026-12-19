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
// 989-12: under a reminder of MATTERS the tap goes through the element's own door first (`reminder-door.cjs`) — the matter marks its step,
// and only its answer edits the card; a silent element changes nothing.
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
 * 989-12: «Выполнено» under one file of a reminder of matters — the element's door marks that file's entry done FIRST; only its answer
 * changes the card: the tap reached the matter → «✅ Выполнено …»; the matter had it already, or moved, quiet, closed, answered → that
 * line (the truth, never a «Выполнено» the matter did not get); no such entry there → its row goes with no line. The door silent →
 * nothing changes and the page says so; a refusal → the same.
 */
async function doneFile(root, element, n, f, { token, tg, lang, late, hhmm, door }) {
  const file = f === null ? null : n.files[f]
  if (!file || file.why) return { ok: false, reason: 'gone', status: 410 }
  const rd = require('./reminder-door.cjs')
  const r = await (door ?? rd.call)(root, element, { entry: file.entry, since: rd.sinceOf(n) })
  if (!r) return { ok: false, reason: 'element-silent', status: 503 }
  const j = r.status === 200 && r.json?.ok === true ? r.json : null
  const tapped = !!j && ['step', 'file', 'next'].includes(j.did)
  // a 404 is «gone» only in the door's own words (`no-entry`); a page that is not there (an element without the door) is a refusal
  const why = tapped ? 'done' : j && j.did === null && rd.WHYS.includes(j.why) ? j.why : r.status === 404 && r.json?.error === 'no-entry' ? 'gone' : null
  if (!why) {
    console.log(`[notice-done] ${element}: its door answered ${r.status} — the card stays`)
    return { ok: false, reason: 'element-refused', status: 502 }
  }
  const one = n.files.length === 1
  const mark = { f, why, hhmm: tapped ? hhmm : null, by: tapped ? 'tap' : null, ...(tapped && one ? { line: doneLine(hhmm, late, lang) } : {}) }
  const out = notices.markFiles(root, n.id, [mark], { from: element, bodyOf: (m, nn, fresh) => rd.bodyWith(m.body, nn, fresh, lang) })
  if (!out) return { ok: false, reason: 'gone', status: 410 }
  await require('../agent-kit/reminder-follow.cjs').editCopies(root, element, out.n, out.last, token, { tg, lang })
  return tapped ? { ok: true, late, at: hhmm, did: j.did } : { ok: true, late, at: hhmm, why }
}

/**
 * The person tapped «Выполнено»: the signature checked, the reminder closed (like «Понятно»: the follow stops, the Mini Apps forget it,
 * `doneAt` kept) and its copies in the element's own chat edited — the card, its done line, no button. A reminder of matters goes
 * through its element first (989-12, `doneFile`).
 * @param {{ token: string, tg?: (token: string, method: string, body: object) => Promise<any>, lang?: string, now?: number, f?: number | null,
 *   door?: ((root: string, element: string, body: object) => Promise<{ status: number, json: any } | null>) | null }} o
 * @returns {Promise<{ ok: true, late: number, at: string, did?: string, why?: string } | { ok: false, reason: string, status: number }>}
 */
async function done(root, element, id, s, { token, tg = tgCall, lang = 'ru', now = Date.now(), f = null, door = null }) {
  if (!token || !signatureOk(token, element, id, s, f)) return { ok: false, reason: 'bad-signature', status: 403 }
  const n = notices.read(root).find((x) => x.id === id)
  if (!n || n.from !== element || n.kind !== 'reminder' || n.seenAt) return { ok: false, reason: 'gone', status: 410 }
  const follow = require('../agent-kit/reminder-follow.cjs')
  const late = Math.max(0, Math.floor((now - Math.floor(Date.parse(n.at) / 60_000) * 60_000) / 60_000))
  const hhmm = follow.hhmmAt(root, element, now)
  if (Array.isArray(n.files) && n.files.length) return doneFile(root, element, n, f, { token, tg, lang, late, hhmm, door })
  if (!notices.seen(root, id, { from: element, done: true })) return { ok: false, reason: 'gone', status: 410 }
  for (const m of (n.msgs ?? []).filter((x) => x.bot === element && x.body && typeof x.body.text === 'string')) {
    await tg(token, 'editMessageText', { chat_id: m.chat, message_id: m.id, text: `${m.body.text}\n\n${doneLine(hhmm, late, lang)}`, parse_mode: 'HTML',
      link_preview_options: { is_disabled: true }, reply_markup: { inline_keyboard: [] } })
  }
  return { ok: true, late, at: hhmm }
}

module.exports = { doneUrl, done, doneLine, lateText, signatureOk, sig }
