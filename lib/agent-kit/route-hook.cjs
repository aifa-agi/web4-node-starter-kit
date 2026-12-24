#!/usr/bin/env node
// THE ROUTER IN AN ELEMENT'S FACE (node step 993-5, Д1; Roma, 2026-12-20, Telegram 3272: «я должен понимать что первый этап закрыт и ты
// готов её протестировать на Рома два»). A `UserPromptSubmit` hook of the element's face session — the one that reads its bot — given by
// the bridge only while `data/services/<id>/router.json` says { "on": true } (`modes.routeHooks`):
//   1. ONE plain Telegram message of the person (no photo, voice or file, no batch) — anything else passes untouched;
//   2. the router reads: the time on the person's wall, the last lines of this element's diary, the candidates the node's per-message
//      search names in the tree (lib/agent-kit/memory/threads.cjs, no model) → lib/agent-kit/router-run.cjs (bare; Sonnet → Opus);
//   3. a decision code carries out whole — only answer, ask and matter parts — is carried out: each matter part handed to its executor
//      by the element's own command (`scripts/projects.mjs hand`, run as the element), the reply through the element's bot with the HQ's
//      voice, the exchange kept in the diary and in the element's chat store (`scripts/chat.mjs save`, as chat-keep does), and the
//      prompt BLOCKED — the face's model never runs for it (probe 2026-12-20: `decision: block` → 0 turns, 0 API ms, 0 tokens);
//      1011-6 (Roma 4105, 4177): something NEW to do — a plan, an errand, a reminder — goes to the element's planner by its own command
//      (`projects plan`): it asks where and when with its own buttons, the matter is born by it, one card ends the talk;
//   4. anything else — a new item, a build, a review, a node command, the router silent or failed, an executor that refused — passes
//      to the face as today, with one context line of the router's reading. The bot never goes silent.
// Every message leaves one line in data/node/router-live/<id>.jsonl — what was decided and done, its tokens and seconds, never the words.
// 🛑 A hook never breaks the session: any error → the message passes to the face (exit 0).
//   as a hook:  node route-hook.cjs <element id>   < hook JSON (UserPromptSubmit)
const fs = require('node:fs')
const path = require('node:path')
const { execFile, spawnSync } = require('node:child_process')

const ROOT = path.join(__dirname, '..', '..')
const record = require('./memory/record.cjs')
const routerRun = require('./router-run.cjs')

const AGENT = /^[a-z][a-z0-9-]{0,39}$/
const PLACEHOLDER = /^\((?:photo|video|video note|voice message|document: [^)\n]*|audio: [^)\n]*|sticker[^)\n]*)\)$/
const CODE_DESKS = new Set(['answer', 'ask', 'matter'])
const KINDS = new Set(['talk', 'hint', 'text', 'plan', 'research', 'build'])
const UNITS = new Set(['event', 'action', 'matter'])
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const TAIL = 1024 * 1024
const minEnv = () => ({ PATH: process.env.PATH || '/usr/local/bin:/usr/bin:/bin', HOME: process.env.HOME || '/', LANG: process.env.LANG || 'C.UTF-8', NODE_ENV: 'production' })

const readJson = (file, fallback = null) => { try { return JSON.parse(fs.readFileSync(file, 'utf8')) } catch { return fallback } }
const own = (root, element, ...p) => path.join(root, 'data', 'services', element, ...p)

/** The switch of this step: data, never a build. */
function flagOn(root, element) {
  return AGENT.test(String(element ?? '')) && readJson(own(root, element, 'router.json'), {})?.on === true
}

/** One plain Telegram message of the person → { chat, msg, text, user, userId, ts } or null. */
function parse(prompt) {
  const ch = String(prompt ?? '').trim().match(record.CHANNEL)
  if (!ch || !/telegram/.test(ch[1])) return null
  const a = (n) => record.attr(ch[2], n)
  if (a('image_path') || a('attachment_file_id')) return null
  const text = ch[3].trim()
  if (!text || text.includes('<channel') || PLACEHOLDER.test(text)) return null
  const chat = Number(a('chat_id'))
  const msg = Number(a('message_id'))
  if (!Number.isSafeInteger(chat) || !Number.isSafeInteger(msg)) return null
  return { chat, msg, text, user: a('user') || '', userId: a('user_id') || String(chat), ts: a('ts') || '' }
}

