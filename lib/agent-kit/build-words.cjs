// THE PERSON'S WORDS INTO A BUILD THAT RUNS (node step 983-6). Roma, 2026-12-17 (Telegram 2004–2006): the builder is a conversation of its own
// beside the talk; «нет, красную» said in the middle must change the SAME run — never wait for its end and a second check and merge.
// The core keeps what the person said for the build that runs (`say`); the builder's session takes it after its current tool call (a PostToolUse
// hook: `additionalContext`) or holds its end with it (a Stop hook: `block`); what nobody took by the end of the run becomes its next run (`take`
// by the runner). The file of an element: `data/services/<id>/builder-words.jsonl` — what was said, only appended; the marker of what was taken,
// `builder-words.read.json`, is written by the taker alone (the hook during a run, the runner after it — never at the same time).
// Measured 2026-12-17 (the real claude against the stand-in API): a resumed run's hook sees the same `session_id` as the first one.
// As a hook: `node build-words.cjs <element> post|stop`, the hook's JSON on stdin; behind a server's wall the relay runs it in the core for that
// element (`hook-relay-run.cjs`, name `build-words`) — the element names nothing but its event.
'use strict'
const fs = require('node:fs')
const path = require('node:path')

const ROOT = path.join(__dirname, '..', '..')
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/
const ID = /^[a-z][a-z0-9-]{0,39}$/
const filesOf = (root, element) => {
  const d = path.join(root, 'data', 'services', element)
  return { said: path.join(d, 'builder-words.jsonl'), read: path.join(d, 'builder-words.read.json') }
}

/** The person's words for the build of the conversation `session` that runs now. → whether they are kept */
function say(root, element, session, text) {
  const t = String(text ?? '').trim()
  if (!ID.test(String(element)) || !UUID.test(String(session)) || !t) return false
  const f = filesOf(root, element)
  fs.mkdirSync(path.dirname(f.said), { recursive: true })
  fs.appendFileSync(f.said, `${JSON.stringify({ session, at: Date.now(), text: t.slice(0, 20_000) })}\n`)
  return true
}

/** What was said for `session` and nobody took yet — taken now (the marker moves), joined; null — nothing. */
function take(root, element, session) {
  if (!ID.test(String(element)) || !UUID.test(String(session))) return null
  const f = filesOf(root, element)
  let lines = []
  try { lines = fs.readFileSync(f.said, 'utf8').split('\n').filter(Boolean) } catch { return null }
  const mine = []
  for (const l of lines) { try { const r = JSON.parse(l); if (r?.session === session && typeof r.text === 'string') mine.push(r.text) } catch { /* a line cut mid-write */ } }
  let read = {}
  try { read = JSON.parse(fs.readFileSync(f.read, 'utf8')) ?? {} } catch { /* nothing taken yet */ }
  const from = Number(read[session]) || 0
  if (mine.length <= from) return null
  read[session] = mine.length
  const tmp = `${f.read}.${process.pid}.tmp`
  fs.writeFileSync(tmp, JSON.stringify(read))
  fs.renameSync(tmp, f.read)
  return mine.slice(from).join('\n\n')
}

const NOTE = (text) => `⟦node · the person said while you build⟧ «${text}» — take it into this same build now: change what you build if it asks so, ` +
  'and say in your one answer what came of it.'

/** The hook's answer for its event (`post`, `stop`), or null — nothing to say. */
function answer(root, element, event, input) {
  const words = take(root, element, String(input?.session_id ?? ''))
  if (!words) return null
  // Claude Code's own value for a Stop hook that keeps the turn going — written in double quotes, as the words guard allows it
  if (event === 'stop') return { decision: "block", reason: NOTE(words) }
  return { hookSpecificOutput: { hookEventName: 'PostToolUse', additionalContext: NOTE(words) } }
}

if (require.main === module) {
  const [element, event] = process.argv.slice(2)
  let s = ''
  process.stdin.setEncoding('utf8')
  process.stdin.on('data', (c) => { s += c })
  process.stdin.on('end', () => {
    // a hook never breaks the session: whatever goes wrong, it says nothing
    try { const a = ['post', 'stop'].includes(event) ? answer(ROOT, element, event, JSON.parse(s || '{}')) : null; if (a) process.stdout.write(JSON.stringify(a)) } catch { /* nothing */ }
    process.exit(0)
  })
}

module.exports = { say, take, answer, NOTE }
