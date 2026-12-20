'use strict'
// WHO SPEAKS IN AN ELEMENT'S BOT (node step 989-1). Roma 2026-12-19, Telegram 2962: «научиться отличать сообщение от личного штаба, от
// строителя или от какого-то дела … стандартизировать, кто является отправителем сообщения»; 2963: «чтобы назывался Личный Штаб и
// Секретарь в зависимости от задачи». A bot shows no sender name over its messages in a private chat (only groups do), so the voice is
// the message's own first line — this one dictionary, read by the reply hook (`voice.cjs`), the thinking draft (`progress.cjs`, 989-2)
// and the notice door (989-4). The HQ's agent picks Секретарь for time, the day and people, Личный Штаб for everything else; a build
// session is the Builder; a matter's session speaks as «📁 <its matter>». The main agent's own bot is not here (CLAUDE.md §1 colour marks).

const VOICES = {
  ru: { hq: '🗂 Личный Штаб', secretary: '📅 Секретарь', builder: '🛠 Строитель', matter: '📁 Дело', reminder: '⏰ Напоминание', node: '⚙️ Узел' },
  en: { hq: '🗂 Personal HQ', secretary: '📅 Secretary', builder: '🛠 Builder', matter: '📁 Matter', reminder: '⏰ Reminder', node: '⚙️ Node' },
}

// 992: the Secretary's former lines (🗂 — the same mark as the HQ's), still read so an element before its template update is understood
const LEGACY = { ru: '🗂 Секретарь', en: '🗂 Secretary' }

/** The voices a session may speak with; the first is its default. Only custom elements have a working process — the HQ.
 *  992 (Roma 2026-12-20, Telegram 3147: every HQ answer read «🛠 Строитель»): since 910-2 an element with Projects has ONE session that
 *  builds and talks (mode `build`) — it speaks as Личный Штаб by default, Секретарь or Строитель when it opens with that line; `hq` says
 *  the element has Projects (`lib/projects/ask.mjs` in its folder). A build session of an element without Projects stays the Builder. */
function voicesOf({ mode, matter, hq = false } = {}) {
  if (matter) return ['matter']
  if (mode === 'work' || mode === 'messenger') return ['hq', 'secretary']
  return hq ? ['hq', 'secretary', 'builder'] : ['builder']
}

/** 992: does this element's folder hold Projects (the HQ)? Read from the folder a hook runs in; any error → no. */
function hasProjects(dir = process.cwd()) {
  try { return require('node:fs').existsSync(require('node:path').join(dir, 'lib', 'projects', 'ask.mjs')) } catch { return false }
}

/** The words of a voice in a language (English when the language is unknown). */
function label(kind, lang = 'ru') {
  return (VOICES[lang] ?? VOICES.en)[kind] ?? VOICES.en[kind] ?? ''
}

/** The voice a text already opens with — its first line, markup and escapes stripped — or null. A matter's line is any «📁 <title>». */
function openingVoice(text) {
  const first = String(text ?? '').split('\n', 1)[0].replace(/[*_\\]/g, '').trim()
  if (!first) return null
  for (const words of Object.values(VOICES)) for (const [kind, line] of Object.entries(words)) if (first === line) return { kind, line }
  // 992 (Roma 3166–3168): the Secretary moved from 🗂 to 📅 — a line an older skill still writes is read as the new one
  for (const [lang, line] of Object.entries(LEGACY)) if (first === line) return { kind: 'secretary', line: VOICES[lang].secretary }
  // 993-2 (Roma 3179: the card's line read «🗂 Личный Штаб» and under it «📅 Секретарь: да, есть…»): a first line that OPENS with a voice and
  // goes on after «:» or a dash is that voice too; the words after it stay the body's first line (`rest`), never a second label
  const raw = String(text ?? '').split('\n', 1)[0].replace(/^[\s*_\\]+/, '')
  const inline = (label) => {
    if (!raw.startsWith(label)) return null
    const m = /^[*_\\]*\s*[:—–-]\s*(\S[\s\S]*)$/u.exec(raw.slice(label.length))
    return m ? m[1].trim() : null
  }
  for (const [lang, words] of Object.entries(VOICES)) for (const [kind, line] of Object.entries(words)) {
    const rest = inline(line)
    if (rest) return { kind, line: VOICES[lang][kind], rest }
  }
  for (const [lang, line] of Object.entries(LEGACY)) { const rest = inline(line); if (rest) return { kind: 'secretary', line: VOICES[lang].secretary, rest } }
  if (/^📁\s*\S/u.test(first) && first.length <= 80) return { kind: 'matter', line: first }
  return null
}

/** A voice's name without its emoji: the thinking draft writes «✨ <name> …» (989-2). */
function nameOf(line) {
  return String(line ?? '').replace(/^[^\p{L}\p{N}]+/u, '').trim()
}

/** The language of the voice lines: Russian or English (the dictionary has two); another language of the person gets English. */
function voiceLang(lang) {
  const l = String(lang ?? '').split('-')[0]
  return !l || l === 'ru' ? 'ru' : 'en'
}

// 989-2: the voice a session's last reply spoke with — written by the reply hook (`voice.cjs`), read by the thinking draft
// (`progress.cjs`), so the draft of the next turn speaks with the same voice (the HQ: Личный Штаб or Секретарь by the task). One small
// file per element in the node's own data; a hook never fails on it.
const voiceFile = (root, element) => require('node:path').join(root, 'data', 'node', 'progress', `voice-${element}.json`)

function rememberVoice(root, element, voice) {
  try {
    const fs = require('node:fs')
    const file = voiceFile(root, element)
    fs.mkdirSync(require('node:path').dirname(file), { recursive: true })
    fs.writeFileSync(file, JSON.stringify({ ...voice, at: Date.now() }))
  } catch { /* the draft falls back to the session's default voice */ }
}

function lastVoice(root, element) {
  try { return JSON.parse(require('node:fs').readFileSync(voiceFile(root, element), 'utf8')) } catch { return null }
}

module.exports = { VOICES, voicesOf, hasProjects, label, openingVoice, nameOf, voiceLang, rememberVoice, lastVoice }
