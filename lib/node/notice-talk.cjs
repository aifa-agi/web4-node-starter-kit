// THE TALK BEHIND A REMINDER (core step 967-2). Roma, 2026-12-14, Telegram 1075: «где должен располагаться … текст показывающий как шел
// диалог по этой теме … в виде чата карточка слева карточка справа как в Telegram»; 1080: «контейнер с вертикальной прокруткой и ленивой
// загрузкой … примерно 10 последних сообщений … сервер возвращает ещё 10»; 1082: «сообщение … в формате Telegram компактные и красивые …
// сообщения от терминала это жуткая свалка». The node's diary (`lib/agent-kit/memory/record.cjs`, data/node/memory/episodes, copied without
// a model) already holds every word of the person and of every agent; here, for one reminder: only the rows of the agent that sent it,
// only Telegram, only the person's and the agent's words. The first page ends where that matter was talked about — found by the diary's
// own search (`recall.cjs`: by meaning, else by words); nothing found — the rows before the reminder. Then pages of 10 go back in time.
// An app of its own has its own owner: its talk is never given to the architect (804-7, the same rule as the diary's search). No model.
// 968-A5: an element that keeps its talk in its own chat store (template lib/chat/store.mjs) answers first — the chat of the matter the
// reminder's first link names (the window's «Mini App» button reads the same id), through its door `GET /api/chat` on this machine's
// loopback with its OWN key (element-call-key.cjs): pages by message ids, its pictures through the core (`talkFile`), the key never in
// the browser. No door, an element before the store, a refusal or an empty chat — the diary, as before (968: «alongside, then the switch»).
const fs = require('node:fs')
const path = require('node:path')
// static paths: the core's build bundles this file and refuses a require by a computed path (BUNDLE_REQUIRES)
const recall = require('../agent-kit/memory/recall.cjs')
const elementApp = require('../web4-items/element-app.cjs')
const callKey = require('./element-call-key.cjs')

const PAGE = 10
const MONTHS = 12
// the answer to the line that names the matter belongs to it (same session, half an hour at most)
const AFTER_MS = 30 * 60_000
// the process words the agents once put first («Рабочий процесс», node step 552) — not the person's reading
const PROCESS = /^\s*(?:Рабочий процесс|Строительный процесс|Working process|Build process)(?:\s*[—–-]\s*[^\s,.:]+)?\s*[:.]?\s*/
// the chat store's cursor — `m:<chat>:<message id>` (an id of the store: letters, digits, _ or -, at most 64)
const CURSOR = /^m:([A-Za-z0-9_-]{1,64}):([A-Za-z0-9_-]{1,64})$/
const ID = /^[A-Za-z0-9_-]{1,64}$/
const DOOR_MS = 3000
const PIC_MAX = 4 * 1024 * 1024
const PICTURE = /^image\/(png|jpeg|webp|gif)$/
// 968-B4-a: the Telegram plugin's words for a message with no caption («(photo)», «(video)» …) — talk kept before the writer dropped
// them beside a file still holds them; a line with its picture shows the picture alone (lib/agent-kit/memory/chat-keep.cjs PLACEHOLDER)
const PLACEHOLDER = /^\((?:photo|video|video note|voice message|document: [^)\n]*|audio: [^)\n]*|sticker[^)\n]*)\)$/

const episodesOf = (root) => path.join(root, 'data', 'node', 'memory', 'episodes')

/** The matter a reminder points at: the last segment of its first link — the id the window gives Telegram as `startapp`. */
function matterOf(text) {
  const m = /https?:\/\/[^\s«»"]+/.exec(String(text ?? ''))
  if (!m) return null
  const seg = m[0].replace(/[).,;]+$/, '').split('?')[0].split('#')[0].replace(/\/+$/, '').split('/').pop()
  return ID.test(seg) ? seg : null
}

/** The element's door on this machine's loopback and its own key; null without a port or a key. */
function doorOf(root, agent) {
  let reg = null
  try { reg = JSON.parse(fs.readFileSync(path.join(root, 'WEB4-ITEMS-REGISTRY', 'web4-items.json'), 'utf8')) } catch { return null }
  const e = (reg.services || []).find((x) => x && x.id === agent)
  const key = e && Number(e.port) > 0 ? callKey.keyFor(agent, { root }) : ''
  return key ? { base: `http://127.0.0.1:${Number(e.port)}`, key } : null
}

const ask = (door, p) => fetch(`${door.base}${p}`, { headers: { 'x-node-key': door.key }, cache: 'no-store', signal: AbortSignal.timeout(DOOR_MS) })

