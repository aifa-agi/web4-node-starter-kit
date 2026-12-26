import { appendFileSync, mkdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { noticeWords, type NoticeKind } from "./notice.i18n"
import notices from "@/lib/node/notices.cjs"
import noticeRetract from "@/lib/node/notice-retract.cjs"
import asksTg from "@/lib/node/person-asks-telegram.cjs"
import tgMenu from "@/lib/node/tg-menu.cjs"
import follow from "@/lib/agent-kit/reminder-follow.cjs"
import noticeDone from "@/lib/node/notice-done.cjs"
import noticeOwn from "@/lib/node/notice-own.cjs"
import noticeDigest from "@/lib/node/notice-digest.cjs"

// УВЕДОМЛЕНИЕ В ГЛАВНЫЙ ЧАТ — ДОГОВОРЁННЫЙ API ВСЕХ ЭЛЕМЕНТОВ (узел, шаг 636-8).
// 🎯 Владелец 2026-11-03: «события крон должны приходить не затрагивая искусственный интеллект независимо от происходящих процессов оно
// просто должно всплыть по расписанию и всё»; «верхняя часть должна сообщать о том какой агент отвечает этим событием»; выбор — «Дверь
// ядра «уведомление» (Рекомендую)» и «Цитата + значок + шапка (Рекомендую)».
// 🔒 Без модели: часы элемента в свою минуту зовут дверь `/api/node/notice` (часы ядра — эту функцию прямо), ядро шлёт сообщение ботом
// главного агента каждому, кого бот допустил (`access.json`). Это API, о котором агенты договорились один раз (закон «Only agents talk to
// agents», инструкция ядра, раздел 6): код зовёт его напрямую, ни один агент в эту минуту не участвует.
// Вид: шапка — значок рода и имя агента, чей это календарь; слова — цитатой (`<blockquote>`). Сообщение не удаляется — в отличие от
// размышлений 🧠. Цвет фона на сообщение Telegram не задаёт (Bot API, «Formatting options», прочитано 2026-11-03): род различают значок
// и шапка. Журнал — `data/node/notices.jsonl`, без самих слов; 893-2: слова — `data/node/notices.json` (`lib/node/notices.cjs`), для
// карусели «Уведомления» Пульта до «Понятно».
// 1002 (Roma, 2026-12-22, Telegram 3855: «представь что у нас сотни или 1000 элементов и каждой шлёт уведомление»): what a clock says of an
// agent's WORK (`work`, `missed`) sends no message of its own — it is kept for the Pult's list and the chat hears of all of it by one line
// (`lib/node/notice-digest.cjs`). `loud` — a missed entry that was a reminder to the person: it comes whole, as every reminder does.

const MAX = 1500
const tgDir = (root: string) => join(root, "data", "services", "build", "channel", "telegram")
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

/** Язык человека главного чата — `person.json` бота главного агента (411), иначе язык узла. */
export function noticeLang(root: string): "ru" | "en" {
  try {
    const p = JSON.parse(readFileSync(join(tgDir(root), "person.json"), "utf8")) as { lang?: unknown }
    if (typeof p.lang === "string") return p.lang.startsWith("ru") ? "ru" : "en"
  } catch { /* нет файла */ }
  return (process.env.NEXT_PUBLIC_LANG ?? "").startsWith("ru") ? "ru" : "en"
}

export function noticeHtml(kind: NoticeKind, who: string, text: string, lang: string): string {
  const w = noticeWords(lang)
  return `${w.mark[kind]} <b>${esc(w.title[kind])} · ${esc(who)}</b>\n<blockquote>${esc(text.trim().slice(0, MAX))}</blockquote>`
}

function journal(root: string, rec: Record<string, unknown>) {
  try {
    mkdirSync(join(root, "data", "node"), { recursive: true })
    appendFileSync(join(root, "data", "node", "notices.jsonl"), JSON.stringify({ at: new Date().toISOString(), ...rec }) + "\n")
  } catch { /* журнал — не условие отправки */ }
}

/** 989-9: one matter of a reminder — its file, calendar entry, step, title and path in the element's Mini App (checked at the door). */
export type OwnFile = { thread: string; entry: string; step: string | null; title: string; href: string }
/** 989-9: «deliver my own-chat copy for me» — the element's own words (no links) and its matters. */
// 989-14: `ask` — the secretary's question about these matters: it waits like a reminder, with no «Срок прошёл»
export type Own = { text: string; files: OwnFile[]; ask?: boolean }

type OwnKit = {
  ownFirst: (n: { kind: string; from: string; native: boolean }) => boolean
  stripClock: (text: string) => string
  originOf: (url: string) => string | null
  rowsOf: (files: OwnFile[], o: { doneFor: (i: number) => string | null; origin: string | null; lang?: string; ask?: boolean; id?: string | null }) => unknown[][] | null
}

/** Отправить уведомление в главный чат. `who` — имя агента на языке человека (дверь берёт его из дерева ядра). 989-9: `own` — the element
 *  asks the core to deliver its own-chat copy (it wins over `ownBot: false`); the answer counts those copies in `own`. 1002: `loud` — a
 *  quiet kind that must come whole all the same. */
export async function sendNotice(root: string, n: { kind: NoticeKind; from: string; who: string; text: string; ownBot?: boolean; own?: Own | null; loud?: boolean }): Promise<{ ok: boolean; sent: number; own?: number; id?: string; detail: string }> {
  const text = n.text.trim()
  if (!text) return { ok: false, sent: 0, detail: "no text" }
  // 893-2 (Roma 2864): the words stay for the Pult's «Уведомления» until «Понятно» — kept before sending, a failed send included
  let kept: { id: string; replaced?: unknown[]; quiet?: boolean } | null = null
  const quiet = notices.QUIET.has(n.kind) && n.loud !== true && noticeDigest.ready(root)
  try { kept = notices.add(root, { kind: n.kind, from: n.from, who: n.who, text, files: n.own?.files ?? null, ask: n.own?.ask === true, quiet }) as { id: string; replaced?: unknown[]; quiet?: boolean } | null } catch { /* the carousel is not a condition of sending */ }
  let token = ""
  let chats: string[] = []
  try { token = (readFileSync(join(tgDir(root), ".env"), "utf8").match(/^TELEGRAM_BOT_TOKEN=(.+)$/m)?.[1] ?? "").trim() } catch { /* бот не подключён */ }
  try { chats = ((JSON.parse(readFileSync(join(tgDir(root), "access.json"), "utf8")) as { allowFrom?: unknown[] }).allowFrom ?? []).map(String) } catch { /* никого */ }
  if (!token || !chats.length) {
    journal(root, { from: n.from, kind: n.kind, ok: false, detail: "no-main-bot" })
    return { ok: false, sent: 0, detail: "the main agent's Telegram bot is not connected" }
  }
  const html = noticeHtml(n.kind, n.who, text, noticeLang(root))
  // 893-6 (Roma 2864, 2874: «Fractera: открыть, проверить»): the push leads into this notice's window in the Pult — a web_app button
  const lang = noticeLang(root)
  // 1002: kept for the Pult's list — the element's own chat still hears of its own work, the main chat gets the one line of all elements
  if (kept?.quiet) {
    const own = n.from !== "build" && n.ownBot !== false ? await toOwnBot(root, n.from, html, kept.id, lang, n.kind, text, []) : 0
    void noticeDigest.poke(root).catch(() => null)
    journal(root, { from: n.from, kind: n.kind, ok: true, quiet: true, ...(own ? { own } : {}) })
    return { ok: true, sent: 0, own, id: kept.id, detail: `kept for the Pult's list${own ? `, sent to ${own} chat(s) of the element's own bot` : ""}` }
  }
  const kit = noticeOwn as OwnKit
  const ownText = n.own?.text ? kit.stripClock(n.own.text) || text : text
  const toOwn = () => toOwnBot(root, n.from, html, kept?.id ?? null, lang, n.kind, ownText, n.own?.files ?? [], n.own?.ask === true)
  // 1018 (Roma, 2026-12-26, Telegram 4834: «напоминание из личного штаба дублируются в чате ядра … его надо убрать»): a reminder of an element that
  // speaks in its own bot is heard there alone. Its bot did not take it, or it has none — the main chat, so a reminder is never lost
  let own = 0
  const first = kit.ownFirst({ kind: n.kind, from: n.from, native: n.from !== "build" && (tgMenu as { isNative: (id: string, r: string) => boolean }).isNative(n.from, root) })
  if (first) {
    if (n.own || n.ownBot !== false) own = await toOwn()
    if (own > 0 || (n.ownBot === false && !n.own)) {
      journal(root, { from: n.from, kind: n.kind, ok: true, sent: 0, ...(own ? { own } : { said: true }) })
      return { ok: true, sent: 0, own, ...(kept ? { id: kept.id } : {}), detail: own ? `sent to ${own} chat(s) of the element's own bot` : "the element said it in its own bot" }
    }
  }
  const open = kept ? ((asksTg as { pultOpenUrl: (r: string, l: string, k: string, id: string) => string | null }).pultOpenUrl(root, lang, "notice", kept.id)) : null
  const markup = open ? { reply_markup: { inline_keyboard: [[{ text: lang === "ru" ? "📲 Открыть" : "📲 Open", web_app: { url: open } }]] } } : {}
  let sent = 0
  let why = ""
  for (const chat of chats) {
    try {
      // 639: остаётся — напоминание и сообщение по расписанию не удаляются никогда (636-8)
      const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chat, text: html, parse_mode: "HTML", link_preview_options: { is_disabled: true }, ...markup }),
        signal: AbortSignal.timeout(10_000),
      })
      const j = (await r.json().catch(() => null)) as { ok?: boolean; description?: string; result?: { message_id?: number } } | null
      if (j?.ok) sent += 1
      // 947-2: its message is kept, so a repeat or «Понятно» of a grouped signal takes it out of the chat
      if (j?.ok && kept && typeof j.result?.message_id === "number") notices.setMsg(root, kept.id, "build", chat, j.result.message_id)
      else why = j?.description ?? `HTTP ${r.status}`
    } catch (e) {
      why = (e as Error).message
    }
  }
  // 893-9 (Roma 2880, 2882): an element with its own bot hears its own event there too — the push comes from ITS bot, «Открыть» leads
  // into its own Mini App's window; the main chat and the Pult keep the duplicate, and «Понятно» in either closes it in both (one store)
  // Telegram 2109: an element that already spoke in its own bot asks for no copy there (`ownBot: false`)
  // 989-9: an element that asks the core to deliver its own copy (`own`) gets it — the core is the ONE sender in its chat (G1, G3)
  // (1018: a reminder of a custom element has been there already, before the main chat)
  if (!first && n.from !== "build" && (n.own || n.ownBot !== false)) own = await toOwn()
  // 947-2 (Roma 452): the repeats this signal replaced leave the chat once it is there
  if (sent && kept?.replaced?.length) await (noticeRetract as { retract: (r: string, items: unknown[]) => Promise<unknown> }).retract(root, kept.replaced).catch(() => null)
  journal(root, { from: n.from, kind: n.kind, ok: sent > 0, sent, ...(own ? { own } : {}), ...(why ? { detail: why.slice(0, 200) } : {}) })
  // 993-11-4: the notice's id goes back — the element keeps the same question in each matter's own chat and settles it by this id (990-3)
  const id = kept ? { id: kept.id } : {}
  return sent ? { ok: true, sent, own, ...id, detail: `sent to ${sent} chat(s)${own ? ` and ${own} of the element's own bot` : ""}` } : { ok: false, sent, own, ...id, detail: `Telegram did not take it: ${why}` }
}