/** 993-10 item 7: now on the person's wall with its zone — { wall, tz }; no zone kept — this machine's own wall and zone. */
function clockOf(root, element, at = Date.now()) {
  try { const z = require('../node/person-zone.cjs').now(root, element, at); if (z?.wall) return z } catch { /* the machine's below */ }
  const d = new Date(at)
  const two = (n) => String(n).padStart(2, '0')
  return { wall: `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())} ${two(d.getHours())}:${two(d.getMinutes())}`, tz: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC' }
}

/** The time on the person's wall, as the router reads it: «YYYY-MM-DD HH:MM, Weekday». */
function nowText(root, element, at = Date.now()) {
  let wall = null
  try { wall = require('../node/person-zone.cjs').now(root, element, at)?.wall ?? null } catch { /* the machine's clock below */ }
  if (wall) {
    const [y, m, d] = wall.slice(0, 10).split('-').map(Number)
    return `${wall}, ${DAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]}`
  }
  const n = new Date(at)
  const p = (v) => String(v).padStart(2, '0')
  return `${n.getFullYear()}-${p(n.getMonth() + 1)}-${p(n.getDate())} ${p(n.getHours())}:${p(n.getMinutes())}, ${DAYS[n.getDay()]}`
}

/** The tail of a file — the diary grows by megabytes a month; the last lines live at its end. */
function tailOf(file, bytes = TAIL) {
  let fd = null
  try {
    fd = fs.openSync(file, 'r')
    const size = fs.fstatSync(fd).size
    const from = Math.max(0, size - bytes)
    const buf = Buffer.alloc(size - from)
    fs.readSync(fd, buf, 0, buf.length, from)
    const text = buf.toString('utf8')
    return from > 0 ? text.slice(text.indexOf('\n') + 1) : text
  } catch { return '' } finally { if (fd !== null) try { fs.closeSync(fd) } catch { /* closed */ } }
}

/** The last Telegram lines of this element's talk from the diary: «person: …» / «HQ: …». */
function recentLines(element, n = 6, { episodes = record.EPISODES, at = Date.now() } = {}) {
  const cur = new Date(at)
  const prev = new Date(Date.UTC(cur.getUTCFullYear(), cur.getUTCMonth(), 0))
  const rows = []
  for (const m of [prev.toISOString().slice(0, 7), cur.toISOString().slice(0, 7)]) {
    for (const line of tailOf(path.join(episodes, `${m}.jsonl`)).split('\n')) {
      if (!line) continue
      let r
      try { r = JSON.parse(line) } catch { continue }
      if (r.agent === element && r.via === 'telegram' && (r.who === 'person' || r.who === 'agent')) rows.push(r)
    }
  }
  return rows.slice(-n).map((r) => `${r.who === 'agent' ? 'HQ' : 'person'}: ${String(r.text).replace(/\s+/g, ' ').slice(0, 240)}`)
}

/** The router's candidates from the element's tree (no model): the per-message search's own store and verdict, LOOSER than the line it
 *  gives the face — the three nearest with a meaning of at least 0.25 or shared words. The router is told a candidate may be wrong and
 *  takes one only when the part is really about it (measured 2026-12-20 on kub97: «Мастер по крану перенёс визит на завтра в 11» put the
 *  tap repair second at 0.305, under the strict line's 0.54 — the strict search named nothing and the router proposed a new matter). */
const LOOSE = { minMeaning: 0.25, close: 1, tie: false }
// 993-13 (Roma 3519): each candidate carries its state and next step — the router's input always had their place (router-run.cjs
// inputText), the search never filled it; and the live matters come first (threads.cjs: a closed one only when clearly nearer).
const candOf = (c) => ({ id: c.id, title: c.title, place: c.place, ...(c.state ? { state: c.state } : {}), ...(c.next ? { next: c.next } : {}) })
async function candidatesOf(root, element, dir, text, { match = null, states = null, ms = 4000 } = {}) {
  let asked = []
  try {
    if (match) { const r = await match(element, text, { root, dir }); return (r?.verdict?.named ?? []).map(candOf) }
    const threads = require('./memory/threads.cjs')
    const own = threads.door(root, element)
    if (!own?.search) return []
    // 1011-6: a matter the planner has just asked about comes first — «в Меркадоне» alone is close to nothing in the tree
    asked = await Promise.resolve(own.asked?.(1500)).then((l) => l ?? [], () => [])
    const hits = await own.search(String(text).slice(0, 2000), ms)
    const v = threads.decide(text, hits, { ...LOOSE, states: await threads.statesOf(hits, states ?? own.states, ms) })
    return [...asked, ...v.named.map(candOf).filter((c) => !asked.some((a) => a.id === c.id))]
  } catch { return asked }
}

/** The decision → { act: 'code', replies, hands, plans } | { act: 'pass', why }. Code carries out only what it can carry out whole. `planner` — this element has one: something new is its. */
function planOf(decision, cands = [], clock = null, { planner = false } = {}) {
  const parts = Array.isArray(decision?.parts) ? decision.parts : null
  if (!parts || !parts.length) return { act: 'pass', why: 'no decision' }
  const fresh = (p) => planner && p.desk === 'new' && p.unit !== 'item' && Boolean(String(p.text ?? p.title ?? '').trim())
  if (!parts.every((p) => CODE_DESKS.has(p.desk) || fresh(p))) return { act: 'pass', why: 'a desk for the face' }
  const ids = new Set(cands.map((c) => c.id))
  const said = parts.filter((p) => p.desk === 'answer' || p.desk === 'ask')
  if (said.some((p) => !String(p.reply ?? '').trim())) return { act: 'pass', why: 'an answer without words' }
  const hands = parts.filter((p) => p.desk === 'matter')
  if (hands.some((p) => !ids.has(p.matter) || !String(p.text ?? '').trim())) return { act: 'pass', why: 'a matter part without a found matter or words' }
  return {
    act: 'code',
    replies: said.map((p) => String(p.reply).trim()),
    hands: hands.map((p) => ({ matter: p.matter, text: String(p.text).trim(), kind: KINDS.has(p.kind) ? p.kind : 'talk', unit: UNITS.has(p.unit) ? p.unit : null, attrs: attrsOf(p, decision, clock) })),
    plans: parts.filter(fresh).map((p) => ({ title: String(p.title || p.text).replace(/\s+/g, ' ').trim().slice(0, 200), text: String(p.text || p.title).trim() })),
  }
}

/** 993-10 (Roma 3486, 3494): what the router read beside the words — a place where the act of THIS message happened, whether a time was
 *  said, the person's displeasure with the previous answer — or null. Code acts on it at the matter's answer; Haiku never judges it. */
function attrsOf(p, decision, clock = null) {
  const place = String(p?.place ?? '').replace(/\s+/g, ' ').trim().slice(0, 60)
  const displeased = decision?.displeased === true
  const time = timeOf(p?.when, clock)
  if (!place && !displeased && !time) return null
  return { ...(place ? { place, timed: Boolean(String(p?.when ?? '').trim()) } : {}), ...(displeased ? { displeased: true } : {}), ...(time ? { ...time, ...aheadOf(p) } : {}) }
}

/** 1009 (Roma, 2026-12-23, Telegram 4067, 4069): beside a time ahead — `spot` where it will be, in their words, `minutes` how long it takes, `what` its
 *  kind of activity, `wait` how many of the minutes they only sit in a queue (4088: another thing goes beside those). By them the element asks the node's engine of time and place whether the person makes it. A field not read is left out; the list
 *  of kinds is the element's and the engine's, here only the shape of an id is checked. Pure. */
function aheadOf(p) {
  const spot = String(p?.spot ?? '').replace(/[\s"«»]+/g, ' ').trim().slice(0, 60)
  const minutes = Number.isInteger(p?.minutes) && p.minutes >= 1 && p.minutes <= 1440 ? p.minutes : lastsOf(p)
  const what = String(p?.what ?? '').trim()
  const wait = Number.isInteger(p?.wait) && p.wait >= 1 && minutes && p.wait < minutes ? p.wait : null
  return { ...(spot ? { spot } : {}), ...(minutes ? { minutes } : {}), ...(/^[a-z][a-z-]{1,19}$/.test(what) ? { what } : {}), ...(wait ? { wait } : {}) }
}

/** «с 9 до 11» — the two ends the router read, in minutes; another day or a day with no hour — nothing. */
function lastsOf(p) {
  const [from, to] = [p?.when, p?.until].map((x) => String(x ?? '').trim().replace('T', ' '))
  if (!MOMENT.test(from) || !MOMENT.test(to) || from.slice(0, 10) !== to.slice(0, 10)) return null
  const [a, b] = [from, to].map((x) => Number(x.slice(11, 13)) * 60 + Number(x.slice(14, 16)))
  return b > a ? b - a : null
}

/** 993-10 item 7 (Roma 3486: «действия … за счёт функции скриптов»): a time the part names that is still AHEAD on the person's wall →
 *  { at, wall } — `at` on this machine's clock (the element's calendar runs by it; a server in UTC is an hour off Canary in summer), `wall`
 *  for the words to them; a date alone (counted from tomorrow) stays a date — the element's first-check hour fills it. Past, today with
 *  no hour, a broken shape, no clock — null: code never invents a time. `clock` — { wall: 'YYYY-MM-DD HH:MM', tz }. Pure. */
const MOMENT = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/
const DAY = /^\d{4}-\d{2}-\d{2}$/
function timeOf(when, clock) {
  const w = String(when ?? '').trim().replace('T', ' ')
  const now = String(clock?.wall ?? '')
  if (!MOMENT.test(now)) return null
  if (DAY.test(w)) return w > now.slice(0, 10) ? { at: w, wall: w } : null
  if (!MOMENT.test(w) || w <= now) return null
  let at = w
  try { at = require('../node/person-zone.cjs').convert(w, clock.tz) ?? w } catch { /* the same clock */ }
  return { at, wall: w }
}

/** The attributes as ONE word `--attrs=<json>`: an older template's plainOf drops a word that starts with `--` and never glues it into
 *  the person's words, as a `--flag value` pair would; a template that knows it reads it (993-10-3). */
const attrsArg = (attrs) => (attrs ? [`--attrs=${JSON.stringify(attrs)}`] : [])

/** 993-16 (Roma 3546, 3548): the desk «element» — a job of volume or autonomy needs a hand of its own with its own subscription. The face
 *  never designs it in its own turn: it gives the job an item of the section «Разработка элементов» and proposes the matter; the
 *  person's press runs the design on Opus max (the template's runMatter). An element whose Projects lack the section proposes it where it fits. */
const ELEMENT_WAY = 'desk element: never design or build it in this turn — `npm run projects -- item <content-stream|video|browser|monitoring> "<the future element>"` (the section «Разработка элементов»), then `npm run projects -- propose <group>/<item> "<title>" --text … --choice … --recommend work` and your answer with `reply --open <its id>`; the press runs the design on Opus max (no such section in your Projects — propose it where it fits)'

/** 1009: a new matter told with its own day or hour — «завтра в 12 катер в Лос-Гигантесе» — has nothing to choose: their word set it. It is a file at once, on
 *  the clock with what the day needs; the node then says itself when to leave or that they will not make it. */
const HOUR_WAY = 'desk new with its day or hour: a file at once, never a proposal — `npm run projects -- add <group>/<item> "<title>" --text "<their words>" --at "<when>"` with the flags above, then your short answer by `npm run projects -- reply … --open <its id>`; the node itself adds when to leave, or asks with the hours that fit'

/** 1011-6: the same new thing where the element has a planner: one command, and nothing of the face's after it. */
const PLAN_WAY = (chat, msg) => `desk new: one command for each — \`npm run projects -- plan "<their words for it>" --title "<title>" --chat ${chat ?? '<chat id>'}${msg ? ` --msg ${msg}` : ''}\`: the node's planner asks where and when by itself with its own buttons and ends with one card; never a proposal, never \`add\`, never a question of yours about it`

/** The router's reading in one line for the face, when the face does the work. `planner` — { chat, msg } of an element that has one. */
function readingOf(decision, planner = null) {
  const parts = Array.isArray(decision?.parts) ? decision.parts : []
  if (!parts.length) return ''
  // 1009: what the day needs of a time ahead goes as the flags of the face's own command — copied, never thought up
  const flags = (p) => Object.entries(aheadOf(p)).map(([k, v]) => ({ spot: `--place "${v}"`, minutes: `--minutes ${v}`, what: `--what ${v}`, wait: `--wait ${v}` }[k])).join(' ')
  const one = (p) => [p.desk, p.matter, p.title ? `«${p.title}»` : null, p.kind, p.command, p.when ? `when ${p.when} ${flags(p)}`.trim() : null].filter(Boolean).join(' ')
  const way = [parts.some((p) => p.desk === 'element') ? ELEMENT_WAY : null, planner && parts.some((p) => p.desk === 'new' && p.unit !== 'item') ? PLAN_WAY(planner.chat, planner.msg) : parts.some((p) => p.desk === 'new' && p.when && p.unit !== 'item') ? HOUR_WAY : null].filter(Boolean).map((w) => `; ${w}`).join('')
  return `⟦router · ${parts.map(one).join(' + ').slice(0, 700)} — the router's reading of this message; check it and do the work as your instruction says${way}⟧`
}

/** The line that opens a reply naming several matters — the person's language by their words. */
function manyLine(n, text) {
  if (/[а-яё]/i.test(text)) return `В сообщении ${n} ${n < 5 ? 'дела' : 'дел'} 👇 Если понял не так — просто уточни.`
  return `There are ${n} matters in your message 👇 If I got it wrong, just say so.`
}

const tokenOf = (root, element) => {
  try { return (fs.readFileSync(own(root, element, 'channel', 'telegram', '.env'), 'utf8').split(/\r?\n/).find((l) => l.startsWith('TELEGRAM_BOT_TOKEN=')) ?? '').slice('TELEGRAM_BOT_TOKEN='.length).trim() || null } catch { return null }
}
const langOf = (root, element) => readJson(own(root, element, 'channel', 'telegram', 'person.json'), {})?.lang || 'ru'

/** The reply through the element's own bot, with the HQ's voice as its first line → { ok, id } | { ok: false, why }. */
async function send(root, element, chat, text, { fetchImpl = fetch } = {}) {
  const token = tokenOf(root, element)
  if (!token) return { ok: false, why: 'no bot token' }
  const voiced = require('./voice.cjs').withVoice({ text }, { mode: 'work', hq: true, lang: langOf(root, element) })
  try {
    // 639: остаётся — the router's answer to the person is the turn's result, never a vanishing line
    const r = await fetchImpl(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: chat, text: voiced.text, ...(voiced.format === 'markdownv2' ? { parse_mode: 'MarkdownV2' } : {}) }),
      signal: AbortSignal.timeout(15_000),
    })
    const b = await r.json().catch(() => ({}))
    return b?.ok ? { ok: true, id: b.result?.message_id ?? null } : { ok: false, why: String(b?.description ?? `HTTP ${r.status}`).slice(0, 200) }
  } catch (e) { return { ok: false, why: String(e?.message ?? e).slice(0, 200) } }
}