/** A page of messages (UIMessage) as the window's lines: the text, the pictures by their part index, the cursor `c`. */
function linesOf(chat, messages) {
  const out = []
  for (const m of messages) {
    const parts = Array.isArray(m?.parts) ? m.parts : []
    let text = parts.filter((p) => p && p.type === 'text' && typeof p.text === 'string').map((p) => p.text).join('\n').replace(PROCESS, '').trim()
    const files = parts.map((p, i) => (p && p.type === 'file' && PICTURE.test(String(p.mediaType)) ? { i, type: p.mediaType } : null)).filter(Boolean)
    if (files.length && PLACEHOLDER.test(text)) text = ''
    const at = Number(m?.metadata?.at)
    if (!ID.test(String(m?.id)) || (!text && !files.length)) continue
    out.push({ t: new Date(Number.isFinite(at) ? at : 0).toISOString(), who: m.role === 'user' ? 'person' : 'agent', text, c: `m:${chat}:${m.id}`, ...(files.length ? { files } : {}) })
  }
  return out
}

/** One page of a matter's chat from the element's own door — `{ lines, more, newer }`; null: no door, an element before the store, a
 *  refusal (a 401 is logged: the node's key and the element's disagree). */
async function storePage(root, agent, chat, { before = null, after = null } = {}) {
  const door = doorOf(root, agent)
  if (!door) return null
  const q = new URLSearchParams({ chat, limit: String(PAGE) })
  if (before) q.set('before', before)
  if (after) q.set('after', after)
  try {
    const res = await ask(door, `/api/chat?${q}`)
    if (res.status === 401) console.log(`[notice-talk] ${agent}: its chat door refused the node's key (401) — the diary answers`)
    if (!res.ok) return null
    const j = await res.json()
    return j && j.ok === true && Array.isArray(j.messages) ? { lines: linesOf(chat, j.messages), more: !!j.before, newer: !!j.after } : null
  } catch { return null }
}

/** The Telegram rows of one agent, oldest first, as the diary keeps them plus `shown` — the words without a process word. */
function rowsOf(root, agent) {
  const dir = episodesOf(root)
  let files = []
  try { files = fs.readdirSync(dir).filter((f) => /^\d{4}-\d{2}\.jsonl$/.test(f)).sort().slice(-MONTHS) } catch { return [] }
  const out = []
  for (const f of files) {
    let text = ''
    try { text = fs.readFileSync(path.join(dir, f), 'utf8') } catch { continue }
    for (const line of text.split('\n')) {
      if (!line) continue
      let r = null
      try { r = JSON.parse(line) } catch { continue }
      if (!r || r.agent !== agent || r.via !== 'telegram' || (r.who !== 'person' && r.who !== 'agent') || typeof r.text !== 'string' || typeof r.t !== 'string') continue
      // the row stays as the diary keeps it: its vector id is made of its text (embed.cjs rowId); `shown` is what the person reads
      const shown = r.text.replace(PROCESS, '').trim()
      if (shown) out.push({ ...r, shown })
    }
  }
  return out.sort((a, b) => (a.t < b.t ? -1 : a.t > b.t ? 1 : 0))
}

/** Is this agent an app of its own (another owner)? Its talk stays its owner's. */
function ownApp(root, agent) {
  try { return new Set(elementApp.ownApps(root)).has(agent) } catch { return true } // unreadable registry — refuse rather than show
}

/** The row a reminder's words point at: the diary's own search, by meaning first, else by words; null when nothing covers them. */
async function anchorOf(root, words, agent, rows) {
  if (!rows.length || !String(words ?? '').trim()) return null
  try {
    const r = await recall.recallBest(words, agent, { rows, ms: 3000 })
    if (r?.found?.[0]?.row) return r.found[0].row
  } catch { /* the words below */ }
  try { return recall.findings(words, agent, { rows })[0]?.row ?? null } catch { return null }
}

/** The end of the first page: the anchor's exchange — the anchor and the agent's answers right after it (same session, half an hour);
 *  no anchor — the last row before `at`. A new question of the person is another exchange and stays below the fold. */
function firstEnd(rows, anchor, at) {
  if (!anchor) return at
  const i = rows.findIndex((r) => r.t === anchor.t && r.session === anchor.session && r.who === anchor.who)
  let end = anchor.t
  for (let j = i + 1; i >= 0 && j < rows.length; j++) {
    const r = rows[j]
    if (r.session !== anchor.session || r.who !== 'agent' || Date.parse(r.t) - Date.parse(anchor.t) > AFTER_MS) break
    end = r.t
  }
  return end
}

/** One page of the talk, oldest first: rows with t ≤ `until` (the first page) or t < `before` (an older page) — the last 10 of them,
 *  `more` when older ones remain; or t > `after` (a newer page, below the first) — the first 10, `newer` when more remain. */
function page(rows, { until = null, before = null, after = null } = {}) {
  const shown = (pick) => pick.map((r) => ({ t: r.t, who: r.who, text: r.shown ?? r.text }))
  if (after) {
    const fit = rows.filter((r) => r.t > after)
    return { lines: shown(fit.slice(0, PAGE)), newer: fit.length > PAGE }
  }
  const fit = rows.filter((r) => (before ? r.t < before : !until || r.t <= until))
  const pick = fit.slice(-PAGE)
  return { lines: shown(pick), more: fit.length > pick.length }
}

