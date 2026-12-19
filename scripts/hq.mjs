#!/usr/bin/env node
// npm run hq — the node's «Личный Штаб» and the matters the main agent hands it (core steps 974-1, 974-4; lib/node/hq.cjs). No model.
//   npm run hq                                   which element is the HQ — its name, bot and link (the record, else the candidates)
//   npm run hq -- set <element id>               the person's word: that element is the HQ
//   npm run hq -- find "<words>"                 the HQ's matters that fit the words (at most 3)
//   npm run hq -- propose "<title>" --text "<the trouble in one sentence>" --choice "<what the HQ does · what it needs>"
//        --project <group>/<item> --recommend work|later|talk --say "<the short answer>" --chat <chat_id>
//                                                a PROPOSAL in the HQ, then ONE message of the main bot with «🏠 Перейти в Личный Штаб»
//   npm run hq -- open <file id> --say "<the short answer>" --chat <chat_id>
//                                                the same message for a matter that exists
// The message stays (639: the turn's summary, it carries the button) — send nothing after it in that chat.
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
import path from 'node:path'

const require = createRequire(import.meta.url)
const hq = require('../lib/node/hq.cjs')
const root = process.cwd()
const args = process.argv.slice(2)
const opt = (name) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] ?? '' : null }
const say = (marker, text) => console.log(`===${marker}=== ${text}`)

function mainLang() {
  try { return String(JSON.parse(readFileSync(path.join(root, 'data', 'services', 'build', 'channel', 'telegram', 'person.json'), 'utf8')).lang ?? 'ru').startsWith('ru') ? 'ru' : 'en' } catch { return 'ru' }
}

/** The reason the HQ cannot take the matter now, with what the main agent does about it. */
function why(r) {
  if (r.reason === 'none') return ['HQ_NONE', 'no custom element here answers the HQ door yet: the Personal HQ is an element of the custom template (v0.3.311 or later) with its Projects — offer its update or a new element; answer the person without the button']
  if (r.reason === 'several') return ['HQ_SEVERAL', `several elements can be the HQ: ${r.candidates.map((c) => `«${c.name}» (${c.id})`).join(', ')} — ONE card asking which (npm run ask-person -- "…" --answer), then npm run hq -- set <id>`]
  if (r.reason === 'no-bot') return ['HQ_NO_BOT', `«${r.name}» (${r.id}) is the HQ but its Telegram bot is missing or dead — its bot first (one card), never a button to nowhere`]
  return ['HQ_SILENT', `Telegram did not answer about the bot of «${r.name}» (${r.id}) — silence is never death: answer without the button and try again later`]
}

async function send(chat, message) {
  const b = require('../lib/node/person-asks-telegram.cjs').bot(root, 'build')
  if (!b) return { ok: false, detail: 'the main bot is not connected' }
  if (!b.chats.includes(String(chat))) return { ok: false, detail: `chat ${chat} is not one of the main bot's chats` }
  try {
    const res = await fetch(`https://api.telegram.org/bot${b.token}/sendMessage`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: String(chat), ...message }), signal: AbortSignal.timeout(10_000) }) // 639: остаётся — the turn's summary with the button into the HQ (974-4)
    const j = await res.json().catch(() => null)
    return j?.ok ? { ok: true, id: j.result?.message_id } : { ok: false, detail: j?.description ?? `HTTP ${res.status}` }
  } catch (e) { return { ok: false, detail: String(e?.message ?? e) } }
}

async function main() {
  const [cmd, a1] = args
  if (cmd === 'set') {
    const e = hq.elementsOf(root).find((x) => x.id === a1)
    if (!e) { say('HQ_FAILED', `no running custom element «${a1 ?? ''}» here`); process.exit(1) }
    hq.write(root, e.id, 'person')
    say('HQ_SET', `«${e.name}» (${e.id}) is the Personal HQ of this node`)
    return
  }
  const r = await hq.resolve(root)
  if (!cmd) {
    if (r.ok) { say('HQ', JSON.stringify({ id: r.id, name: r.name, bot: r.bot, link: r.link, by: r.by, map: r.map })); return }
    const [m, t] = why(r); say(m, t); return
  }
  if (cmd === 'find') {
    if (!r.ok) { const [m, t] = why(r); say(m, t); process.exit(1) }
    const out = await hq.call(root, r.id, { do: 'find', words: a1 ?? '' })
    if (!out || out.status !== 200 || !out.json?.ok) { say('HQ_FAILED', `the HQ's door answered ${out?.status ?? 'nothing'}: ${out?.json?.reason ?? ''}`); process.exit(1) }
    say('HQ_FOUND', JSON.stringify(out.json.files))
    return
  }
  if (cmd === 'propose' || cmd === 'open') {
    const chat = opt('chat')
    const words = opt('say')
    if (!chat || !words) { say('HQ_FAILED', '--say "<the short answer>" and --chat <chat_id> are needed'); process.exit(1) }
    let link = null
    if (r.ok && cmd === 'propose') {
      const out = await hq.call(root, r.id, { do: 'propose', title: a1 ?? '', text: opt('text') ?? '', choice: opt('choice') ?? '', project: opt('project') ?? '', recommend: opt('recommend') ?? 'work' })
      // a refused proposal sends NO message: the main agent answers itself (or fixes the place from `npm run hq` and tries again)
      if (!out || out.status !== 200 || !out.json?.ok) { say('HQ_REFUSED', `the HQ's door answered ${out?.status ?? 'nothing'}: ${out?.json?.reason ?? 'no reason'} — no message sent`); process.exit(1) }
      link = hq.startLink(r.bot, 'proposal', out.json.id)
    } else if (r.ok) link = hq.startLink(r.bot, 'file', a1 ?? '')
    const sent = await send(chat, hq.messageOf(words, link, mainLang()))
    if (!sent.ok) { say('HQ_FAILED', `the main bot did not send: ${sent.detail}`); process.exit(1) }
    if (!r.ok) { const [m, t] = why(r); say(m, `${t} (the answer went WITHOUT the button)`); return }
    say('HQ_SENT', `message ${sent.id} with «🏠» → ${link}`)
    return
  }
  say('HQ_FAILED', `unknown «${cmd}» — npm run hq [set <id> | find "<words>" | propose … | open <file id> …]`)
  process.exit(1)
}

main().catch((e) => { say('HQ_FAILED', String(e?.message ?? e)); process.exit(1) })