type Follow = {
  cardHtml: (text: string, hhmm: string) => string
  overdueHtml: (atMs: number, hhmm: string, lang: string) => string
  hhmmAt: (root: string, element: string, atMs: number) => string
  langOf: (root: string, element: string) => string
}

/** 990-3: the element asks to look at ONE of its reminders of matters now (a decision made in its Mini App) — the follow's peek and the
 *  card's edit in its own chat (`reminder-follow.settle`). null — no such open notice of this element, or no bot of its own. */
export async function settleNotice(root: string, from: string, id: string): Promise<number | null> {
  const b = (asksTg as { bot: (r: string, s: string) => { token: string; chats: string[] } | null }).bot(root, from)
  if (!b) return null
  const f = follow as Follow & { settle: (r: string, el: string, id: string, token: string, o: { tg: (t: string, m: string, body: object) => Promise<unknown>; lang?: string }) => Promise<number | null> }
  const tg = async (token: string, method: string, body: object) => {
    try {
      const r = await fetch(`https://api.telegram.org/bot${token}/${method}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: AbortSignal.timeout(10_000) })
      return await r.json()
    } catch { return { ok: false } }
  }
  return f.settle(root, from, id, b.token, { tg, lang: f.langOf(root, from) })
}

/** The element's own bot, if it has one: the same words, its «Открыть» into its own `/tg` window (a custom element with a Mini App).
 *  989-5 (Roma 2942, 2947): a reminder there is his storyboard's card — the bold «⏰ HH:MM · <first line>», its words, the live
 *  «❗️ Срок прошёл …» — and its body is kept, so the progress hook brings it down the talk (`lib/agent-kit/reminder-follow.cjs`).
 *  989-9: a reminder of matters — a row per file, «✅ Выполнено» (signed with the file's index) and «💬 <title>» into that file. */
async function toOwnBot(root: string, from: string, html: string, id: string | null, lang: string, kind: NoticeKind, text: string, files: OwnFile[], ask = false): Promise<number> {
  const b = (asksTg as { bot: (r: string, s: string) => { token: string; chats: string[] } | null }).bot(root, from)
  if (!b) return 0
  const f = follow as Follow
  const at = Date.now()
  const hhmm = kind === "reminder" ? f.hhmmAt(root, from, at) : ""
  const card = kind === "reminder" ? f.cardHtml(text, hhmm) : null
  // 989-14: a question of the secretary (`ask`) has no minute that passed — the card alone
  const shown = card ? (ask ? card : `${card}\n\n${f.overdueHtml(at, hhmm, f.langOf(root, from))}`) : html
  let url: string | null = null
  let origin: string | null = null
  const kit = noticeOwn as OwnKit
  try {
    const t = (tgMenu as { elementTarget: (r: string, id: string) => { url: string } | null; isNative: (id: string, r: string) => boolean })
    if (id && !t.isNative(from, root)) { const target = t.elementTarget(root, from); if (target) { url = `${target.url}?open=notice:${id}`; origin = kit.originOf(target.url) } }
  } catch { /* no Mini App — the message alone */ }
  // 989-6 (Roma's storyboard: one button «✅ Выполнено»): a reminder's button is the core's one-tap page of this element, signed by its bot
  const ownLang = card ? f.langOf(root, from) : lang
  const signer = noticeDone as { doneUrl: (r: string, el: string, id: string, l: string, f?: number | null) => string | null }
  // 989-9: a reminder of matters — a row per file; without files, the one button of 989-6. 990-1: the secretary's question — one wide
  // button per matter into its chat (`?review=<id>`)
  const rows = card && id && files.length ? kit.rowsOf(files, { doneFor: (i) => signer.doneUrl(root, from, id, ownLang, i), origin, lang: ownLang, ask, id }) : null
  const doneUrl = card && id && !rows ? signer.doneUrl(root, from, id, ownLang) : null
  const markup = rows ? { reply_markup: { inline_keyboard: rows } }
    : doneUrl ? { reply_markup: { inline_keyboard: [[{ text: ownLang === "en" ? "✅ Done" : "✅ Выполнить", web_app: { url: doneUrl } }]] } }
    : url ? { reply_markup: { inline_keyboard: [[{ text: lang === "ru" ? "📲 Открыть" : "📲 Open", web_app: { url } }]] } } : {}
  let n = 0
  for (const chat of b.chats) {
    try {
      // 639: остаётся — the element's own copy of a scheduled message is never deleted either (636-8)
      const r = await fetch(`https://api.telegram.org/bot${b.token}/sendMessage`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chat, text: shown, parse_mode: "HTML", link_preview_options: { is_disabled: true }, ...markup }),
        signal: AbortSignal.timeout(10_000),
      })
      const j = (await r.json().catch(() => null)) as { ok?: boolean; result?: { message_id?: number } } | null
      if (j?.ok) n += 1
      const kept = card ? { text: card, parse_mode: "HTML", link_preview_options: { is_disabled: true }, ...markup } : null
      if (j?.ok && id && typeof j.result?.message_id === "number") notices.setMsg(root, id, from, chat, j.result.message_id, kept)
    } catch { /* the main chat already has it */ }
  }
  return n
}
