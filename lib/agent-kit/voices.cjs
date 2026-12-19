'use strict'
// WHO SPEAKS IN AN ELEMENT'S BOT (node step 989-1). Roma 2026-12-19, Telegram 2962: «научиться отличать сообщение от личного штаба, от
// строителя или от какого-то дела … стандартизировать, кто является отправителем сообщения»; 2963: «чтобы назывался Личный Штаб и
// Секретарь в зависимости от задачи». A bot shows no sender name over its messages in a private chat (only groups do), so the voice is
// the message's own first line — this one dictionary, read by the reply hook (`voice.cjs`), the thinking draft (`progress.cjs`, 989-2)
// and the notice door (989-4). The HQ's agent picks Секретарь for time, the day and people, Личный Штаб for everything else; a build
// session is the Builder; a matter's session speaks as «📁 <its matter>». The main agent's own bot is not here (CLAUDE.md §1 colour marks).

const VOICES = {
  ru: { hq: '🗂 Личный Штаб', secretary: '🗂 Секретарь', builder: '🛠 Строитель', matter: '📁 Дело', reminder: '⏰ Напоминание', node: '⚙️ Узел' },
  en: { hq: '🗂 Personal HQ', secretary: '🗂 Secretary', builder: '🛠 Builder', matter: '📁 Matter', reminder: '⏰ Reminder', node: '⚙️ Node' },
}

/** The voices a session may speak with; the first is its default. Only custom elements have a working process — the HQ. */
function voicesOf({ mode, matter } = {}) {
  if (matter) return ['matter']
  if (mode === 'work' || mode === 'messenger') return ['hq', 'secretary']
  return ['builder']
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
  if (/^📁\s*\S/u.test(first) && first.length <= 80) return { kind: 'matter', line: first }
  return null
}

module.exports = { VOICES, voicesOf, label, openingVoice }
