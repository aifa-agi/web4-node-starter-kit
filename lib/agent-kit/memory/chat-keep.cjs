'use strict'
// THE ELEMENT'S CHAT FROM ITS SESSION (node step 968-A4; the law of CLAUDE.md §3, Roma 2026-12-14, Telegram 1096: every conversation is
// a chat of the AI SDK's model and the element's `lib/chat/store.mjs` is its only door). At the end of every turn (Stop, async) and of
// the session (SessionEnd) this hook reads the session log from its own mark, as the diary does (record.cjs), and hands the element:
//   - every Telegram message of the person — its text, its photo (`image_path`), its Telegram ids and time;
//   - the agent's replies that STAY in Telegram — the rule of 639/911 (progress.cjs): in one turn and one chat the newest reply, every
//     reply with files, every reply that asks; the «ищу…» lines vanish in 30 s and are never kept.
// A turn opens where the node's `UserPromptSubmit` fires: a typed prompt, a Telegram message, or one queued while the agent worked —
// an `attachment.queued_command` line (measured 2026-12-14 in a live log; the diary missed those until this step).
// Which chat: the person pressed «Перейти в чат» in a matter (came-from, fresh 30 min) → that matter; else the ONE file the agent wrote
// or answered in that turn (`projects add|event|record|next|near|state|quiet|summary|artifact`, and `projects reply` by the chat it names; reads do
// not count) → it; else
// `general`. Never by meaning (968: «the meaning guess never files a message»).
// 🔒 THE WALL (skill server-wall): on a server this hook runs as the NODE'S user (the relay), so the element's code is never run here as
// it: `asElement` makes the call the helper's `run` as fe-<id>, with no environment of the node — the element's own `scripts/chat.mjs
// save` reads its own `.env.local` and writes through its own store. At home the same command runs with the same minimal environment.
// An element without `scripts/chat.mjs` is skipped; the diary keeps writing alongside (968: «alongside, then the switch»).
//   as a hook:  node chat-keep.cjs <element id>  < hook JSON (Stop, SessionEnd)
// 🛑 A hook never fails the session: any error is silent, exit code 0.
const fs = require('fs')
const path = require('path')
const { spawnSync } = require('child_process')
const progress = require('../progress.cjs')
const { ownCommand } = require('../npm-command.cjs')
const record = require('./record.cjs')
const wall = require('../../hosting/element-wall.cjs')
const { itemDirAt } = require('../../web4-items/paths.cjs')

const ROOT = path.join(__dirname, '..', '..', '..')
const ELEMENT = /^[a-z0-9][a-z0-9-]{0,62}$/
const COMMAND = /^<(command-name|command-message|local-command-stdout|local-command-caveat)>/
const FILE_ID = /^[a-z0-9]{12,40}$/
const WRITES = new RegExp(ownCommand('projects', String.raw`(?:event|record|next|near|state|quiet|summary|artifact)\s+([a-z0-9]{12,40})\b`), 'g')
const ADDED = /===PROJECTS_ADDED=== ([a-z0-9]{12,40})\b/g
// the element's own answer with buttons (`projects reply --open`) keeps itself in its store and names the chat it chose
const REPLIED = /===PROJECTS_REPLY===[^\n]*· chat ([a-z0-9]{12,40})\b/g
const MEDIA = /\.(jpe?g|png|webp|gif|mp4|mov|webm|ogg|oga|mp3|m4a|wav|pdf)$/i
// ✗ 968-A6 live (2026-12-14 23:30, «Рома 2»): on a node every agent's plugin keeps its state in `data/services/<id>/channel/telegram/`
// (TELEGRAM_STATE_DIR — modes.cjs, progress.cjs), not the plugin's default `~/.claude/channels/telegram/`; the old shape matched only the
// default and dropped every real photo SILENTLY (the words «(photo)» kept, no file). The shape here is the first sieve; `keep` then takes
// a person's file only from THIS element's own inbox (`ownInbox`), so a path into another element's inbox is still dropped.
const INBOX = /[\\/](?:channels|channel)[\\/]telegram[\\/]inbox[\\/][^\\/]+$/
const ownInbox = (root, element) => path.join(root, 'data', 'services', element, 'channel', 'telegram', 'inbox') + path.sep
const FRESH_MS = 30 * 60 * 1000
const WAIT_MS = 8000
const LOCK_STALE_MS = 120_000
const DONE_KEEP = 300

