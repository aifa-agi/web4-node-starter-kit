#!/usr/bin/env node
'use strict'
// THE VOICE LINE ON EVERY MESSAGE OF AN ELEMENT'S BOT (node step 989-1; Roma 2026-12-19, Telegram 2962–2963). A SYNC PreToolUse hook on
// the channel's `mcp__plugin_telegram_telegram__reply`: it gives Claude Code back the same input with the text opening with the session's
// voice as a bold line (`updatedInput`, PreToolUse only — Claude Code 2.1.353). The model is not asked: a voice the agent wrote itself
// stays when it is one this session may use (the HQ: Личный Штаб or Секретарь by the task; a matter: «📁 <its matter>»); a missing or
// foreign voice becomes the session's default (`voices.cjs`).
// 🔒 Plain text is turned into MarkdownV2 with EVERY special character escaped (Bot API «MarkdownV2 style»); a text the agent already sent
//    as markdownv2 keeps its markup and only gets the escaped voice on top; a text over LONG stays plain with a plain voice line — the
//    plugin cuts long texts into parts and an escape must never be cut in two.
// 🔒 A hook never breaks a reply: any error → no output, exit 0 (the reply goes as the agent wrote it).
// Usage (hook command): node voice.cjs <core root> <element> <mode: build|work|messenger> [matter] ; the event JSON on stdin. The root is an
// argument because a hook runs in the ELEMENT's folder (like `progress.cjs`).

const { voicesOf, hasProjects, label, openingVoice, voiceLang, rememberVoice } = require('./voices.cjs')

const LONG = 3500
const SPECIAL = /[_*[\]()~`>#+\-=|{}.!\\]/g
const esc = (s) => String(s).replace(SPECIAL, (c) => `\\${c}`)

/** The voice a reply speaks with: the one it opens with when this session may use it, else the session's default. Pure. */
function chosenVoice(text, { mode, matter = false, hq = false, lang = 'ru' } = {}) {
  const allowed = voicesOf({ mode, matter, hq })
  const have = openingVoice(text)
  return have && allowed.includes(have.kind) ? { kind: have.kind, line: have.line } : { kind: allowed[0], line: label(allowed[0], lang) }
}

/** The reply input with its voice, or null when there is nothing to change. Pure — the tests call it. */
function withVoice(input, { mode, matter = false, hq = false, lang = 'ru' } = {}) {
  if (!input || typeof input.text !== 'string' || !input.text.trim()) return null
  const have = openingVoice(input.text)
  const rest = (t) => t.split('\n').slice(1).join('\n').replace(/^\n+/, '')
  const { line } = chosenVoice(input.text, { mode, matter, hq, lang })
  // 993-2: a voice written inline («📅 Секретарь: да, есть…») keeps its words as the body's first line
  const body = have ? [have.rest, rest(input.text)].filter(Boolean).join('\n') : input.text
  if (input.format === 'markdownv2') return { ...input, text: `*${esc(line)}*\n${body}` }
  if (line.length + 1 + body.length > LONG) return { ...input, text: `${line}\n${body}` }
  return { ...input, format: 'markdownv2', text: `*${esc(line)}*\n${esc(body)}` }
}

function langOf(root, element) {
  try {
    const fs = require('node:fs'), path = require('node:path')
    return voiceLang(JSON.parse(fs.readFileSync(path.join(root, 'data', 'services', element, 'channel', 'telegram', 'person.json'), 'utf8')).lang)
  } catch { return 'ru' }
}

async function main() {
  const [root = '', element = '', mode = 'build', matterArg = ''] = process.argv.slice(2)
  let raw = ''
  for await (const chunk of process.stdin) raw += chunk
  const event = JSON.parse(raw)
  if (event?.tool_name !== 'mcp__plugin_telegram_telegram__reply') return
  // 992: the hook runs in the element's folder — Projects there make its one build session the HQ by default
  const opts = { mode, matter: Boolean(matterArg), hq: hasProjects(process.cwd()), lang: langOf(root, element) }
  const next = withVoice(event.tool_input, opts)
  if (!next) return
  // 989-2: the thinking draft of the next turn speaks with the voice this reply spoke with
  if (root && element) rememberVoice(root, element, { ...chosenVoice(event.tool_input.text, opts), mode, matter: opts.matter, hq: opts.hq })
  process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'allow', updatedInput: next } }))
}

if (require.main === module) main().catch(() => {}).finally(() => process.exit(0))

module.exports = { withVoice, chosenVoice, esc, LONG }
