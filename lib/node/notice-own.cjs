'use strict'
// AN ELEMENT'S OWN COPY OF A REMINDER, WITH ITS MATTERS (node step 989-9). Roma 2026-12-19, Telegram 2942, 2947 and his storyboard (one
// card that follows the talk, «✅ Выполнено»); 3006: «…для работы нашего Геохрон его обвязки с проектами». The gaps it closes:
// G1 — a matter's nudge was sent by the element itself (template `thread-bound.ts`), so the follow (989-5) and «Выполнено» (989-6)
//      never saw it — and Claire's 15:30 «Пора забрать Аву и Лео» is exactly a matter's step;
// G2 — the notice named no file and no entry, so a tap could never reach the matter;
// G3 — a plain reminder of an element with a bot reached its own chat twice (its own `sendToOwner` and the core's copy, 893-9).
// Now the element asks the notice door to deliver its own-chat copy (`own`): the core is the ONE sender there, and the matters ride the
// notice (`files`: each one's file, calendar entry and step — the tap of 989-12 needs them).
// 🔒 Every field is checked here, at the door: at most 8 files (the template's MINUTE_FILES_MAX), ids of the template's alphabet, `href`
//    only the path of a file of the element's own Mini App projects (never a host, never `..`), a title clipped to 120. Nothing here
//    sends: `lib/main-agent-cron/notice.ts` sends what these functions compose.

const FILE_ID = /^[a-z0-9]{12,40}$/
const ENTRY_ID = /^[A-Za-z0-9_-]{1,64}$/
// the template's `fileHref`: /<lang>/tg/projects/<group>/<item>/<file> — its slugs and ids (lib/projects/threads.mjs SLUG, ID)
const HREF = /^\/[a-z]{2}(?:-[A-Z]{2})?\/tg\/projects\/[a-z0-9][a-z0-9-]{0,60}\/[a-z0-9][a-z0-9-]{0,60}\/[a-z0-9]{12,40}$/
const FILES_MAX = 8
const TITLE_MAX = 120
const LABEL_MAX = 40
// 990-1: a full-width button carries a longer title than a half one
const WIDE_MAX = 64
const TEXT_MAX = 1500
const clip = (s, n) => { const t = String(s ?? '').replace(/\s+/g, ' ').trim(); return t.length > n ? `${t.slice(0, n - 1)}…` : t }

/** The `own` field of a notice's body. Absent → `{ ok: true, own: null }`; a refusal names its reason (the door answers 400).
 * 989-14: `ask: true` — the secretary's question about these matters (`projects ask`), not a minute that passed: no overdue line.
 * @param {unknown} raw @returns {{ ok: true, own: null | { text: string, files: Array<{ thread: string, entry: string, step: string | null, title: string, href: string }>, ask?: true } } | { ok: false, reason: string }} */
function ownOf(raw) {
  if (raw === undefined || raw === null) return { ok: true, own: null }
  if (typeof raw !== 'object' || Array.isArray(raw)) return { ok: false, reason: 'own is an object { text?, files?, ask? }' }
  if (raw.ask !== undefined && typeof raw.ask !== 'boolean') return { ok: false, reason: 'own.ask is true or false' }
  const text = raw.text === undefined ? '' : typeof raw.text === 'string' ? raw.text.trim() : null
  if (text === null || text.length > TEXT_MAX) return { ok: false, reason: `own.text is a string of at most ${TEXT_MAX} characters` }
  const list = raw.files === undefined ? [] : raw.files
  if (!Array.isArray(list) || list.length > FILES_MAX) return { ok: false, reason: `own.files is a list of at most ${FILES_MAX}` }
  const files = []
  for (const f of list) {
    if (!f || typeof f !== 'object') return { ok: false, reason: 'own.files: each is { thread, entry, step?, title, href }' }
    const step = f.step === undefined || f.step === null ? null : f.step
    if (!FILE_ID.test(String(f.thread ?? '')) || !ENTRY_ID.test(String(f.entry ?? '')) || (step !== null && !FILE_ID.test(String(step)))) {
      return { ok: false, reason: 'own.files: thread, entry and step are ids of the element' }
    }
    const title = clip(f.title, TITLE_MAX)
    if (!title) return { ok: false, reason: 'own.files: each file needs its title' }
    if (typeof f.href !== 'string' || !HREF.test(f.href) || !f.href.endsWith(`/${f.thread}`)) {
      return { ok: false, reason: 'own.files: href is the path of that file in the element\'s Mini App projects' }
    }
    files.push({ thread: f.thread, entry: f.entry, step, title, href: f.href })
  }
  return { ok: true, own: { text, files, ...(raw.ask === true ? { ask: true } : {}) } }
}

/** The element's own words for its card: a leading «⏰ » is the card's own head mark (989-5 `cardHtml`), never doubled. */
const stripClock = (text) => String(text ?? '').replace(/^\s*⏰\s*/u, '').trim()

/** The origin of an element's Mini App address (`tg-menu.cjs` elementTarget), or null. */
function originOf(url) {
  try { const u = new URL(String(url)); return u.protocol === 'https:' ? u.origin : null } catch { return null }
}

/**
 * The keyboard of a reminder's own copy with matters: one row per file — «✅ Выполнить» (its signed done page, 989-6/989-12) and
 * «💬 <title>» (the file in the element's own Mini App, 912-4). A row keeps only the buttons that have an address; no files → null (the
 * caller keeps its one button). The word is of a thing to do (Roma, 25 Dec 2026, Telegram 4506: «кнопка называется не выполнено а выполнить»); «Выполнено» stands on what is closed.
 * 990-1 (Roma 3103: «одну кнопку широкую: ремонт ящика / визитка. Нажимаю … открывается чат с этим делом»; 3111 on the stills): the
 * secretary's question (`ask`) gives ONE full-width button per matter — its title, into that matter's chat with `?review=<notice id>`,
 * where «Закрыть» and «Отложить» wait (template 990-2). No Mini App address → the rows of 989-9 (a tap must still reach the matter).
 * @param {Array<{ title: string, href: string }>} files
 * @param {{ doneFor: (index: number) => string | null, origin: string | null, lang?: string, ask?: boolean, id?: string | null }} o
 */
function rowsOf(files, { doneFor, origin, lang = 'ru', ask = false, id = null }) {
  if (!Array.isArray(files) || !files.length) return null
  if (ask && origin && id) {
    return files.map((f) => [{ text: clip(f.title, WIDE_MAX), web_app: { url: `${origin}${f.href}?review=${encodeURIComponent(id)}` } }])
  }
  const done = lang === 'en' ? '✅ Done' : '✅ Выполнить'
  const rows = files.map((f, i) => {
    const row = []
    const url = doneFor(i)
    if (url) row.push({ text: done, web_app: { url } })
    if (origin) row.push({ text: `💬 ${clip(f.title, LABEL_MAX)}`, web_app: { url: `${origin}${f.href}` } })
    return row
  }).filter((r) => r.length)
  return rows.length ? rows : null
}

/** 1018 (Roma, 2026-12-26, Telegram 4834): is this notice heard in the element's own bot first, the main chat being only the way when that bot did not take it. A reminder of a custom element; a native's (the deep
 *  memory carries out «напомни мне» said to the main agent) and every signal of the node belong to the main chat. Pure. */
const ownFirst = ({ kind, from, native }) => kind === 'reminder' && from !== 'build' && !native

module.exports = { ownFirst, ownOf, stripClock, originOf, rowsOf, FILES_MAX, TITLE_MAX, HREF }