/** The element's own command, run as the element (the wall on a server; at home the same minimal environment) → { ok, out } | { ok, why }. */
function runOwn(root, dir, base, { spawn = spawnSync, timeout = 30_000 } = {}) {
  let w = { wrapped: false }
  try { w = require('../hosting/element-wall.cjs').asElement(root, dir, 'node', base, {}, {}) } catch { /* at home */ }
  const r = spawn(w.wrapped ? w.cmd : process.execPath, w.wrapped ? w.args : base, { cwd: dir, env: minEnv(), encoding: 'utf8', timeout, windowsHide: true, maxBuffer: 1024 * 1024 })
  if (!r || r.status !== 0) return { ok: false, why: String(r?.stderr || r?.error?.message || `exit ${r?.status}`).trim().slice(-300) }
  return { ok: true, out: String(r.stdout ?? '').trim().split('\n').pop() }
}

/** The same command, awaited: the planner thinks for seconds, and the thinking draft must be redrawn meanwhile. A given `spawn` (tests) is asked as before. */
async function runLong(root, dir, base, { spawn = spawnSync, timeout = 100_000 } = {}) {
  if (spawn !== spawnSync) return runOwn(root, dir, base, { spawn, timeout })
  let w = { wrapped: false }
  try { w = require('../hosting/element-wall.cjs').asElement(root, dir, 'node', base, {}, {}) } catch { /* at home */ }
  return new Promise((done) => execFile(w.wrapped ? w.cmd : process.execPath, w.wrapped ? w.args : base, { cwd: dir, env: minEnv(), encoding: 'utf8', timeout, windowsHide: true, maxBuffer: 1024 * 1024 }, (e, stdout, stderr) =>
    done(e ? { ok: false, why: String(stderr || stdout || e.message).trim().slice(-300) } : { ok: true, out: String(stdout ?? '').trim().split('\n').pop() })))
}
/** What the element's planner said of its turn: { road, matter, title, said: [words the person got from it], reply? } — or null, the command was another one. */
function plannedOf(out) {
  const m = /^===PROJECTS_PLANNED=== (\{.*\})$/.exec(String(out ?? ''))
  try { const p = m && JSON.parse(m[1]); return p && typeof p.road === 'string' ? { ...p, said: Array.isArray(p.said) ? p.said.map(String) : [] } : null } catch { return null }
}
/** Has this element a planner of its own (its template is of 1011 or later). */
const hasPlanner = (dir) => fs.existsSync(path.join(dir, 'lib', 'engine', 'live.mjs'))