const readJson = (f, fb) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')) } catch { return fb } }
const msOf = (iso) => { const t = Date.parse(iso); return Number.isFinite(t) ? t : null }
const textOf = (c) => (typeof c === 'string' ? c : Array.isArray(c) ? c.map((x) => (x && x.type === 'text' ? x.text : '')).join('\n') : '')
const safeFile = (f, shape) => typeof f === 'string' && path.isAbsolute(f) && !f.split(/[\\/]/).includes('..') && MEDIA.test(f) && (!shape || shape.test(f))

/** A Telegram message of the person in a prompt (`<channel source="…telegram…" chat_id message_id user_id ts image_path>`), or null. */
function personOf(content, fallbackAt) {
  const ch = String(content || '').trim().match(record.CHANNEL)
  if (!ch || !/telegram/.test(ch[1])) return null
  const a = (n) => record.attr(ch[2], n)
  const chat = Number(a('chat_id'))
  const msg = Number(a('message_id'))
  if (!Number.isSafeInteger(chat) || !Number.isSafeInteger(msg)) return null
  const who = String(a('user_id') || chat).replace(/[^A-Za-z0-9_.-]/g, '_').slice(0, 64)
  const image = a('image_path')
  return { role: 'user', author: `person:${who}`, chat, msg, at: msOf(a('ts')) ?? fallbackAt, text: ch[3].trim(), files: safeFile(image, INBOX) ? [image] : [] }
}

/** The turns of a stretch of the log: `[{ at, off, persons, replies, wrote }]`; `entries` are `{ o, off }` (`off` — the line's byte). */
function turnsOf(entries) {
  const turns = []
  let cur = null
  const open = (at, off) => { cur = { at, off, persons: [], replies: [], wrote: new Set(), uses: new Map() }; turns.push(cur) }
  for (const { o, off } of entries) {
    const at = msOf(o.timestamp) ?? Date.now()
    if (o.type === 'user' && typeof o.message?.content === 'string') {
      const p = personOf(o.message.content, at)
      if (p) { open(at, off); cur.persons.push(p) } else if (!o.isMeta && !COMMAND.test(o.message.content.trim())) open(at, off)
      continue
    }
    if (o.type === 'attachment' && o.attachment?.type === 'queued_command') {
      open(at, off)
      const p = personOf(o.attachment.prompt, at)
      if (p) cur.persons.push(p)
      continue
    }
    if (!cur) open(at, off)
    const content = Array.isArray(o.message?.content) ? o.message.content : []
    if (o.type === 'assistant') {
      for (const c of content) {
        if (c?.type !== 'tool_use') continue
        if (/__reply$/.test(c.name || '') && c.input) {
          const all = Array.isArray(c.input.files) ? c.input.files.filter((f) => typeof f === 'string') : []
          const r = { role: 'assistant', author: 'agent', chat: Number(c.input.chat_id), text: String(c.input.text ?? '').trim(), all, files: all.filter((f) => safeFile(f)), ids: [], done: false }
          cur.replies.push(r)
          cur.uses.set(c.id, r)
        } else if (c.name === 'Bash' && typeof c.input?.command === 'string') {
          for (const m of c.input.command.matchAll(WRITES)) cur.wrote.add(m[1])
        }
      }
    } else if (o.type === 'user') {
      for (const c of content) {
        if (c?.type !== 'tool_result') continue
        const text = textOf(c.content)
        const r = cur.uses.get(c.tool_use_id)
        if (r) { r.done = true; r.ids = c.is_error ? [] : progress.sentIds(text); r.at = at; r.msg = r.ids[0] }
        for (const m of text.matchAll(ADDED)) cur.wrote.add(m[1])
        for (const m of text.matchAll(REPLIED)) cur.wrote.add(m[1])
      }
    }
  }
  return turns
}

