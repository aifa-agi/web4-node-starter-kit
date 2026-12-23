// «ВЫПОЛНИТЬ» — THE PERSON RUNS THE MAIN AGENT'S COMMAND FROM THE PHONE (node step 893-4). Roma, 2026-12-02, Telegram 2872: «выполнить
// команду с восклицательным знаком из терминала мы не сможем отправлять? Сейчас это требует мне находиться всегда в зоне видимости
// компьютера … особенно если я использую компьютер без экрана например Mac mini»; 2874 «Согласен».
// A door that runs commands, so the bounds are strict and checked here, not trusted from the client:
//   · only a card of the core's main agent (`by: build`) — an element's command would run with the core's rights, never;
//   · only `bash logs/<file>.sh [plain args]` — a script the main agent wrote into the core's `logs/`, its text shown in the window, its
//     sha256 fixed at the card's birth: a file changed afterwards is refused;
//   · no `sudo`, nothing interactive (stdin is closed);
//   · the press is the person's: the Pult's door takes it only with Telegram's signature of a fresh launch from the main bot's admitted
//     chat. The panel has no «Выполнить»: on this computer it opens without sign-in, so a press there cannot be told from a script —
//     at the keyboard the terminal's «!» stays. An agent never presses it.
// The run is detached (it survives a restart of the core's process), its output and exit code go to `logs/run-<id>.log`. No model.
const fs = require('node:fs')
const path = require('node:path')
const crypto = require('node:crypto')
const { spawn } = require('node:child_process')

const SHAPE = /^bash logs\/([A-Za-z0-9][A-Za-z0-9._-]{0,80}\.sh)((?: [A-Za-z0-9._:=/@+-]{1,120}){0,8})$/
const RC = /===RUN_RC=(\d+)===\s*$/
const logOf = (root, id) => path.join(root, 'logs', `run-${id}.log`)
const sha = (text) => crypto.createHash('sha256').update(text).digest('hex')

/** Check a command and fingerprint its script. → { ok: true, run: { cmd, file, sha256 } } or { ok: false, reason } */
function parse(root, cmd) {
  const c = typeof cmd === 'string' ? cmd.trim() : ''
  const m = SHAPE.exec(c)
  if (!m) return { ok: false, reason: 'only «bash logs/<file>.sh [plain arguments]» runs from the phone' }
  const file = path.join(root, 'logs', m[1])
  let text
  try { text = fs.readFileSync(file, 'utf8') } catch { return { ok: false, reason: `logs/${m[1]} does not exist` } }
  if (/(^|[\s;&|(`])sudo\b/m.test(text)) return { ok: false, reason: 'a script with sudo runs only at the computer' }
  return { ok: true, run: { cmd: c, file: `logs/${m[1]}`, sha256: sha(text) } }
}

/** What the window shows: the script's text (the person sees what runs). */
function scriptText(root, run) {
  try { return fs.readFileSync(path.join(root, run.file), 'utf8').slice(0, 20_000) } catch { return null }
}

/**
 * A release that stops halfway costs the person's press: each release a script makes must have gone dry to its very end on this same commit —
 * `npm run template -- release <kind> <version> --dry` leaves the mark. ✗ 2026-12-23, custom v0.3.329: every guard green, stopped on one line of
 * a generated file; the dry run had been skipped. Asked at the card's birth (`scripts/ask-person.mjs`). → the words of the refusal, or null
 */
function undry(root, run) {
  for (const [, kind, version] of (scriptText(root, run) ?? '').matchAll(/template -- release (custom|native) (v\d+\.\d+\.\d+)(?![^\n]*--dry)/g)) {
    let mark = null, head = null
    try { mark = JSON.parse(fs.readFileSync(path.join(root, 'data', 'workshop', `.dry-${kind}.json`), 'utf8')) } catch { /* never went dry */ }
    try { head = require('node:child_process').execFileSync('git', ['rev-parse', 'HEAD'], { cwd: mark.shop, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim() } catch { /* no workshop */ }
    if (!mark || mark.version !== version || !head || mark.head !== head) return `the release ${kind} ${version} has not gone dry to its end on this commit — first: npm run template -- release ${kind} ${version} --dry`
  }
  return null
}

/** The run's state from its log: { started, running, rc, tail }. */
function status(root, id) {
  let log
  try { log = fs.readFileSync(logOf(root, id), 'utf8') } catch { return { started: false, running: false, rc: null, tail: '' } }
  const m = RC.exec(log)
  const body = log.replace(RC, '').trimEnd()
  return { started: true, running: !m, rc: m ? Number(m[1]) : null, tail: body.split('\n').slice(-40).join('\n').slice(-4000) }
}

/**
 * Start the card's run. `ask` is the open card. → { ok: true } or { ok: false, reason }.
 * `spawnFn` is replaceable for tests. `onEnd(state)` — the node's own word that the script has ended, with its exit code: the window asks
 * for it only while it stands open (✗ 2026-12-22 19:39: a release was out, its window closed long before, and the agent that asked learned
 * of it by chance; a script that stopped woke nobody even with the window open). A core restarted in between says nothing — its own return
 * wakes the agent.
 * @param {string} root @param {any} ask @param {any} [spawnFn]
 * @param {((state: { started: boolean, running: boolean, rc: number | null, tail: string }) => void) | null} [onEnd]
 * @returns {{ ok: boolean, reason?: string }}
 */
function start(root, ask, spawnFn = spawn, onEnd = null) {
  if (!ask || ask.doneAt || ask.droppedAt) return { ok: false, reason: 'the card is not open' }
  if ((ask.by ?? 'build') !== 'build') return { ok: false, reason: 'only the main agent\'s card runs from the phone' }
  const run = ask.run
  if (!run || typeof run.cmd !== 'string') return { ok: false, reason: 'this card has nothing to run' }
  const now = parse(root, run.cmd)
  if (!now.ok) return now
  if (now.run.sha256 !== run.sha256) return { ok: false, reason: `${run.file} changed after the card was put — it is not run; ask the agent for a new card` }
  const s = status(root, ask.id)
  if (s.running) return { ok: false, reason: 'it is running already' }
  const log = logOf(root, ask.id)
  fs.mkdirSync(path.dirname(log), { recursive: true })
  fs.writeFileSync(log, `$ ${run.cmd}\n`)
  // the command's shape is checked above (plain arguments only), so it is safe inside the line; stdin is closed — nothing interactive
  const line = `${run.cmd} >> '${log}' 2>&1 < /dev/null; echo "===RUN_RC=$?===" >> '${log}'`
  const child = spawnFn('bash', ['-c', line], { cwd: root, detached: true, stdio: 'ignore', env: process.env })
  if (typeof onEnd === 'function') child.once?.('exit', () => onEnd(status(root, ask.id)))
  child.unref?.()
  return { ok: true }
}

module.exports = { parse, start, status, scriptText, logOf, SHAPE, undry }
