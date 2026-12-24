// THE ROUTER'S ONE START (node step 993-5; Roma, 2026-12-20, Telegram 3272: «я должен понимать что первый этап закрыт и ты готов её
// протестировать на Рома два»; 3271 — the router runs with no skills and no tools). Every call of the router — the bench
// (scripts/router-bench.mjs) and the element's live hook (lib/agent-kit/route-hook.cjs) — starts here, so what the bench proved is what
// the person gets:
//   · a headless `claude -p` that carries ONLY the router's pack (lib/instructions/element-v2/router.md) as its whole system prompt;
//   · BARE — no tools, no MCP, no skills, no session kept (the lock below: `bareOk` refuses arguments without them);
//   · a structured decision (router.schema.json); Sonnet medium, and THE LADDER — a decision with `sure: false` (or none) goes once to
//     Opus on max effort with the same input, and that decision is final (Roma 3239, 3241);
//   · an empty folder as its place, so no CLAUDE.md is ever found.
// The account is the caller's environment: the element's face session runs on its own Claude home when it has one, and its hook passes
// that environment on unchanged. 🔒 Nothing is executed here: the decision is only returned.
const { execFile } = require('node:child_process')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')

const ROOT = path.join(__dirname, '..', '..')
const PACK_DIR = path.join(ROOT, 'lib', 'instructions', 'element-v2')
// 🔒 What makes the router bare. A start without any of these is refused (`bareOk`), whatever called it.
const BARE = ['--tools', '', '--strict-mcp-config', '--disable-slash-commands', '--no-session-persistence']

/** The arguments of one router call. `pack` — whose text and schema: the router's, or the listener's of a matter's own chat (993-10 item 11). */
function argsOf(input, model, effort, { packDir = PACK_DIR, pack = 'router' } = {}) {
  const schema = fs.readFileSync(path.join(packDir, `${pack}.schema.json`), 'utf8')
  return ['-p', input, '--model', model, '--effort', effort, '--system-prompt-file', path.join(packDir, `${pack}.md`), ...BARE, '--output-format', 'json', '--json-schema', schema]
}

/** The lock of 3271: the router's arguments hold every bare flag, `--tools` with an empty list. */
function bareOk(args) {
  const i = args.indexOf('--tools')
  return i >= 0 && args[i + 1] === '' && ['--strict-mcp-config', '--disable-slash-commands', '--no-session-persistence'].every((f) => args.includes(f)) && args.includes('--system-prompt-file')
}

let emptyDir = null
function empty() {
  if (emptyDir && fs.existsSync(emptyDir)) return emptyDir
  emptyDir = path.join(os.tmpdir(), 'fractera-router-empty')
  fs.mkdirSync(emptyDir, { recursive: true })
  return emptyDir
}

/** What the router reads: the message, the time now, the last lines of the HQ's chat, the candidates code found in the tree by meaning and
 *  by words (with their place), and the memory's facts about the people and places named. */
function inputText({ message, now, recent = [], cands = [], memory = [] }) {
  return [
    `Message: «${message}»`,
    `Time now: ${now}`,
    'Last lines of this chat:',
    ...(recent.length ? recent.map((l) => `- ${l}`) : ['- (none)']),
    'Candidate matters:',
    ...(cands.length ? cands.map((m) => `- ${m.id} · ${m.place ? `${m.place} › ` : ''}«${m.title}»${m.state ? ` · ${m.state}` : ''}${m.next ? ` · next: ${m.next}` : ''}`) : ['- (none)']),
    ...(memory.length ? ['Facts from memory:', ...memory.map((l) => `- ${l}`)] : []),
  ].join('\n')
}

/** One call → { model, effort, decision, err, tokens, start, ms }. `run` and `bin` may be given (tests). */
function decide(input, { model = 'sonnet', effort = 'medium', bin = 'claude', env = process.env, timeoutMs = 300_000, run = execFile, packDir = PACK_DIR, pack = 'router' } = {}) {
  const t0 = Date.now()
  const args = argsOf(input, model, effort, { packDir, pack })
  if (!bareOk(args)) return Promise.resolve({ model, effort, decision: null, err: 'not bare', tokens: { in: 0, cw: 0, cr: 0, out: 0 }, start: 0, ms: 0 })
  return new Promise((resolve) => {
    run(bin, args, { cwd: empty(), env, maxBuffer: 8 * 1024 * 1024, timeout: timeoutMs }, (e, stdout) => {
      let out = null
      let err = e ? String(e?.message ?? e).slice(0, 300) : null
      if (!e) { try { out = JSON.parse(stdout) } catch { err = 'not JSON' } }
      let decision = out?.structured_output ?? null
      if (!decision && typeof out?.result === 'string') { try { decision = JSON.parse(out.result) } catch { /* not JSON */ } }
      const u = out?.usage ?? {}
      const tokens = { in: u.input_tokens ?? 0, cw: u.cache_creation_input_tokens ?? 0, cr: u.cache_read_input_tokens ?? 0, out: u.output_tokens ?? 0 }
      // 993-12: the CLI's own price of the call (`total_cost_usd`), kept in the router's journal — never a price list of ours
      const usd = Number.isFinite(out?.total_cost_usd) ? out.total_cost_usd : null
      // 1011-3: with no decision — what the program said instead (the account's limit comes as its words), for the caller alone
      const said = decision ? undefined : String(out?.result ?? stdout ?? '').slice(0, 300)
      resolve({ model, effort, decision, err, tokens, start: tokens.in + tokens.cw + tokens.cr, ms: Date.now() - t0, usd, ...(said ? { said } : {}) })
    })
  })
}

/** The ladder: Sonnet first; unsure (or no decision) → once the top model; → { first, top, decision, unsure }. */
async function route(input, { model = 'sonnet', effort = 'medium', top = 'opus', topEffort = 'max', ladder = true, ...o } = {}) {
  const first = await decide(input, { model, effort, ...o })
  const unsure = !first.decision || first.decision.sure !== true
  const second = ladder && unsure ? await decide(input, { model: top, effort: topEffort, ...o }) : null
  // the top model's decision is final — it failed, there is none, and the caller falls back (the hook: the face answers as before)
  const decision = second ? second.decision : first.decision
  return { first, top: second, decision, unsure }
}

module.exports = { argsOf, bareOk, inputText, decide, route, BARE, PACK_DIR }