/** 639/911, as progress.cjs keepLastOfTurn deletes: in a turn and a chat the newest reply stays, and every reply with files or a question. */
function survivors(turn) {
  const sent = turn.replies.filter((r) => r.ids.length && Number.isSafeInteger(r.chat))
  const top = new Map()
  for (const r of sent) top.set(r.chat, Math.max(top.get(r.chat) ?? 0, ...r.ids))
  return sent.filter((r) => r.all.length > 0 || progress.asksPerson(r.text) || Math.max(...r.ids) === top.get(r.chat))
}

/** ✗ 968-A6 live (2026-12-14 23:30, «Рома 2»): Roma's album of four photos was four messages — the first opened a turn, the other three
 *  queued and each opened its own, and the agent answered ONCE, in the last; three photos fell into `general`, one into the matter. A turn
 *  with the person's words but no sent answer and no file written hands its words to the next turn that answers, so the words and their
 *  answer land in one chat. Silent turns at the end of the stretch wait for their answer (`hold` — the byte to read from next time); at
 *  SessionEnd nothing waits. */
function joinUnanswered(turns, final) {
  const out = []
  let carry = []
  let hold = null
  for (const t of turns) {
    const silent = t.persons.length > 0 && !t.replies.some((r) => r.ids.length) && t.wrote.size === 0
    if (silent) { if (!carry.length) hold = t.off; carry.push(...t.persons); continue }
    if (carry.length) { t.persons = [...carry, ...t.persons]; carry = []; hold = null }
    out.push(t)
  }
  if (carry.length && final) { out.push({ at: carry[0].at, off: hold, persons: carry, replies: [], wrote: new Set(), uses: new Map() }); hold = null }
  return { turns: out, hold: carry.length && !final ? hold : null }
}

/** The chat of a turn: a fresh came-from of a matter, else the one file the agent wrote, else `general`. */
function chatOf(root, element, turn) {
  const rec = readJson(path.join(root, 'data', 'services', element, 'tg-context.json'), null)
  const when = rec && msOf(rec.at)
  const at = turn.persons[0]?.at ?? turn.at
  if (when && typeof rec.thread === 'string' && FILE_ID.test(rec.thread) && at - when <= FRESH_MS && when - at <= 60_000) return rec.thread
  return turn.wrote.size === 1 ? [...turn.wrote][0] : 'general'
}

// 968-B4-a (Roma 1209: «Вложения должны содержать реальное превью а не текст фото»): the plugin's words for a message with no caption —
// «(photo)», «(video)», «(voice message)», «(document: …)», «(audio: …)», «(video note)», «(sticker…)» (telegram 0.0.7, server.ts
// 799–885) — are not the person's: beside a file that is kept they are dropped; with no file kept they stay, the only trace it came.
const PLACEHOLDER = /^\((?:photo|video|video note|voice message|document: [^)\n]*|audio: [^)\n]*|sticker[^)\n]*)\)$/
const wordsOf = (text, files) => (files.length && PLACEHOLDER.test(String(text || '').trim()) ? '' : text)

// 989-3 (Roma 2962: «стандартизировать, кто является отправителем сообщения»; 2963: «Личный Штаб и Секретарь в зависимости от задачи»):
// who spoke — the voice of a reply in 989-1's dictionary: the line it opens with when that session may use it, else the session's default
// (the mode the reply hook last saw); the voice line leaves the stored words — the Mini App draws it as the label. An element before
// 989-3 ignores the flag (its chat.mjs keeps only the flags it knows).
function senderOf(root, element, text) {
  const v = require('../voices.cjs')
  const have = v.openingVoice(text)
  const last = v.lastVoice(root, element)
  const allowed = v.voicesOf({ mode: last?.mode ?? 'build', hq: Boolean(last?.hq) })
  const kind = have && allowed.includes(have.kind) ? have.kind : allowed[0]
  const after = have ? String(text).split('\n').slice(1).join('\n').replace(/^\n+/, '') : text
  const rest = have?.rest ? [have.rest, after].filter(Boolean).join('\n') : after // 993-2: an inline voice keeps its words
  return { kind, text: rest }
}

