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

/** The kept copy of a notice in `chat` of the element's own bot — the last one, with its body. */
const copyIn = (n, element, chat) => (n.msgs ?? []).filter((m) => m.bot === element && m.chat === String(chat) && m.body && typeof m.body.text === 'string').at(-1)

/** The reminders of `element` that follow its talk in `chat` now: open, younger than 12 h, with a kept copy (and its body) in that chat. */
function following(root, element, chat, now = Date.now()) {
  const notices = require('../node/notices.cjs')
  return notices.read(root).flatMap((n) => {
    if (n.kind !== 'reminder' || n.seenAt || n.from !== element) return []
    const at = Date.parse(n.at)
    if (!(now - at < FOR_MS)) return []
    const copy = copyIn(n, element, chat)
    return copy ? [{ id: n.id, at, copy, n }] : []
  })
}

/** 989-12: a notice's copies in the element's own chat take their kept body — the settled files' lines, their rows gone. While a file is
 *  still open the live overdue line stays under it; the last file takes that line away with the keyboard. */
async function editCopies(root, element, n, last, token, { tg, lang = 'ru' }) {
  const at = Date.parse(n.at)
  const hhmm = hhmmAt(root, element, at)
  for (const m of (n.msgs ?? []).filter((x) => x.bot === element && x.body && typeof x.body.text === 'string')) {
    const base = { chat_id: m.chat, message_id: m.id, parse_mode: 'HTML', link_preview_options: { is_disabled: true },
      reply_markup: last ? { inline_keyboard: [] } : (m.body.reply_markup ?? { inline_keyboard: [] }) }
    const plain = last || n.ask === true // 989-14: the secretary's question never says a minute passed
    const out = await tg(token, 'editMessageText', { ...base, text: plain ? m.body.text : `${m.body.text}\n\n${overdueHtml(at, hhmm, lang)}` })
    if (!plain && !out?.ok && /entit|pars/i.test(String(out?.description ?? ''))) {
      await tg(token, 'editMessageText', { ...base, text: `${m.body.text}\n\n${overdueHtml(at, hhmm, lang, false)}` })
    }
  }
}

/** 1011-1 (Roma, 2026-12-24, Telegram 4188: he wrote «напомни мне в 10:51», the matter moved, and the old card went on counting «Срок прошёл
 *  3 минуты назад» — «старые сообщения должно было либо быть удалено либо отмечено … но лучше конечно удалить»): a reminder whose every matter
 *  is settled leaves the feed. The secretary's question of several matters (`ask`) stays, rewritten — his word 3111; a message Telegram no
 *  longer deletes (48 h) is rewritten too. */
async function closeCopies(root, element, n, token, { tg, lang = 'ru' }) {
  if (n.ask === true) return editCopies(root, element, n, true, token, { tg, lang })
  let kept = false
  for (const m of (n.msgs ?? []).filter((x) => x.bot === element && x.body && typeof x.body.text === 'string')) {
    const out = await tg(token, 'deleteMessage', { chat_id: m.chat, message_id: m.id })
    if (!out?.ok) kept = true
  }
  return kept ? editCopies(root, element, n, true, token, { tg, lang }) : undefined
}

/** One peek at the element's door for ONE notice: the settled matters marked, the card closed when none is left — it `leaves` the feed, or
 *  is rewritten — else rewritten when `edit`.
 *  → { n, last, fresh } or null — nothing settled, or the door silent. */
async function lookAt(root, element, n, token, { tg, lang = 'ru', door = undefined, edit = true, leaves = true }) {
  if (!Array.isArray(n.files) || !n.files.some((x) => !x.why)) return null
  const rd = require('../node/reminder-door.cjs')
  const settled = ((await rd.peek(root, n, door ?? rd.call)) ?? []).filter((x) => !x.due)
  if (!settled.length) return null
  const out = require('../node/notices.cjs').markFiles(root, n.id, settled.map((x) => ({ f: x.f, why: x.why })), { from: element, bodyOf: (m, nn, fresh) => rd.bodyWith(m.body, nn, fresh, lang) })
  if (!out) return null
  if (out.last) await (leaves ? closeCopies(root, element, out.n, token, { tg, lang }) : editCopies(root, element, out.n, true, token, { tg, lang }))
  else if (edit) await editCopies(root, element, out.n, false, token, { tg, lang })
  return out
}

/**
 * 1011-1: a run of ONE matter ended — the secretary answers by the element's own command, never by the reply tool the hook hears, so nobody
 * looked at that matter's open reminder (✗ 24 Dec, 10:01: moved to 10:51, the 10:00 card stood). Every open reminder that names the matter is
 * asked once; no model. → how many cards were settled.
 */
async function afterRun(root, element, thread, { tg, token, lang, door = undefined, now = Date.now() } = {}) {
  const open = require('../node/notices.cjs').read(root).filter((n) => n.kind === 'reminder' && !n.seenAt && n.from === element && now - Date.parse(n.at) < 48 * 3600_000 &&
    (n.files ?? []).some((x) => x.thread === thread && !x.why))
  if (!open.length) return 0
  if (!token || !tg) return 0
  let done = 0
  for (const n of open) if (await lookAt(root, element, n, token, { tg, lang: lang ?? langOf(root, element), door })) done += 1
  return done
}

const stateFile = (root, element) => path.join(root, 'data', 'node', 'progress', `follow-${element}.json`)

