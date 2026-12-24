// THE SECRETARY'S LEAN LAUNCH (node step 993-6-3). Roma, 2026-12-21 (Telegram 3367, 3371, 3381: «аккуратно провести рефакторинг
// секретаря … напишем новую инструкцию вместо того чтобы лечить старую»; «Запускай работу»).
// Measured: a matter run started with the face's whole assembly — the element's CLAUDE.md (auto-loaded from its folder), the appended
// prompt of the build session (soul, memory, node commands, build laws: 45 KB), 73 skills, the skills MCP — ~45–50 k tokens before a word,
// and a resumed conversation on top (~90–100 k a call, kub97 2026-12-20/21). Probe 6-3b (kub97's own folder, Haiku, «Reply OK»): 22 852
// tokens as is, 6 386 with `claudeMdExcludes` — Claude Code 2.1.353 knows the setting.
// The lean run keeps what a matter needs and only that: the element's folder as its cwd (its project settings, its boundary guard and its
// commands stay as they are), Bash and Read, no skills, no MCP, no CLAUDE.md, the system prompt's append = `secretary.md` alone, and a FRESH
// conversation every run (the matter's talk is its memory — read by its brief, never resumed: the cost of an answer does not grow with time).
// The switch is data: `data/services/<id>/secretary.json` `{ "on": true }`, read at every launch; off — the old assembly, untouched.
'use strict'
const fs = require('node:fs')
const path = require('node:path')

const PACK = path.join(__dirname, 'secretary.md')

/** The switch of an element — `{ "on": true }` only. */
function leanOn(root, element) {
  if (!/^[a-z0-9][a-z0-9-]{0,39}$/.test(String(element))) return false
  try { return JSON.parse(fs.readFileSync(path.join(root, 'data', 'services', element, 'secretary.json'), 'utf8'))?.on === true } catch { return false }
}

/** The pack for this run: its placeholders filled (the title, the matter's id, how the element's commands are run). */
function packText(job, { pack = PACK, run = 'npm run', verbs } = {}) {
  const title = String(job?.title || job?.chat || '').replace(/[\r\n]+/g, ' ').slice(0, 200)
  const words = require('./project-verbs.cjs')
  return words.fill(fs.readFileSync(pack, 'utf8'), verbs ?? words.verbsOf(job?.element ?? job?.service ?? null)).replaceAll('{title}', title).replaceAll('{chat}', String(job.chat)).replaceAll('{run}', run)
}

/** 993-8 (Roma 3411: «у личного штаба тоже должна быть душа и это важно»): the secretary is one nature with the face and the builder —
 *  the element's soul first, then its own pack. `soul` — injected by tests; by default the soul every element session gets. */
function soulOf(element, soul) {
  if (typeof soul === 'string') return soul
  try { return require('./modes.cjs').elementSoul(element) } catch { return '' }
}

/** The pack written where the node keeps its prompts → the file's path. */
function packFile(job, promptDir, opts = {}) {
  fs.mkdirSync(promptDir, { recursive: true })
  const file = path.join(promptDir, `secretary-${job.chat}.md`)
  fs.writeFileSync(file, [soulOf(job.element ?? job.service ?? null, opts.soul), packText(job, opts)].filter(Boolean).join('\n\n'))
  return file
}

/**
 * The run's arguments before `-p` (the runner adds print mode, the stream and the conversation).
 * @param {{ ownData: string, prompt: string, model?: string | null, effortArg?: string | null, hooks?: Record<string, unknown[]> | null, plugin: string }} o
 */
function leanArgs({ ownData, prompt, model = null, effortArg = null, hooks = null, plugin }) {
  const settings = {
    enabledPlugins: { [plugin]: false },
    autoCompactEnabled: false,
    skillOverrides: { 'auto-mode-setup': 'off' },
    enableWorkflows: false,
    ultracode: false,
    claudeMdExcludes: ['**/CLAUDE.md'],
    ...(hooks && Object.keys(hooks).length ? { hooks } : {}),
  }
  // 🛑 `--add-dir` takes every next value as a folder: first, and another flag always after it (548-7)
  return ['--add-dir', ownData, '--permission-mode', 'auto', '--tools', 'Bash,Read', '--strict-mcp-config', '--disable-slash-commands',
    '--settings', JSON.stringify(settings), '--append-system-prompt-file', prompt,
    ...(model ? ['--model', model] : []), ...(effortArg ? ['--effort', effortArg] : [])]
}

module.exports = { PACK, leanOn, packText, packFile, soulOf, leanArgs }
