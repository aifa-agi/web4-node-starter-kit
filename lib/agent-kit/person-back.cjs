// THE PERSON CAME BACK — THE NODE'S WAITING LINES GO (node step 993-5, 5-6). Roma, 2026-12-20 (Telegram 3335): «эти сообщения системного
// типа вообще не должны оставаться в ленте никогда … сообщения системные и уведомления должны жить строго регулируемое время»; 3339 «Сделай».
// Class В of his checklist (3338): a node line that waits for the person — «Агент … включён уже 60 минут / закончил. Выключить?», «ждёт
// ответа в терминале», «ваше сообщение ждёт, очередь стоит», «канал не встал» — is deleted the moment the person writes anything in that chat:
// their writing is the answer «I am here». The lines live in the kit's record `data/node/telegram-until-session-ends.json` (session key →
// [{ via, chat, messageId, kind }], written by the kit's telegram.cjs). Two readers do the same cut: the kit's poller while the agent is off
// (`personBack` in telegram.cjs — the core's build cannot require this file, 552-6) and this module from the session's prompt hook
// (progress.cjs) while it runs. `backSplit` is the one rule; the kit carries a copy, the test holds the two equal.
'use strict'
const fs = require('node:fs')
const path = require('node:path')

/** The kinds a person's message takes away; a question that needs its own button (the folder's trust, a permission) is never one. */
const BACK_KINDS = ['close', 'waiting', 'held', 'failed']

/** The record split for one chat of one bot → { gone: [entries to delete], map: the record without them }. */
function backSplit(map, via, chat) {
  const out = {}
  const gone = []
  for (const [key, list] of Object.entries(map && typeof map === 'object' ? map : {})) {
    const all = Array.isArray(list) ? list : []
    const mine = all.filter((x) => x && x.via === via && String(x.chat) === String(chat) && BACK_KINDS.includes(x.kind))
    gone.push(...mine)
    const rest = all.filter((x) => !mine.includes(x))
    if (rest.length) out[key] = rest
  }
  return { gone, map: out }
}

const recordFile = (root) => path.join(root, 'data', 'node', 'telegram-until-session-ends.json')
const tokenOf = (root, via) => {
  for (const f of ['.token.node', '.env']) {
    try {
      const line = fs.readFileSync(path.join(root, 'data', 'services', via, 'channel', 'telegram', f), 'utf8').split(/\r?\n/).find((l) => l.startsWith('TELEGRAM_BOT_TOKEN='))
      if (line) return line.slice('TELEGRAM_BOT_TOKEN='.length).trim()
    } catch { /* not this file */ }
  }
  return ''
}
const realDelete = async (token, chat, id) => {
  try { await fetch(`https://api.telegram.org/bot${token}/deleteMessage`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ chat_id: chat, message_id: id }), signal: AbortSignal.timeout(10_000) }) } catch { /* it stays — never the turn's failure */ }
}

/** The person wrote in `chat` of the bot `via`: its waiting node lines are deleted now. → how many */
async function personBack(root, via, chat, { del = realDelete } = {}) {
  if (!/^[A-Za-z0-9_-]{1,64}$/.test(String(via)) || !/^-?\d{1,20}$/.test(String(chat))) return 0
  let map = null
  try { map = JSON.parse(fs.readFileSync(recordFile(root), 'utf8')) } catch { return 0 }
  const { gone, map: rest } = backSplit(map, via, chat)
  if (!gone.length) return 0
  fs.writeFileSync(recordFile(root), JSON.stringify(rest, null, 2) + '\n')
  const token = tokenOf(root, via)
  if (token) for (const x of gone) await del(token, x.chat, x.messageId)
  return gone.length
}

/** The chat a prompt of the person came from (the plugin's `<channel … chat_id="…">`), or null. */
function chatOfPrompt(prompt) {
  const s = String(prompt ?? '')
  if (!s.includes('source="plugin:telegram:telegram"')) return null
  return /chat_id="(-?\d{1,20})"/.exec(s)?.[1] ?? null
}

module.exports = { BACK_KINDS, backSplit, personBack, chatOfPrompt }
