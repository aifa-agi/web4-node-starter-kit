'use strict'
// THE OPEN REMINDER FOLLOWS THE TALK (node step 989-5). Roma 2026-12-19, Telegram 2942, 2947: an unpressed reminder comes back at the
// bottom while the person talks with the agent, every one or two agent replies, with the overdue time and «Выполнено»; «предыдущее
// напоминание всегда удаляется, чтобы в ленте переписки оставалось только одно последнее». The look is his storyboard's card
// (`data/services/s1f03/geochron-landing/secretary.ru.html`, REM): the bold head «⏰ 15:30 · <its first line>», its other words and
// «❗️ Срок прошёл <live time>» — Bot API 9.5 `date_time`, HTML `<tg-time unix=… format="r">` (core.telegram.org/bots/api, read
// 2026-12-19): the client itself keeps «16 минут назад» current.
// Where it lives — the notices store (`lib/node/notices.cjs`, 893-2): an open reminder of this element (no «Понятно») whose copy in the
// element's own chat the notice door kept WITH its body (`lib/main-agent-cron/notice.ts`, toOwnBot). No second store (CLAUDE.md §3).
// 🔒 No model: the progress hook calls `onReply` after every reply of the element's agent (`progress.cjs` onPost), any session kind.
// 🔒 One copy in the feed: the new copy goes silently FIRST, then the old one is deleted — never a moment with none, never two left.
// 🔒 A reminder follows for 12 hours (Telegram deletes a bot's message only within 48 h); later it stays where it is, still open in the
//    element's Mini App until «Понятно». The main chat's duplicate (893-9) never moves.
const fs = require('node:fs')
const path = require('node:path')
const { voiceLang } = require('./voices.cjs')

const EVERY = 2
const FOR_MS = 12 * 3600_000
const WORDS = { ru: { due: 'Срок прошёл', at: 'в' }, en: { due: 'Was due', at: 'at' } }
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const readJson = (f, fb) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')) } catch { return fb } }

/** The card of a reminder in the element's own chat, the storyboard's form: the bold head «⏰ HH:MM · <first line>», then its other words. */
function cardHtml(text, hhmm) {
  const [head = '', ...rest] = String(text ?? '').trim().split('\n')
  const body = rest.join('\n').trim()
  return `<b>⏰ ${esc(hhmm)} · ${esc(head.trim())}</b>${body ? `\n${esc(body)}` : ''}`
}

/** The live overdue line: «❗️ Срок прошёл 16 минут назад» where the client knows `date_time`, «❗️ Срок прошёл в 15:30» where it does not. */
function overdueHtml(atMs, hhmm, lang = 'ru', live = true) {
  const w = WORDS[voiceLang(lang)]
  const when = `${w.at} ${esc(hhmm)}`
  return `<b>❗️ ${w.due} ${live ? `<tg-time unix="${Math.floor(atMs / 60_000) * 60}" format="r">${when}</tg-time>` : when}</b>`
}

/** The wall time of a moment for the element's person (their zone, else the main chat's), «HH:MM»; this computer's clock without one. */
function hhmmAt(root, element, atMs) {
  try { const z = require('../node/person-zone.cjs').now(root, element, atMs); if (z) return z.wall.slice(11, 16) } catch { /* no zone */ }
  return new Date(atMs).toTimeString().slice(0, 5)
}

/** The language of the element's person for the card's words (Russian or English, `voices.cjs`). */
function langOf(root, element) {
  return voiceLang(readJson(path.join(root, 'data', 'services', element, 'channel', 'telegram', 'person.json'), {}).lang)
}

/** The reminders of `element` that follow its talk in `chat` now: open, younger than 12 h, with a kept copy (and its body) in that chat. */
function following(root, element, chat, now = Date.now()) {
  const notices = require('../node/notices.cjs')
  return notices.read(root).flatMap((n) => {
    if (n.kind !== 'reminder' || n.seenAt || n.from !== element) return []
    const at = Date.parse(n.at)
    if (!(now - at < FOR_MS)) return []
    const copy = (n.msgs ?? []).filter((m) => m.bot === element && m.chat === String(chat) && m.body && typeof m.body.text === 'string').at(-1)
    return copy ? [{ id: n.id, at, copy }] : []
  })
}

const stateFile = (root, element) => path.join(root, 'data', 'node', 'progress', `follow-${element}.json`)

/**
 * After a reply of the element's agent in `chat`: count it for every reminder that follows there; at the second since its last
 * surfacing the reminder comes down — a silent new copy with the live overdue line, then the old copy deleted, the store's number moved.
 * @param {{ tg: (token: string, method: string, body: object) => Promise<any>, withLock: (file: string, fn: () => Promise<any>) => Promise<any>, lang?: string, now?: number }} o
 * @returns {Promise<Array<[number, number]>>} the copies moved: [old message number, new message number]
 */
async function onReply(root, element, chat, token, { tg, withLock, lang = 'ru', now = Date.now() }) {
  const list = following(root, element, chat, now)
  const file = stateFile(root, element)
  const due = (await withLock(file, async () => {
    const was = readJson(file, {})
    const next = {}
    const out = []
    for (const r of list) {
      const n = (was[r.id]?.n ?? 0) + 1
      next[r.id] = { n: n >= EVERY ? 0 : n }
      if (n >= EVERY) out.push(r)
    }
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, JSON.stringify(next))
    return out
  })) ?? []
  const moved = []
  for (const r of due) {
    const hhmm = hhmmAt(root, element, r.at)
    const base = { ...r.copy.body, chat_id: r.copy.chat, disable_notification: true }
    let out = await tg(token, 'sendMessage', { ...base, text: `${r.copy.body.text}\n\n${overdueHtml(r.at, hhmm, lang)}` }) // 639: остаётся — a reminder's copy waits for the person; only the follow moves it (989-5)
    // a refusal of the date entity → the same line without it: the reminder never loses its copy
    if (!out?.ok && /entit|pars/i.test(String(out?.description ?? ''))) {
      out = await tg(token, 'sendMessage', { ...base, text: `${r.copy.body.text}\n\n${overdueHtml(r.at, hhmm, lang, false)}` }) // 639: остаётся — the same copy without the date entity
    }
    const id = out?.ok ? out.result?.message_id : null
    if (!Number.isInteger(id)) continue
    await tg(token, 'deleteMessage', { chat_id: r.copy.chat, message_id: r.copy.id })
    require('../node/notices.cjs').moveMsg(root, r.id, element, r.copy.chat, r.copy.id, id)
    moved.push([r.copy.id, id])
  }
  return moved
}

module.exports = { cardHtml, overdueHtml, hhmmAt, langOf, following, onReply, EVERY, FOR_MS }
