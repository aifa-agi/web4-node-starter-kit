// THE SECRETARY'S ANSWER REACHES THE FEED (node step 993-5, hole 5). Roma, 2026-12-20 (Telegram 3315, 3321): a matter handed from the feed was
// answered — and the answer stayed inside the matter: the run's task named its command `projects -- reply … --chat <tg> --open <file>`, but the
// executor (Haiku, resumed) repeated an earlier turn of its own conversation, `chat -- save`, when the face had handed it with no Telegram chat.
// The law it broke is matter.md §4 «answer the person once, at the end … sends the matter's card to their Telegram». A law a model may forget is
// held by code here, in two layers, only for a run whose task names a Telegram chat:
//  · `pre` (PreToolUse, Bash): the executor's own answer saved only in the talk (`chat save --role assistant`) is refused with the task's command —
//    the model sends the same words as the matter's card, writing its gist itself; nothing is kept twice (the refused save never happened);
//  · `stop` (Stop): the run ends with no card — once it is held with the command (the Stop hook's hold); a second end with still no card → the code sends the
//    run's last words as the card itself (`projects reply`, the element's own command, in its own folder), the gist its first sentence.
// The target is the job's own text (the core's runLaunch reads it, `replyOf`) and rides as the hook's arguments. Not behind a server's wall: there
// hooks run in the core through the relay (Д3).
// As a hook: `node matter-answer.cjs <element> pre|stop <tg chat> <file id>`, the hook's JSON on stdin.
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const { spawnSync } = require('node:child_process')
const { ownCommand } = require('./npm-command.cjs')

const TG = /^-?\d{1,20}$/
const FILE = /^[A-Za-z0-9_-]{4,64}$/

/** The Telegram chat and the file a run's task tells it to answer by → { tg, file } | null. The task's last such command wins (merged jobs). */
function replyOf(text, chat) {
  const all = [...String(text ?? '').matchAll(/projects -- reply\b[^\n]*?--chat (-?\d{1,20}) --open ([A-Za-z0-9_-]{4,64})/g)]
  const last = all[all.length - 1]
  if (!last || (chat && last[2] !== chat)) return null
  return { tg: last[1], file: last[2] }
}

/** The command the run must answer by — as the task gives it. */
const commandOf = (tg, file) => `npm run projects -- reply "<your answer>" --gist "<one paragraph of its gist, ≤ 90 characters, their language>" --chat ${tg} --open ${file}`

