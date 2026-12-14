// THE TALK BEHIND A REMINDER (core step 967-2). Roma, 2026-12-14, Telegram 1075: «где должен располагаться … текст показывающий как шел
// диалог по этой теме … в виде чата карточка слева карточка справа как в Telegram»; 1080: «контейнер с вертикальной прокруткой и ленивой
// загрузкой … примерно 10 последних сообщений … сервер возвращает ещё 10»; 1082: «сообщение … в формате Telegram компактные и красивые …
// сообщения от терминала это жуткая свалка». The node's diary (`lib/agent-kit/memory/record.cjs`, data/node/memory/episodes, copied without
// a model) already holds every word of the person and of every agent; here, for one reminder: only the rows of the agent that sent it,
// only Telegram, only the person's and the agent's words. The first page ends where that matter was talked about — found by the diary's
// own search (`recall.cjs`: by meaning, else by words); nothing found — the rows before the reminder. Then pages of 10 go back in time.
// An app of its own has its own owner: its talk is never given to the architect (804-7, the same rule as the diary's search). No model.
const fs = require('node:fs')
const path = require('node:path')
// static paths: the core's build bundles this file and refuses a require by a computed path (BUNDLE_REQUIRES)
const recall = require('../agent-kit/memory/recall.cjs')
const elementApp = require('../web4-items/element-app.cjs')

const PAGE = 10
const MONTHS = 12
// the answer to the line that names the matter belongs to it (same session, half an hour at most)
const AFTER_MS = 30 * 60_000
// the process words the agents once put first («Рабочий процесс», node step 552) — not the person's reading
const PROCESS = /^\s*(?:Рабочий процесс|Строительный процесс|Working process|Build process)(?:\s*[—–-]\s*[^\s,.:]+)?\s*[:.]?\s*/

const episodesOf = (root) => path.join(root, 'data', 'node', 'memory', 'episodes')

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
async function talk(root, notice, { before = null, after = null } = {}) {
  const agent = typeof notice?.from === 'string' && /^[a-z0-9][a-z0-9-]{0,63}$/.test(notice.from) ? notice.from : null
  if (!agent) return { ok: false, reason: 'no-agent' }
  if (ownApp(root, agent)) return { ok: false, reason: 'own-app' }
  const cursor = before ?? after
  if (cursor != null && (typeof cursor !== 'string' || Number.isNaN(Date.parse(cursor)))) return { ok: false, reason: 'bad-cursor' }
  const rows = rowsOf(root, agent)
  if (before) return { ok: true, ...page(rows, { before }) }
  if (after) return { ok: true, ...page(rows, { after }) }
  const anchor = await anchorOf(root, notice.text, agent, rows)
  const until = firstEnd(rows, anchor, notice.at ?? new Date().toISOString())
  return { ok: true, ...page(rows, { until }), newer: rows.some((r) => r.t > until), found: anchor ? 'found' : 'last' }
}

module.exports = { talk, rowsOf, page, firstEnd, PAGE, PROCESS }