const argsOf = (chat, m, files = m.files) => ['--chat', chat, '--via', 'telegram', '--author', m.author, '--role', m.role, '--tg', `${m.chat}:${m.msg}`,
  '--at', String(m.at), ...(m.sender ? ['--sender', m.sender] : []), ...(wordsOf(m.text, files) ? ['--text', m.text] : []), ...files.flatMap((f) => ['--file', f])]

const minEnv = () => ({ PATH: process.env.PATH || '/usr/local/bin:/usr/bin:/bin', HOME: process.env.HOME || '/', LANG: process.env.LANG || 'C.UTF-8', NODE_ENV: 'production' })

/** One message into the element's chat by ITS `scripts/chat.mjs save`, as the element (the wall) — `{ ok, id?, stored?, why? }`. */
function runSave(root, dir, args, o = {}) {
  const base = ['scripts/chat.mjs', 'save', ...args]
  const w = wall.asElement(root, dir, 'node', base, {}, o.wall || {})
  const r = (o.spawn || spawnSync)(w.wrapped ? w.cmd : process.execPath, w.wrapped ? w.args : base, { cwd: dir, env: minEnv(), encoding: 'utf8', timeout: 20_000, windowsHide: true, maxBuffer: 1024 * 1024 })
  if (!r || r.status !== 0) return { ok: false, why: String(r?.stderr || r?.error?.message || `exit ${r?.status}`).trim().slice(0, 200) }
  try { return { ok: true, ...JSON.parse(String(r.stdout).trim().split('\n').pop()) } } catch { return { ok: false, why: 'no answer' } }
}

function folderOf(root, element) {
  const e = (readJson(path.join(root, 'WEB4-ITEMS-REGISTRY', 'web4-items.json'), {}).services || []).find((s) => s && s.id === element)
  return e ? itemDirAt(root, e.id, e.kind) : null
}

function lock(file) {
  const until = Date.now() + WAIT_MS
  for (;;) {
    try { fs.closeSync(fs.openSync(file, 'wx')); return true } catch (e) {
      if (e.code !== 'EEXIST') return false
      try { if (Date.now() - fs.statSync(file).mtimeMs > LOCK_STALE_MS) { fs.unlinkSync(file); continue } } catch { continue }
      if (Date.now() > until) return false
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 200)
    }
  }
}

function logFail(root, line) {
  const f = path.join(root, 'data', 'node', 'memory', 'chat-keep.log')
  try { if (fs.statSync(f).size > 256 * 1024) fs.renameSync(f, `${f}.old`) } catch { /* no log yet */ }
  try { fs.appendFileSync(f, `${JSON.stringify({ t: new Date().toISOString(), ...line })}\n`) } catch { /* the hook never fails */ }
}

/**
 * Reads the new part of one session log and hands its talk to the element. `event` SessionEnd takes the last turn as it stands; a Stop
 * leaves the last turn for the next run when it opened after this run began or a reply in it is still in flight.
 * @returns {{ skipped?: string, saved: number, failed: number, calls: Array<{ chat: string, args: string[] }> }}
 */