/**
 * After a reply of the element's agent in `chat`: count it for every reminder that follows there; at the second since its last
 * surfacing the reminder comes down — a silent new copy with the live overdue line, then the old copy deleted, the store's number moved.
 * 989-12: a reminder of matters asks its element first — ONE peek at its door: files settled since the reminder (done in words, moved,
 * quiet, closed, answered, gone) get their line and lose their row; all settled → the card edited in place, closed, no new copy; the
 * door silent → the follow as before.
 * @param {{ tg: (token: string, method: string, body: object) => Promise<any>, withLock: (file: string, fn: () => Promise<any>) => Promise<any>, lang?: string, now?: number,
 *   door?: (root: string, element: string, body: object) => Promise<{ status: number, json: any } | null> }} o
 * @returns {Promise<Array<[number, number]>>} the copies moved: [old message number, new message number]
 */
async function onReply(root, element, chat, token, { tg, withLock, lang = 'ru', now = Date.now(), door = undefined }) {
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
  const notices = require('../node/notices.cjs')
  // 1011-1: what the talk has settled is looked for after EVERY reply — one call on this machine, no model; the count only brings a card down
  for (const r of list) {
    const down = due.includes(r)
    const seen = await lookAt(root, element, r.n, token, { tg, lang, door, edit: !down })
    if (seen?.last || !down) continue
    const copy = seen ? copyIn(seen.n, element, chat) ?? r.copy : r.copy
    const hhmm = hhmmAt(root, element, r.at)
    const base = { ...copy.body, chat_id: copy.chat, disable_notification: true }
    // 989-14: the secretary's question (`ask`) comes down as it is — no overdue line
    let out = await tg(token, 'sendMessage', { ...base, text: r.n.ask === true ? copy.body.text : `${copy.body.text}\n\n${overdueHtml(r.at, hhmm, lang)}` }) // 639: остаётся — a reminder's copy waits for the person; only the follow moves it (989-5)
    // a refusal of the date entity → the same line without it: the reminder never loses its copy
    if (r.n.ask !== true && !out?.ok && /entit|pars/i.test(String(out?.description ?? ''))) {
      out = await tg(token, 'sendMessage', { ...base, text: `${copy.body.text}\n\n${overdueHtml(r.at, hhmm, lang, false)}` }) // 639: остаётся — the same copy without the date entity
    }
    const id = out?.ok ? out.result?.message_id : null
    if (!Number.isInteger(id)) continue
    await tg(token, 'deleteMessage', { chat_id: copy.chat, message_id: copy.id })
    notices.moveMsg(root, r.id, element, copy.chat, copy.id, id)
    moved.push([copy.id, id])
  }
  return moved
}

/**
 * 990-3 (Roma 3111 on still 4: the morning message rewrites itself after each decision): the element asks the core to look at ONE of its
 * reminders of matters NOW — after the person closed or put off a matter in its Mini App — instead of waiting for its agent's next reply.
 * The same ONE peek at the element's door as the follow (989-12): the settled files get their line and lose their row, all settled → the
 * card closed. The door silent or nothing settled → nothing changes. Returns the number of files settled now, or null (no such notice).
 * @param {{ tg: (token: string, method: string, body: object) => Promise<any>, lang?: string,
 *   door?: (root: string, element: string, body: object) => Promise<{ status: number, json: any } | null> }} o
 */
async function settle(root, element, id, token, { tg, lang = 'ru', door = undefined }) {
  const n = require('../node/notices.cjs').find(root, id)
  if (!n || n.from !== element || !Array.isArray(n.files) || !n.files.some((x) => !x.why)) return null
  const out = await lookAt(root, element, n, token, { tg, lang, door, leaves: false }) // a decision by a button: the card rewrites itself (3111)
  if (!out) return 0
  return out.fresh.length
}

/** The Telegram chat a message of the person came from — the plugin's `<channel source="telegram" chat_id="…">`; null from the terminal. */
function chatOfPrompt(prompt) {
  const tag = /<channel\b[^>]*>/.exec(String(prompt ?? ''))?.[0] ?? ''
  return /\bsource="telegram"/.test(tag) ? (/\bchat_id="(-?\d{1,20})"/.exec(tag)?.[1] ?? null) : null
}

/** 989-13 (Roma 2942: the reminder follows the talk until it is done): the lines before the person's message that name the matters a
 *  reminder in THIS chat still waits on — «⟦reminder · open · «<words>» · «<title>» · file <id> · entry <id> · step <id> · due 15:30,
 *  16 min ago⟧», one per open file, at most 4. Only reminders of matters (a plain one has nothing the agent could settle); none → null.
 *  The agent settles it from their words (skill proactivity, «After a reminder»); the card then stops following by itself (989-12). */
function openLine(root, element, chat, now = Date.now()) {
  if (!chat) return null
  const lines = []
  for (const r of following(root, element, chat, now)) {
    const words = String(r.n.text ?? '').replace(/^\s*⏰\s*/u, '').split('\n')[0].trim().slice(0, 120)
    const hhmm = hhmmAt(root, element, r.at)
    const when = r.n.ask === true ? `asked ${hhmm}` : `due ${hhmm}, ${Math.max(0, Math.round((now - r.at) / 60_000))} min ago`
    for (const x of (r.n.files ?? []).filter((y) => !y.why)) {
      lines.push(`⟦reminder · open · «${words}» · «${x.title}» · file ${x.thread} · entry ${x.entry}${x.step ? ` · step ${x.step}` : ''} · ${when}⟧`)
    }
  }
  return lines.length ? `${lines.slice(0, 4).join('\n')} (skill proactivity, «After a reminder»: their words about it settle it)` : null
}

module.exports = { cardHtml, overdueHtml, hhmmAt, langOf, following, onReply, editCopies, closeCopies, afterRun, settle, chatOfPrompt, openLine, EVERY, FOR_MS }