/** The exchange into the diary (the person's switch respected) and into the element's chat store (`general`). */
function keep(root, dir, element, session, m, reply, { spawn = spawnSync, episodes = record.EPISODES, memoryOn = record.memoryOn } = {}) {
  const t = new Date().toISOString()
  if (memoryOn()) {
    try {
      fs.mkdirSync(episodes, { recursive: true })
      const rows = [{ t, agent: element, session, who: 'person', via: 'telegram', ...(m.user ? { user: m.user } : {}), text: m.text }]
      if (reply?.text) rows.push({ t, agent: element, session, who: 'agent', via: 'telegram', text: reply.text })
      fs.appendFileSync(path.join(episodes, `${t.slice(0, 7)}.jsonl`), rows.map((r) => JSON.stringify(r)).join('\n') + '\n')
    } catch { /* the diary is a courtesy here */ }
  }
  if (!fs.existsSync(path.join(dir, 'scripts', 'chat.mjs'))) return
  const at = Date.parse(m.ts) || Date.now()
  const person = ['--chat', 'general', '--via', 'telegram', '--author', `person:${String(m.userId).replace(/[^A-Za-z0-9_.-]/g, '_').slice(0, 64)}`, '--role', 'user', '--tg', `${m.chat}:${m.msg}`, '--at', String(at), '--text', m.text]
  runOwn(root, dir, ['scripts/chat.mjs', 'save', ...person], { spawn, timeout: 20_000 })
  if (reply?.id) runOwn(root, dir, ['scripts/chat.mjs', 'save', '--chat', 'general', '--via', 'telegram', '--author', 'agent', '--role', 'assistant', '--tg', `${m.chat}:${reply.id}`, '--at', String(Date.now()), '--sender', 'hq', '--text', reply.text], { spawn, timeout: 20_000 })
}

