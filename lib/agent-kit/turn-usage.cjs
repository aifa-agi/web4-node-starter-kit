// WHERE A TURN'S TOKENS WENT — the face's half of the ledger (node step 970-1; Roma, 2026-12-16, Telegram 1625: «идеальный результат
// дёшево», 1630: «логи … модель, усилия … деньги чтобы когда-то агент вернулся … и оптимизировал навык для выбора усилия и контекста»).
//   node turn-usage.cjs <root> <element id> <transcript path> [<session id>]   — started detached by `pulse.cjs` at a turn's end
// A matter's run reports its own `modelUsage` (`matter-run.cjs`); the element's face — the agent that reads its bot — has no such report,
// so its transcript is read: the assistant messages since the person's last prompt, each API call counted ONCE (Claude Code writes one
// line per content part of a message, all with the same id and usage). One line per turn into `logs/turns-<element>.jsonl`:
// per model — fresh input, cache written, cache read, output, the number of calls. Tokens only: no price is guessed here (the week's
// table prices them, 970-6). 🔒 Never a word of the talk is copied: the words stay in the chat's one door.
const fs = require('node:fs')
const path = require('node:path')

/** A transcript's lines → the turn that ended: { models: { <model>: { in, cw, cr, out, calls } }, calls } | null. */
function turnOf(lines) {
  const seen = new Set()
  const models = {}
  let calls = 0
  for (let i = lines.length - 1; i >= 0; i--) {
    let r
    try { r = JSON.parse(lines[i]) } catch { continue }
    if (r?.type === 'user' && !r.isMeta && isPrompt(r.message?.content)) break
    if (r?.type !== 'assistant' || !r.message?.usage) continue
    const key = r.message.id ?? r.requestId ?? r.uuid
    if (key && seen.has(key)) continue
    if (key) seen.add(key)
    const u = r.message.usage
    const m = String(r.message.model ?? 'unknown').slice(0, 60)
    if (m === '<synthetic>') continue
    const t = (models[m] ??= { in: 0, cw: 0, cr: 0, out: 0, calls: 0 })
    t.in += n(u.input_tokens); t.cw += n(u.cache_creation_input_tokens); t.cr += n(u.cache_read_input_tokens); t.out += n(u.output_tokens); t.calls += 1
    calls += 1
  }
  return calls ? { models, calls } : null
}
const n = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0)
/** A person's prompt, not a tool's answer: a string, or content parts of which at least one is not a tool_result. */
function isPrompt(content) {
  if (typeof content === 'string') return content.trim().length > 0
  if (!Array.isArray(content)) return false
  return content.some((b) => b && b.type !== 'tool_result')
}

function record(root, element, transcript, session = null, now = new Date()) {
  if (!/^[a-z][a-z0-9-]{0,39}$/.test(String(element))) return null
  let text
  try { text = fs.readFileSync(transcript, 'utf8') } catch { return null }
  const turn = turnOf(text.split('\n').filter(Boolean))
  if (!turn) return null
  const rec = { at: now.toISOString(), element, session: session && /^[0-9a-f-]{36}$/i.test(session) ? session : null, ...turn }
  const f = path.join(root, 'logs', `turns-${element}.jsonl`)
  fs.mkdirSync(path.dirname(f), { recursive: true })
  fs.appendFileSync(f, `${JSON.stringify(rec)}\n`)
  return rec
}

module.exports = { turnOf, isPrompt, record }

if (require.main === module) {
  const [root, element, transcript, session] = process.argv.slice(2)
  try { if (root && element && transcript) record(root, element, transcript, session) } catch { /* the ledger never breaks a turn */ }
}