/**
 * The talk of a reminder: `{ ok, lines, more, newer, found }` — opened where the matter was talked about (`found`: «found» by the diary's
 * search, else «last» — the rows before the reminder); `more` — older rows above, `newer` — rows below the first page (Telegram opens a
 * replied message the same way). `before` / `after` (ISO times of the oldest / newest line on screen) ask the next page up / down.
 * Refusals: `own-app` (another owner's talk), `no-agent`, `bad-cursor`.
 * @param {string} root @param {{ from: string, text: string, at?: string }} notice @param {{ before?: string | null, after?: string | null }} [o]
 */
const agentOf = (notice) => (typeof notice?.from === 'string' && /^[a-z0-9][a-z0-9-]{0,63}$/.test(notice.from) ? notice.from : null)

async function talk(root, notice, { before = null, after = null } = {}) {
  const agent = agentOf(notice)
  if (!agent) return { ok: false, reason: 'no-agent' }
  if (ownApp(root, agent)) return { ok: false, reason: 'own-app' }
  const cursor = before ?? after
  const chat = matterOf(notice.text)
  // 968-A5: a page of the chat store — its cursor names THIS reminder's chat, never another chat of the element
  const kept = typeof cursor === 'string' ? CURSOR.exec(cursor) : null
  if (kept) {
    if (kept[1] !== chat) return { ok: false, reason: 'bad-cursor' }
    const p = await storePage(root, agent, chat, before ? { before: kept[2] } : { after: kept[2] })
    if (!p) return { ok: false, reason: 'offline' }
    return before ? { ok: true, lines: p.lines, more: p.more } : { ok: true, lines: p.lines, newer: p.newer }
  }
  if (cursor != null && (typeof cursor !== 'string' || Number.isNaN(Date.parse(cursor)))) return { ok: false, reason: 'bad-cursor' }
  if (cursor == null && chat) {
    const p = await storePage(root, agent, chat)
    if (p && p.lines.length) return { ok: true, lines: p.lines, more: p.more, newer: false, found: 'chat' }
  }
  const rows = rowsOf(root, agent)
  if (before) return { ok: true, ...page(rows, { before }) }
  if (after) return { ok: true, ...page(rows, { after }) }
  const anchor = await anchorOf(root, notice.text, agent, rows)
  const until = firstEnd(rows, anchor, notice.at ?? new Date().toISOString())
  return { ok: true, ...page(rows, { until }), newer: rows.some((r) => r.t > until), found: anchor ? 'found' : 'last' }
}

/**
 * 968-A5: a picture of a reminder's chat for the Pult — `{ ok, type, data }` (base64): only a part of a message of THAT reminder's chat,
 * of its element, pictures only, at most 4 MB; the element's door is asked with its own key, which never leaves the core.
 * Refusals: own-app, bad-file, no-door, gone (not in that chat, no such picture), too-big, offline.
 */
async function talkFile(root, notice, cursor, idx) {
  const agent = agentOf(notice)
  if (!agent) return { ok: false, reason: 'no-agent' }
  if (ownApp(root, agent)) return { ok: false, reason: 'own-app' }
  const m = typeof cursor === 'string' ? CURSOR.exec(cursor) : null
  const i = Number(idx)
  const chat = matterOf(notice.text)
  if (!m || !chat || m[1] !== chat || !Number.isSafeInteger(i) || i < 0 || i > 99) return { ok: false, reason: 'bad-file' }
  const door = doorOf(root, agent)
  if (!door) return { ok: false, reason: 'no-door' }
  try {
    const own = await ask(door, `/api/chat?${new URLSearchParams({ chat, around: m[2], limit: '1' })}`)
    await own.text().catch(() => '')
    if (!own.ok) return { ok: false, reason: own.status === 404 ? 'gone' : 'no-door' }
    const res = await ask(door, `/api/chat/file?${new URLSearchParams({ message: m[2], idx: String(i) })}`)
    const type = String(res.headers.get('content-type') ?? '').split(';')[0].trim().toLowerCase()
    if (!res.ok || !PICTURE.test(type)) { await res.text().catch(() => ''); return { ok: false, reason: 'gone' } }
    const buf = Buffer.from(await res.arrayBuffer())
    return buf.length > PIC_MAX ? { ok: false, reason: 'too-big' } : { ok: true, type, data: buf.toString('base64') }
  } catch { return { ok: false, reason: 'offline' } }
}

// 989-12: `doorOf` is also the way to the element's door «Выполнено» (`lib/node/reminder-door.cjs`) — the same loopback, its own key
module.exports = { talk, talkFile, matterOf, rowsOf, page, firstEnd, linesOf, doorOf, PAGE, PROCESS }