function logLine(root, element, row) {
  try {
    const dir = path.join(root, 'data', 'node', 'router-live')
    fs.mkdirSync(dir, { recursive: true })
    fs.appendFileSync(path.join(dir, `${element}.jsonl`), `${JSON.stringify({ at: new Date().toISOString(), ...row })}\n`)
  } catch { /* the log is a courtesy */ }
}

const PASS = (context = '') => (context ? { hookSpecificOutput: { hookEventName: 'UserPromptSubmit', additionalContext: context } } : null)

/** The node's own thinking draft while the router works — the same «🧠 thinking HH:MM:SS <who>: <what>» lines a working agent shows
 *  (lib/agent-kit/progress.cjs `render`; Bot API `sendMessageDraft`, Telegram's temporary preview that never stays in the feed), a line per
 *  stage, redrawn every 8 s until stopped. Roma 3306/3308: «Где у меня инструмент который показывает что агент думает?» — a blocked prompt
 *  calls no tool, so the face never drew it. → { say(what), stop() } */
function thinking(root, element, chat, { fetchImpl = fetch } = {}) {
  const token = tokenOf(root, element)
  if (!token) return { say: () => {}, stop: () => {} }
  let progress = null
  let who = 'Личный Штаб'
  try { progress = require('./progress.cjs'); who = progress.draftVoice(root, element, 'work', langOf(root, element)) || who } catch { /* plain lines */ }
  const lines = []
  const draftId = 1 + Math.floor(Math.random() * 2_000_000_000)
  const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const text = () => (progress ? progress.render(lines) : `<pre>${lines.map((l) => `🧠 thinking ${esc(l.at)} ${esc(l.who)}:\n   ${esc(l.what)}`).join('\n')}</pre>`)
  // 639: исчезает — a draft is Telegram's own temporary preview, it never stays in the feed
  const draw = () => fetchImpl(`https://api.telegram.org/bot${token}/sendMessageDraft`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ chat_id: chat, draft_id: draftId, text: text(), parse_mode: 'HTML' }), signal: AbortSignal.timeout(5000) }).catch(() => {})
  const say = (what) => { lines.push({ at: new Date().toTimeString().slice(0, 8), who, what }); if (lines.length > 6) lines.shift(); draw() }
  const t = setInterval(draw, 8000)
  return { say, stop: () => clearInterval(t) }
}