function keep({ root = ROOT, element, transcript, sessionId, event = 'Stop', startedAt = Date.now(), survive = survivors, memory = record.memoryOn, ...o } = {}) {
  const out = { saved: 0, failed: 0, calls: [] }
  if (!ELEMENT.test(String(element)) || element === 'build') return { ...out, skipped: 'element' }
  const dir = folderOf(root, element)
  if (!dir || !fs.existsSync(path.join(dir, 'scripts', 'chat.mjs'))) return { ...out, skipped: 'no-chat' }
  if (!transcript || !fs.existsSync(transcript)) return { ...out, skipped: 'no-log' }
  const key = /^[A-Za-z0-9_-]{8,80}$/.test(String(sessionId)) ? sessionId : path.basename(transcript, '.jsonl').replace(/[^A-Za-z0-9_-]/g, '_').slice(0, 80)
  const marks = path.join(root, 'data', 'node', 'memory', 'chat-keep')
  fs.mkdirSync(marks, { recursive: true })
  const lockFile = path.join(marks, `${key}.lock`)
  if (!lock(lockFile)) return { ...out, skipped: 'busy' }
  try {
    const markFile = path.join(marks, `${key}.json`)
    const mark = readJson(markFile, { o: 0, done: [] })
    if (mark.skip) return { ...out, skipped: 'sdk-cli' }
    const size = fs.statSync(transcript).size
    const from = Math.min(mark.o || 0, size)
    const buf = Buffer.alloc(size - from)
    const fd = fs.openSync(transcript, 'r')
    try { fs.readSync(fd, buf, 0, buf.length, from) } finally { fs.closeSync(fd) }
    const last = buf.lastIndexOf(0x0a)
    if (last < 0) return { ...out, skipped: 'nothing-new' }
    const entries = []
    for (let pos = 0; pos <= last;) {
      const nl = buf.indexOf(0x0a, pos)
      try { entries.push({ o: JSON.parse(buf.subarray(pos, nl).toString('utf8')), off: from + pos }) } catch { /* a broken line is not talk */ }
      pos = nl + 1
    }
    if (entries.some((e) => e.o.entrypoint === 'sdk-cli')) { fs.writeFileSync(markFile, JSON.stringify({ ...mark, skip: true })); return { ...out, skipped: 'sdk-cli' } }
    let upto = from + last + 1
    let turns = turnsOf(entries)
    const tail = turns[turns.length - 1]
    if (event !== 'SessionEnd' && tail && (tail.at > startedAt || tail.replies.some((r) => !r.done))) { upto = tail.off; turns = turns.slice(0, -1) }
    const joined = joinUnanswered(turns, event === 'SessionEnd')
    turns = joined.turns
    if (joined.hold !== null) upto = Math.min(upto, joined.hold)
    const done = new Set(mark.done || [])
    // 595-9: «не запоминай» — the words are read past and never written; the mark moves, so «запоминай» brings nothing back
    if (memory()) {
      for (const turn of turns) {
        const chat = chatOf(root, element, turn)
        for (const m of [...turn.persons, ...survive(turn)].sort((a, b) => a.at - b.at)) {
          const k = `${m.chat}:${m.msg}`
          if (done.has(k)) continue
          if (m.role === 'user' && m.files.length) m.files = m.files.filter((f) => f.startsWith(ownInbox(root, element)))
          if (m.role === 'assistant' && !m.sender) { const s = senderOf(root, element, m.text); m.sender = s.kind; m.text = s.text }
          const args = argsOf(chat, m)
          out.calls.push({ chat, args })
          let r = runSave(root, dir, args, o)
          // a file the element cannot read must not cost the words: once more without it
          if (!r.ok && m.files.length) r = runSave(root, dir, argsOf(chat, m, []), o)
          if (r.ok) { out.saved += 1; done.add(k) } else { out.failed += 1; logFail(root, { element, tg: k, why: r.why }) }
        }
      }
    }
    fs.writeFileSync(markFile, JSON.stringify({ o: upto, done: [...done].slice(-DONE_KEEP) }))
    return out
  } finally {
    try { fs.unlinkSync(lockFile) } catch { /* gone */ }
  }
}

module.exports = { keep, turnsOf, survivors, chatOf, personOf, argsOf, runSave, joinUnanswered, senderOf }

if (require.main === module) {
  const startedAt = Date.now()
  let raw = ''
  process.stdin.setEncoding('utf8')
  process.stdin.on('data', (c) => { raw += c })
  process.stdin.on('end', () => {
    try {
      const input = JSON.parse(raw || '{}')
      keep({ element: String(process.argv[2] || ''), transcript: input.transcript_path, sessionId: input.session_id, event: input.hook_event_name, startedAt })
    } catch { /* a hook never fails the session */ }
    process.exit(0)
  })
}