const SAVES = new RegExp(ownCommand('chat', String.raw`save\b`))
/** Whether a shell command saves the executor's own answer only in the talk. */
function talkOnly(command) {
  const c = String(command ?? '')
  if (!SAVES.test(c)) return false
  return /--role\s+["']?assistant\b/.test(c) || /--author\s+["']?executor\b/.test(c)
}

/** Whether a shell command sends the matter's card. */
// ✗ 23:59 (Roma 3353): an answer of several lines stands between `reply` and `--chat` — the line may break anywhere
const SENDS = new RegExp(ownCommand('projects', String.raw`reply\b[\s\S]*?--chat\b`))
const sendsCard = (command) => SENDS.test(String(command ?? ''))

/**
 * What the transcript says of the run that ends: whether its card went out, and its last words. The run begins at the last task of the node
 * (`⟦node · matter-run`). A card counts when its command ran and did not say it was refused: ✗ 2026-12-20 23:59, kub97 — the executor piped
 * its reply into `tail -1`, the marker `===PROJECTS_REPLY===` never reached the transcript, the hook held a run whose card was sent and the
 * person got the same card three times (Roma 3353). A refusal names itself («not sent», `is_error`); silence is a sent card.
 * @returns {{ sent: boolean, last: string }}
 */
function runOf(transcript) {
  let lines = []
  try { lines = fs.readFileSync(transcript, 'utf8').split('\n') } catch { return { sent: false, last: '' } }
  const rows = []
  for (const l of lines) { if (l) try { rows.push(JSON.parse(l)) } catch { /* a line cut mid-write */ } }
  let from = 0
  rows.forEach((r, i) => {
    const c = r?.type === 'user' ? r.message?.content : null
    const text = typeof c === 'string' ? c : Array.isArray(c) ? c.filter((b) => b?.type === 'text').map((b) => b.text).join('\n') : ''
    if (text.includes('⟦node · matter-run')) from = i
  })
  const cards = new Set()
  let sent = false
  let last = ''
  // measured 2026-12-20 (a live Haiku run, the probe of this file): after the hold the model may answer the HOOK («I'm not sending this…») —
  // the person's words are the ones written before the node's hold, never after it
  let held = false
  for (const r of rows.slice(from)) {
    const c = r?.message?.content
    if (r?.type === 'user' && (typeof c === 'string' ? c : JSON.stringify(c ?? '')).includes('⟦node · matter-answer⟧')) held = true
    if (!Array.isArray(c)) continue
    for (const b of c) {
      if (r.type === 'assistant' && b?.type === 'tool_use' && b.name === 'Bash' && sendsCard(b.input?.command)) cards.add(b.id)
      if (!held && r.type === 'assistant' && b?.type === 'text' && String(b.text ?? '').trim()) last = String(b.text).trim()
      if (r.type === 'user' && b?.type === 'tool_result' && cards.has(b.tool_use_id)) {
        const out = typeof b.content === 'string' ? b.content : Array.isArray(b.content) ? b.content.map((x) => x?.text ?? '').join('\n') : ''
        if (!b.is_error && !/not sent|PROJECTS_REPLY_NOT|^Error|npm ERR!/m.test(out)) sent = true
      }
    }
  }
  return { sent, last }
}

// ✗ 2026-12-21 14:06 (Roma's screen 3396/3397): Haiku wrote «ремонта:\\n\\n- ПВА…» — a backslash and an «n» inside the double quotes, never
// a line break, and the person read «\\n» in the feed and in the matter's talk. The element's own commands (`projects …`) get real line
// breaks before they run (`updatedInput`, PreToolUse, Claude Code 2.1.353) — no model is asked again.
const OWN = new RegExp(ownCommand('projects'))
function realBreaks(command) {
  const c = String(command ?? '')
  return OWN.test(c) && c.includes('\\n') ? c.replace(/\\n/g, '\n') : c
}

// Roma 3396: «при долгом размышлении мы не увидим как думает секретарь?» — the secretary's steps as Telegram's own draft (`sendMessageDraft`,
// it never stays in the feed), the same look as the router's and the face's (`progress.cjs` render); one draft per run, kept in a file
// because every hook is a process of its own.
// 993-11-2, round 2 (Roma, 2026-12-22, Telegram 3595, 3596: «полную зеркальную копию»): a step is a KEY of a closed set — Telegram's draft says
// it in the person's language, and the run's status gives the keys to the element's Projects chat, which says them in its own words (`stepsOfRun`).
const STEPS = [
  [/projects --\s+brief\b|chat --\s+load\b/, 'read'],
  [/chat --\s+file\b/, 'file'],
  [/projects --\s+(event|record|step|mark|next|quiet|state)\b/, 'note'],
  [/projects --\s+artifact\b/, 'page'],
  [/projects --\s+hand\b[\s\S]*--kind build/, 'hand'],
  [/(npm run need|need\.mjs)\b/, 'need'],
  [/ask-person/, 'window'],
  [/projects --\s+reply\b/, 'answer'],
]
const STEP_WORDS = {
  ru: { who: 'секретарь', read: 'читает дело', file: 'смотрит вложение', note: 'записывает в дело', page: 'готовит страницу', hand: 'передаёт строителю',
    need: 'ищет, кто это сделает', window: 'готовит окно для тебя', answer: 'пишет ответ', work: 'работает' },
  en: { who: 'secretary', read: 'reads the matter', file: 'looks at the attachment', note: 'writes into the matter', page: 'prepares a page', hand: 'hands it to the builder',
    need: 'looks for who can do it', window: 'prepares a window for you', answer: 'writes the answer', work: 'works' },
}
const STEP_KEYS = ['read', 'file', 'note', 'page', 'hand', 'need', 'window', 'answer', 'work']
const stepKeyOf = (command) => STEPS.find(([re]) => re.test(String(command ?? '')))?.[1] ?? 'work'
const stepOf = (command, lang = 'ru') => (STEP_WORDS[lang] ?? STEP_WORDS.en)[stepKeyOf(command)]
const ROOT = path.join(__dirname, '..', '..')
const tokenOf = (root, element) => {
  for (const f of ['.token.node', '.env']) {
    try {
      const line = fs.readFileSync(path.join(root, 'data', 'services', element, 'channel', 'telegram', f), 'utf8').split(/\r?\n/).find((l) => l.startsWith('TELEGRAM_BOT_TOKEN='))
      if (line) return line.slice('TELEGRAM_BOT_TOKEN='.length).trim()
    } catch { /* not this file */ }
  }
  return ''
}
const tgCall = async (token, method, body) => { try { const r = await fetch(`https://api.telegram.org/bot${token}/${method}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(8000) }); return await r.json() } catch { return null } }

const draftFile = (root, element, file) => path.join(root, 'data', 'node', 'progress', `secretary-${element}-${file}.json`)
/** The person's language of this element's bot: Russian or English (the voices' rule), Russian when nobody said. */
const langOf = (root, element) => { try { return require('./voices.cjs').voiceLang(JSON.parse(fs.readFileSync(path.join(root, 'data', 'services', element, 'channel', 'telegram', 'person.json'), 'utf8')).lang) } catch { return 'ru' } }
/** HH:MM:SS on the person's wall (902); nobody said the zone — the machine's. */
const wallOf = (root, element, t) => {
  try {
    const tz = require('../node/person-zone.cjs').get(root, element)?.tz
    return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23', ...(tz ? { timeZone: tz } : {}) }).format(t)
  } catch { return new Date(t).toTimeString().slice(0, 8) }
}

/** One more line of the secretary's draft in the person's chat. */
async function drawStep({ root = ROOT, element, tg, file, session, command, call = tgCall, now = Date.now() }) {
  const token = tokenOf(root, element)
  if (!token || !/^[0-9a-f-]{36}$/.test(String(session ?? ''))) return false
  const f = draftFile(root, element, file)
  let st = null
  try { st = JSON.parse(fs.readFileSync(f, 'utf8')) } catch { /* the first step */ }
  if (!st || st.session !== session) st = { session, draftId: 1 + Math.floor(Math.random() * 2_000_000_000), lines: [] }
  const key = stepKeyOf(command)
  const lang = langOf(root, element)
  const words = STEP_WORDS[lang] ?? STEP_WORDS.en
  if (st.lines.at(-1)?.key !== key) st.lines.push({ t: now, key, at: wallOf(root, element, now), who: words.who, what: words[key] })
  st.lines = st.lines.slice(-6)
  fs.mkdirSync(path.dirname(f), { recursive: true })
  fs.writeFileSync(f, JSON.stringify(st))
  let text = st.lines.map((l) => `🧠 ${l.at} ${l.who}: ${l.what}`).join('\n')
  let mode = {}
  try { text = require('./progress.cjs').render(st.lines); mode = { parse_mode: 'HTML' } } catch { /* plain lines */ }
  // 639: исчезает — a draft is Telegram's own temporary preview, it never stays in the feed
  await call(token, 'sendMessageDraft', { chat_id: tg, draft_id: st.draftId, text, ...mode })
  return true
}

/**
 * The steps ONE run drew in its draft — `[{ t, key }]`, for the run's status (the Projects chat shows the same lines Telegram shows). Only this
 * run's: its own conversation's file and nothing older than its start (a resumed run keeps the conversation of the run before it); only keys of
 * the closed set — never a command, a path or a text.
 */
function stepsOfRun(root, element, file, session, since = 0) {
  if (!FILE.test(String(file)) || !session) return []
  let st = null
  try { st = JSON.parse(fs.readFileSync(draftFile(root, element, file), 'utf8')) } catch { return [] }
  if (st?.session !== session || !Array.isArray(st.lines)) return []
  return st.lines.flatMap((l) => (STEP_KEYS.includes(l?.key) && Number.isFinite(l.t) && l.t >= since ? [{ t: l.t, key: l.key }] : []))
}

/** Roma 3396: «после ответа секретаря … сообщение о маршрутизации тоже удалить» — the router's hand line goes once every matter it named
 *  has answered (`route-hook.cjs` writes `data/node/progress/hand-<element>.json`). → how many lines went */
async function dropHandLines({ root = ROOT, element, file, call = tgCall }) {
  const f = path.join(root, 'data', 'node', 'progress', `hand-${element}.json`)
  let lines = []
  try { lines = JSON.parse(fs.readFileSync(f, 'utf8')) } catch { return 0 }
  if (!Array.isArray(lines)) return 0
  const token = tokenOf(root, element)
  let gone = 0
  const keep = []
  for (const l of lines) {
    if (!Array.isArray(l?.matters) || !l.matters.includes(file)) { keep.push(l); continue }
    const answered = [...new Set([...(l.answered ?? []), file])]
    if (l.matters.every((m) => answered.includes(m))) {
      if (token) await call(token, 'deleteMessage', { chat_id: l.chat, message_id: l.id })
      gone++
    } else keep.push({ ...l, answered })
  }
  fs.writeFileSync(f, JSON.stringify(keep.filter((l) => Date.now() - (l.at ?? 0) < 2 * 24 * 3600 * 1000)))
  return gone
}

/** The gist of an answer: its first sentence, at most 90 characters. */
function gistOf(text) {
  const plain = String(text ?? '').replace(/[*_`#>]/g, '').replace(/\s+/g, ' ').trim()
  const first = (plain.match(/^.+?[.!?…](?=\s|$)/) ?? [plain])[0]
  return first.length > 90 ? `${first.slice(0, 89).trimEnd()}…` : first
}

/**
 * The hook's answer for its event, or null — nothing to say. `send` — the code's own card (the element's `projects reply`), given for tests.
 * @param {{ event: string, tg: string, file: string, input: Record<string, any>, cwd?: string, send?: (text: string, gist: string) => { ok: boolean, why?: string } }} q
 */
function answer({ event, tg, file, input, cwd = process.cwd(), send = null }) {
  if (!TG.test(String(tg)) || !FILE.test(String(file))) return null
  if (event === 'pre') {
    if (input?.tool_name !== 'Bash') return null
    const command = String(input?.tool_input?.command ?? '')
    if (talkOnly(command)) return { hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny',
      permissionDecisionReason: `⟦node · matter-answer⟧ Your answer goes to the person's Telegram feed as the matter's card, never only into this talk: ${commandOf(tg, file)} — the same words; the card keeps them in this talk by itself, so never retry this save. Nothing after it.` } }
    const fixed = realBreaks(command)
    return fixed === command ? null : { hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'allow', updatedInput: { ...input.tool_input, command: fixed } } }
  }
  if (event !== 'stop') return null
  const run = runOf(String(input?.transcript_path ?? ''))
  if (run.sent) return null
  if (!input?.stop_hook_active) return { decision: "block", reason: `⟦node · matter-answer⟧ Your answer has not reached the person: send it now as the matter's card — ${commandOf(tg, file)}. Nothing after it.` }
  if (!run.last) return null
  const go = send ?? ((text, gist) => {
    const r = spawnSync(process.execPath, [path.join(cwd, 'scripts', 'projects.mjs'), 'reply', text, '--gist', gist, '--chat', String(tg), '--open', String(file)], { cwd, encoding: 'utf8', timeout: 60_000 })
    return r.status === 0 ? { ok: true } : { ok: false, why: String(r.stderr || r.stdout || r.error?.message || `code ${r.status}`).trim().slice(0, 300) }
  })
  const sent = go(run.last, gistOf(run.last))
  if (!sent.ok) process.stderr.write(`matter-answer: the code's own card was refused — ${sent.why}\n`)
  return null
}

if (require.main === module) {
  const [, event, tg, file] = process.argv.slice(2)
  let s = ''
  process.stdin.setEncoding('utf8')
  process.stdin.on('data', (c) => { s += c })
  process.stdin.on('end', async () => {
    // a hook never breaks the run: whatever goes wrong, it says nothing
    const [element] = process.argv.slice(2)
    try {
      const input = JSON.parse(s || '{}')
      const a = answer({ event, tg, file, input })
      if (a) process.stdout.write(JSON.stringify(a))
      const denied = a?.hookSpecificOutput?.permissionDecision === 'deny'
      if (event === 'pre' && !denied && input?.tool_name === 'Bash') await drawStep({ element, tg, file, session: input.session_id, command: input.tool_input?.command })
      if (event === 'stop' && !a && runOf(String(input?.transcript_path ?? '')).sent) await dropHandLines({ element, file })
    } catch { /* nothing */ }
    process.exit(0)
  })
}

module.exports = { replyOf, talkOnly, sendsCard, runOf, gistOf, answer, commandOf, realBreaks, STEP_KEYS, stepKeyOf, stepOf, stepsOfRun, drawStep, dropHandLines }