const tgCall = async (t, method, body) => { try { const r = await fetch(`https://api.telegram.org/bot${t}/${method}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(10_000) }); return await r.json() } catch { return { ok: false } } }

/** What the face's reply hooks do after every reply, done after the router's own (the inventory of 3247, checked 2026-12-20 on Roma 3314):
 *  ⏰ an open reminder comes back under the talk (989-5, reminder-follow.cjs) and a waiting card goes back below the reply (915-10, cardsDown). */
async function afterReply(root, element, chat, msgId) {
  const token = tokenOf(root, element)
  if (!token) return
  const tg = tgCall
  try { await require('./reminder-follow.cjs').onReply(root, element, chat, token, { tg, withLock: async (_f, fn) => fn(), lang: langOf(root, element) }) } catch { /* never held */ }
  if (msgId) try { await require('./progress.cjs').cardsDown(root, element, token, chat, msgId) } catch { /* never held */ }
}

/** 1011-1 (Roma 4188): a run of one matter ended and its answer went by the element's own command — its open reminder is looked at now. */
async function afterMatter(root, element, thread) {
  const token = tokenOf(root, element)
  return token ? require('./reminder-follow.cjs').afterRun(root, element, thread, { tg: tgCall, token, lang: langOf(root, element) }) : 0
}

/** The hand line kept for its deletion after the answers: data/node/progress/hand-<element>.json, the last 30. */
function rememberHandLine(root, element, line) {
  const f = path.join(root, 'data', 'node', 'progress', `hand-${element}.json`)
  let lines = []
  try { lines = JSON.parse(fs.readFileSync(f, 'utf8')) } catch { /* the first */ }
  fs.mkdirSync(path.dirname(f), { recursive: true })
  fs.writeFileSync(f, JSON.stringify([...(Array.isArray(lines) ? lines : []), line].slice(-30)))
}

/** The line that names the matters a message was handed to (the face's rule: one handed matter — one short line naming it). */
function handLine(titles, text) {
  const list = titles.map((t) => `«${t}»`).join(', ')
  if (/[а-яё]/i.test(text)) return `${titles.length > 1 ? 'Передал в дела' : 'Передал в дело'} ${list} — секретарь уже работает 👇`
  return `Handed to ${titles.length > 1 ? 'the matters' : 'the matter'} ${list} — its secretary is on it 👇`
}

/**
 * One prompt of the face → the hook's output object (`{ decision: 'block', reason }`, a context line, or null — pass untouched).
 * Every outside hand may be given (tests): route, match, send, spawn, now.
 */
async function handle(event, element, { root = ROOT, route = routerRun.route, match = null, sendImpl = send, spawn = spawnSync, now = Date.now, episodes = record.EPISODES, memoryOn = record.memoryOn, typing = thinking, afterReplyImpl = afterReply } = {}) {
  if (!flagOn(root, element)) return null
  const m = parse(event?.prompt)
  if (!m) return null
  const dir = String(event?.cwd ?? '')
  if (!dir || !fs.existsSync(dir)) return null
  try { if (require('./walled-session.cjs').walledAt(root, dir)) return null } catch { /* at home */ }
  const t0 = now()
  // the person pressed «Перейти в чат» in a matter (fresh 30 min): the face goes on from that file — the router never moves it
  try { if (require('./memory/threads.cjs').cameFromFile(element, root, t0)) return null } catch { /* no record */ }
  // 993-5 hole 4: the node's «занят» line never waits for a message the router took — a blocked prompt is never written as read (busy-line.cjs)
  try { require('./busy-line.cjs').markTaken(root, element, m.chat, m.msg) } catch { /* the line may speak once — never the router's failure */ }
  const think = typing(root, element, m.chat)
  think.say('читаю сообщение')
  try { return await routed(event, element, m, dir, t0, { root, route, match, sendImpl, spawn, now, episodes, memoryOn, think, afterReplyImpl }) } finally { think.stop() }
}

/** 1011-12 (Roma, 2026-12-24, Telegram 4370: «Стереть дело будет только голосовая команда»): words that may order a matter erased, or answer that question. Only a sieve: the element's own code reads them (`lib/engine/erase.mjs`)
 *  and says when they are nothing of the kind — a head never decides that a matter is gone. Pure. */
const mayErase = (text) => { const t = String(text ?? '').trim(); return t.length > 0 && t.length <= 200 && (/(?:сотр|стереть|удал|уничтож|erase|delete|destroy|wipe)/iu.test(t) || /^[\s«"]*(?:да|ага|угу|нет|не|оставь|отмена|передумал\p{L}*|yes|yep|no|nope|don't|keep|cancel)(?![\p{L}])/iu.test(t)) }

async function routed(event, element, m, dir, t0, { root, route, match, sendImpl, spawn, now, episodes, memoryOn, think, afterReplyImpl }) {
  if (mayErase(m.text) && fs.existsSync(path.join(dir, 'lib', 'engine', 'erase.mjs'))) {
    const done = runOwn(root, dir, ['scripts/projects.mjs', 'erase', m.text, '--chat', String(m.chat), '--msg', String(m.msg)], { spawn }), p = done.ok ? plannedOf(done.out) : null
    if (p?.reply) {
      const sent = await sendImpl(root, element, m.chat, p.reply)
      logLine(root, element, { msg: m.msg, act: sent.ok ? 'code' : 'pass', erase: p.erase, ms: now() - t0 })
      if (!sent.ok) return PASS(`⟦router · code has read these words as an order to erase a matter (${p.erase}); say this to the person, word for word: «${p.reply}»⟧`)
      keep(root, dir, element, String(event?.session_id ?? ''), m, { id: sent.id, text: p.reply }, { spawn, episodes, memoryOn })
      if (afterReplyImpl) await afterReplyImpl(root, element, m.chat, sent.id)
      return { decision: 'block', reason: `⟦router⟧ handled by code: erase (${p.erase})` }
    }
  }
  think.say('ищу, о каком деле речь')
  const cands = await candidatesOf(root, element, dir, m.text, { match })
  think.say(cands.length ? `нашёл дел: ${cands.length}, решаю, куда отдать` : 'решаю, куда отдать')
  const input = routerRun.inputText({ message: m.text, now: nowText(root, element, t0), recent: recentLines(element, 6, { episodes, at: t0 }), cands })
  let r
  // live: the ladder's top is Opus on HIGH, not max — on max a vague phrase took 30–40 s in the person's chat (Roma 3299–3304: «быстро и дёшево»)
  try { r = await route(input, { env: process.env, timeoutMs: 60_000, topEffort: 'high' }) } catch (e) { r = { decision: null, first: { err: String(e?.message ?? e) } } }
  // 993-12: each call keeps its split and the CLI's own price, so `npm run tokens -- --node` answers what the router costs
  const calls = [r.first, r.top].filter(Boolean).map((c) => ({ model: c.model, start: c.start, out: c.tokens?.out ?? 0, ...(c.tokens ? { in: c.tokens.in ?? 0, cw: c.tokens.cw ?? 0, cr: c.tokens.cr ?? 0 } : {}), ...(Number.isFinite(c.usd) ? { usd: c.usd } : {}), ms: c.ms, ...(c.err ? { err: String(c.err).slice(0, 120) } : {}) }))
  const desks = (r.decision?.parts ?? []).map((p) => p.desk)
  const plan = planOf(r.decision, cands, clockOf(root, element, t0), { planner: hasPlanner(dir) })
  const ways = hasPlanner(dir) ? { chat: m.chat, msg: m.msg } : null
  const base = { msg: m.msg, desks, cands: cands.length, unsure: Boolean(r.unsure), calls }
  if (plan.act === 'pass') {
    logLine(root, element, { ...base, act: 'pass', why: plan.why, ms: now() - t0 })
    return PASS(readingOf(r.decision, ways))
  }
  const handed = [], told = [], roads = []
  /** Something was done already and the rest could not be: the face goes on from there and does nothing twice. */
  const giveUp = (why) => {
    logLine(root, element, { ...base, act: 'pass', why, handed, ...(roads.length ? { roads } : {}), ms: now() - t0 })
    const already = [handed.length ? `already handed to their executors: ${handed.join(', ')} — do not hand them again` : '', told.length ? `the person was told already: ${told.map((t) => `«${t.replace(/\s+/g, ' ').slice(0, 160)}»`).join(', ')} — never repeat it` : ''].filter(Boolean).join('; ')
    return PASS(`${already ? `⟦router · ${already}⟧ ` : ''}${readingOf(r.decision, why.startsWith('plan: ') ? null : ways)}`.trim())
  }
  let reply = null
  const sayNow = async (text) => { const sent = await sendImpl(root, element, m.chat, text); if (sent.ok) { reply = { id: sent.id, text: [reply?.text, text].filter(Boolean).join('\n') }; told.push(text) } return sent }
  // 1011-6: a greeting stands above the planner's question, never under it
  let replies = plan.replies
  if (replies.length && plan.plans.length) { const sent = await sayNow(replies.join('\n')); if (!sent.ok) return giveUp(`send: ${sent.why}`); replies = [] }
  /** The planner's own messages are in the chat already; what is left to say goes with the last line. */
  const heard = (p) => { roads.push(p.road); told.push(...p.said); reply = { id: reply?.id ?? null, text: [reply?.text, ...p.said].filter(Boolean).join('\n') }; if (p.reply) replies = [...replies, p.reply] }
  for (const h of plan.hands) {
    think.say(`передаю в дело «${cands.find((c) => c.id === h.matter)?.title ?? h.matter}»`)
    const done = await runLong(root, dir, ['scripts/projects.mjs', 'hand', h.matter, h.text, '--kind', h.kind, '--chat', String(m.chat), '--whole', m.text, '--msg', String(m.msg), ...(h.unit && hasPlanner(dir) ? [`--unit=${h.unit}`] : []), ...attrsArg(h.attrs)], { spawn })
    if (!done.ok) return giveUp(`hand ${h.matter}: ${done.why}`)
    const p = plannedOf(done.out)
    if (p) heard(p)
    // words the planner found nothing in are with the secretary now
    if (!p || p.road === 'talk' || p.road === 'run') handed.push(h.matter)
  }
  for (const x of plan.plans) {
    think.say(`🗓 планирую «${x.title}»`)
    const done = await runLong(root, dir, ['scripts/projects.mjs', 'plan', r.decision.parts.length === 1 ? m.text : x.text, '--title', x.title, '--chat', String(m.chat), '--msg', String(m.msg)], { spawn })
    const p = done.ok ? plannedOf(done.out) : null
    if (!p) return giveUp(`plan: ${done.why ?? 'no word of the planner'}`)
    if (p.road === 'none') return giveUp('plan: nothing to do in these words')
    heard(p)
  }
  if (handed.length) {
    // 993-5-7 (Roma 3357: «ты будешь удалять старые сообщения и отправлять мне новые?»): the hand-over is one line of talk with the HQ's
    // voice — never the matter's card, which the secretary's answer would replace (one card per matter); the secretary answers below it,
    // its own message with a button into the matter
    const titles = handed.map((id) => cands.find((c) => c.id === id)?.title || id)
    const text = [...replies, handLine(titles, m.text)].join('\n')
    const sent = await sendImpl(root, element, m.chat, text)
    if (!sent.ok) {
      logLine(root, element, { ...base, act: 'pass', why: `send: ${sent.why}`, handed, ms: now() - t0 })
      return PASS(`⟦router · already handed to their executors: ${handed.join(', ')} — do not hand them again; only tell the person⟧`)
    }
    reply = { id: sent.id, text: [reply?.text, text].filter(Boolean).join('\n') }
    // Roma 3396: «после ответа секретаря … сообщение о маршрутизации тоже удалить» — the line is remembered; the secretary's hook deletes it
    // once every matter it names has answered (matter-answer.cjs dropHandLines)
    if (sent.id) try { rememberHandLine(root, element, { id: sent.id, chat: String(m.chat), matters: handed, at: now() }) } catch { /* it stays */ }
  } else if (replies.length) {
    const sent = await sayNow(replies.join('\n'))
    if (!sent.ok) return giveUp(`send: ${sent.why}`)
  }
  keep(root, dir, element, String(event?.session_id ?? ''), m, reply, { spawn, episodes, memoryOn })
  if (reply && afterReplyImpl) await afterReplyImpl(root, element, m.chat, reply.id)
  logLine(root, element, { ...base, act: 'code', handed, ...(roads.length ? { roads } : {}), replied: Boolean(reply), ms: now() - t0 })
  return { decision: 'block', reason: `⟦router⟧ handled by code: ${desks.join(' + ')}${handed.length ? ` (handed: ${handed.join(', ')})` : ''}` }
}

module.exports = { handle, mayErase, afterMatter, parse, planOf, attrsOf, aheadOf, attrsArg, readingOf, recentLines, nowText, flagOn, manyLine, handLine, candidatesOf, timeOf, clockOf, runOwn, logLine, plannedOf }

if (require.main === module) {
  const element = process.argv[2]
  let input = ''
  process.stdin.setEncoding('utf8')
  process.stdin.on('data', (d) => { input += d })
  process.stdin.on('end', async () => {
    try {
      const out = await handle(JSON.parse(input || '{}'), element)
      if (out) process.stdout.write(JSON.stringify(out))
    } catch { /* never break the session */ }
    process.exit(0)
  })
}
