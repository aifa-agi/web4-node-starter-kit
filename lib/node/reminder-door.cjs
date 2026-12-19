'use strict'
// THE TAP AND THE FOLLOW REACH THE MATTER (node step 989-12). Roma 2026-12-19, Telegram 2942, 2947 and his storyboard (one card that follows
// the talk, «✅ Выполнено»); 3006: «…для работы нашего Геохрон его обвязки с проектами». A reminder of matters (989-9) names each file's
// calendar entry; the element answers for its matters at its own door `POST /api/reminder-done` (template 989-11, named in its A2A card):
//   { entry, since }             → { ok, did: 'step' | 'file' | 'next', title } — or { ok, did: null, why, title }: the matter has it already
//   { peek: [{ entry, since }] } → { ok, peek: [{ entry, due, why }] } — which files are settled, and why; writes nothing
// Here: that one call on this machine's loopback with the element's OWN key (967-2's `doorOf`), and the card's words for each answer — the
// line under the card and that file's row taken out of its keyboard.
// 🔒 Only agents talk to agents (CLAUDE.md §6): code calls only the door the element declares; no line goes to the element's agent.
// 🔒 A silent door is never a «Выполнено»: the caller changes nothing (the tap says so on its page, the follow goes on as before).
const DOOR_MS = 3000
const WHYS = ['done', 'moved', 'quiet', 'closed', 'answered', 'gone']
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** The element's answer: `{ status, json }`, or null — no door (no port, no key), a timeout, the network.
 * @param {string} root @param {string} element @param {object} body */
async function call(root, element, body) {
  const door = require('./notice-talk.cjs').doorOf(root, element)
  if (!door) return null
  try {
    const res = await fetch(`${door.base}/api/reminder-done`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'x-node-key': door.key }, body: JSON.stringify(body),
      cache: 'no-store', signal: AbortSignal.timeout(DOOR_MS),
    })
    const json = await res.json().catch(() => null)
    if (res.status === 401) console.log(`[reminder-door] ${element}: its door refused the node's key (401)`)
    return { status: res.status, json }
  } catch { return null }
}

/** The unix second a reminder came — the `since` of the element's rule: after it, what is not the clock's own doing settles a file. */
const sinceOf = (n) => Math.floor(Date.parse(String(n?.at ?? '')) / 1000)

/** One peek for the open files of a notice: [{ f, due, why }] in their order, or null — the door silent, refused or answered out of shape.
 * @param {(root: string, element: string, body: object) => Promise<{ status: number, json: any } | null>} [door] */
async function peek(root, n, door = call) {
  const open = (n.files ?? []).map((x, f) => ({ x, f })).filter(({ x }) => !x.why)
  if (!open.length || !(sinceOf(n) > 0)) return null
  const r = await door(root, n.from, { peek: open.map(({ x }) => ({ entry: x.entry, since: sinceOf(n) })) })
  const list = r && r.status === 200 && r.json?.ok === true && Array.isArray(r.json.peek) ? r.json.peek : null
  if (!list || list.length !== open.length) return null
  return open.map(({ x, f }, i) => {
    const p = list[i]
    const why = p && p.entry === x.entry && p.due === false && WHYS.includes(p.why) ? p.why : null
    return { f, due: !why, why }
  })
}

const WORDS = {
  ru: { done: 'Выполнено', moved: 'Перенесено', quiet: 'Без напоминаний', closed: 'Отменено', answered: 'Отвечено', at: 'в' },
  en: { done: 'Done', moved: 'Moved', quiet: 'No reminders', closed: 'Cancelled', answered: 'Answered', at: 'at' },
}
const MARK = { done: '✅', moved: '↪️', quiet: '🔕', closed: '✖️', answered: '💬' }

/** The card's line for a settled file, or '' (gone — no line): one file «✅ Выполнено», several «✅ «<title>» — выполнено в 16:00». */
function lineOf(why, { title = '', hhmm = null, several = false, lang = 'ru' } = {}) {
  if (!MARK[why]) return ''
  const w = WORDS[lang === 'en' ? 'en' : 'ru']
  const word = several ? w[why].toLowerCase() : w[why]
  const when = hhmm ? ` ${w.at} ${esc(hhmm)}` : ''
  return `<b>${MARK[why]} ${several ? `«${esc(title)}» — ${word}` : word}${when}</b>`
}

/** Is this row the file's: its «✅ Выполнено» link signs index `f` (989-9), or — a row without that button — its «💬» opens the file. */
function rowIsFile(row, f, thread) {
  const urls = (Array.isArray(row) ? row : []).map((b) => String(b?.web_app?.url ?? '')).filter(Boolean)
  const done = urls.map((u) => { try { return new URL(u) } catch { return null } }).find((u) => u && u.searchParams.get('view') === 'done')
  if (done) return done.searchParams.get('f') === String(f)
  return urls.some((u) => u.split('?')[0].endsWith(`/${thread}`))
}

/** A kept body with the settled files: their lines under the card (a blank line before the first of them) and their rows gone. A mark
 *  may bring its own `line` (one file tapped — 989-6's «✅ Выполнено в 16:00 · на 30 минут позже»). */
function bodyWith(body, n, fresh, lang = 'ru') {
  const several = (n.files ?? []).length > 1
  const lined = (n.files ?? []).filter((x, i) => x.why && MARK[x.why] && !fresh.some((k) => k.f === i)).length
  let text = String(body.text ?? '')
  let first = lined === 0
  for (const k of fresh) {
    const line = k.line ?? lineOf(k.why, { title: n.files[k.f]?.title, hhmm: k.hhmm ?? null, several, lang })
    if (!line) continue
    text += first ? `\n\n${line}` : `\n${line}`
    first = false
  }
  const rows = body.reply_markup?.inline_keyboard
  const kept = Array.isArray(rows) ? rows.filter((row) => !fresh.some((k) => rowIsFile(row, k.f, n.files[k.f]?.thread))) : []
  return { ...body, text, reply_markup: { inline_keyboard: kept } }
}

module.exports = { call, peek, sinceOf, lineOf, rowIsFile, bodyWith, WHYS, DOOR_MS }
