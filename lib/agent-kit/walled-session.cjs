// A WALLED ELEMENT'S AGENT SESSION (node step 811-5b). On a dedicated server a custom element's agent runs as its own Linux user `fe-<id>`
// (`lib/hosting/element-wall.cjs`), which reads nothing of the core. The bridge builds the session as everywhere and hands it here;
// this file turns it into a launch the element user can live with:
// - the hooks and the status line of `--settings` → the relay (`hook-relay.cjs`, the one core file it may read; the core runs the
//   real hooks for it — `hook-relay-run.cjs`);
// - files the session is pointed at (`--append-system-prompt-file`, `--mcp-config`) → copies in the element's own data folder
//   (`data/services/<id>/session/`, opened to it by the helper's ACLs); the skills server → through the relay; any other MCP server
//   of the core (REA of the study pass) is left out on a server and said so;
// - the GitHub rule's `node scripts/element-github-push.mjs <id>` → the relay's `github-push`;
// - the environment → ONLY the keys below (never the node's own: it holds secrets), plus the element's own key for the relay;
// - the program → the helper's `agent` verb: a systemd unit as fe-<id> on the caller's pty, every other user's process invisible to it.
// 🔒 The owner's decision (Telegram 128, 2026-11-20): on a server an element's agent runs ONLY on the element's own Claude account; no
// account (or the node's subscription lent) → no session — the bridge refuses with `no-account`, the main agent does the work itself.
// 🔒 983-1 (found in code before a server ran it, 2026-12-17): A UNIT OF ITS OWN FOR EVERY KIND OF RUN — the helper's `agent` verb stops a
// running unit of the same name before it starts one. A matter's run carried the chat's name `agent`: it would have STOPPED the chat, and
// a wake of the chat would have stopped the matter. The chat — `agent`, a matter — `matter`, a build — `build`, the login — `shell…` (its own for every start).
// 🔒 A HEADLESS RUN'S TASK IS A FILE ON ITS STDIN (`task`): the helper hands the unit a terminal (`systemd-run --pty`), where `claude -p`
// reads no stdin of the caller; so bash opens the task's file for it — the same stdin as on a computer, no length limit, and the person's
// words never in a sudo command line (sudo writes those into the system's journal).
const fs = require('node:fs')
const path = require('node:path')
const { execFile } = require('node:child_process')
const { randomBytes } = require('node:crypto')

// 971-1: the run's model and effort cross the wall — the element keeps them on every answer (`run-model.cjs`); 983-1: a headless run's
// own switches of Claude Code too (`matter-run.cjs` RUN_ENV)
const KEEP_ENV = ['CLAUDE_CONFIG_DIR', 'TELEGRAM_STATE_DIR', 'FRACTERA_PASS', 'FRACTERA_RUN_MODEL', 'FRACTERA_RUN_EFFORT', 'CLAUDE_CODE_DISABLE_BACKGROUND_TASKS',
  // 983-4: who this session is (chat · matter · build), a build's port and its longer commands
  'FRACTERA_RUN_ROLE', 'FRACTERA_BUILD_PORT', 'BASH_DEFAULT_TIMEOUT_MS', 'BASH_MAX_TIMEOUT_MS', 'COLORTERM', 'LANG', 'LC_ALL']

/** The walled element whose folder the session runs in, or null (home computer, native element, a server before 811, no user yet). */
function walledAt(root, cwd, opts = {}) {
  const wall = require(path.join(root, 'lib', 'hosting', 'element-wall.cjs'))
  if (!wall.wallOn(root, opts)) return null
  const at = wall.walledEntryAt(root, cwd)
  if (!at || !wall.userExists(at.entry.id, opts)) return null
  return { id: at.entry.id, dir: at.dir, wall }
}

/** Values of a list flag (`--mcp-config a b --next`): indexes of its values. */
function valuesOf(args, i) {
  const out = []
  for (let j = i + 1; j < args.length && !String(args[j]).startsWith('--'); j++) out.push(j)
  return out
}

/** The task's file → the program's stdin; `$0` is the file, `"$@"` the program with its arguments (the caller may add more at the end). */
const FROM_FILE = 'exec "$@" < "$0"'

/**
 * @param {{ root: string, id: string, key: string, args: string[], env: object, port: number, node?: string, mode?: string, unit?: string | null,
 *   inside?: string | null, task?: string | null, opts?: object }} o  `unit` — the run's own unit name; `inside` — a folder of the element's
 *   own to stand in (a build's copy of the code); `task` — a headless run's task (its stdin)
 * @returns {{ cmd: string, args: string[], env: object, unitTag: string, dropped: string[], stop: () => void }}
 */
function walledLaunch({ root, id, key, args, env, port, node = '/usr/bin/node', mode = 'build', unit = null, inside = null, task = null, opts = {} }) {
  const wall = require(path.join(root, 'lib', 'hosting', 'element-wall.cjs'))
  const relayRun = require(path.join(root, 'lib', 'agent-kit', 'hook-relay-run.cjs'))
  const at = { node, relay: path.join(root, 'lib', 'agent-kit', 'hook-relay.cjs') }
  const sessionDir = path.join(root, 'data', 'services', id, 'session')
  fs.mkdirSync(sessionDir, { recursive: true })
  const dropped = []
  const out = [...args]
  for (let i = 0; i < out.length; i++) {
    const flag = out[i]
    if (flag === '--settings') {
      const s = JSON.parse(out[i + 1])
      const h = relayRun.relayHooks(s.hooks ?? null, at)
      if (h.hooks) s.hooks = h.hooks; else delete s.hooks
      dropped.push(...h.dropped.map((e) => `hook ${e}`))
      if (s.statusLine) { const l = relayRun.relayLine(s.statusLine, at); if (l) s.statusLine = l; else { delete s.statusLine; dropped.push('statusLine') } }
      out[i + 1] = JSON.stringify(s)
    } else if (flag === '--append-system-prompt-file') {
      const src = out[i + 1]
      const dst = path.join(sessionDir, path.basename(src))
      fs.writeFileSync(dst, fs.readFileSync(src, 'utf8'))
      out[i + 1] = dst
    } else if (flag === '--mcp-config') {
      const idx = valuesOf(out, i)
      const keep = []
      for (const j of idx) {
        const conf = JSON.parse(fs.readFileSync(out[j], 'utf8'))
        const servers = {}
        for (const [name, srv] of Object.entries(conf.mcpServers ?? {})) {
          if (name === 'node-skills') servers[name] = { command: node, args: [at.relay, 'mcp', 'skills'] }
          else dropped.push(`mcp ${name}`)
        }
        if (!Object.keys(servers).length) continue
        const dst = path.join(sessionDir, path.basename(out[j]))
        fs.writeFileSync(dst, JSON.stringify({ mcpServers: servers }, null, 2))
        keep.push(dst)
      }
      out.splice(i, idx.length + 1, ...(keep.length ? ['--mcp-config', ...keep] : []))
      if (!keep.length) i--
    } else if (typeof flag === 'string' && flag.includes('element-github-push.mjs')) {
      out[i] = flag.replace(/node "[^"]*element-github-push\.mjs" [a-z0-9-]+/g, `node ${at.relay} github-push`)
    }
  }
  const given = {}
  for (const k of KEEP_ENV) if (env[k]) given[k] = env[k]
  given.FRACTERA_HOOK_KEY = key
  given.FRACTERA_CORE_PORT = String(port)
  const unitTag = unit ?? (mode === 'work' ? 'work' : 'agent')
  if (!/^[a-z]{1,12}$/.test(unitTag)) throw new Error(`a unit's name is 1-12 small letters, not «${unitTag}»`)
  if (inside !== null && !/^[A-Za-z0-9._-]{1,60}$/.test(inside)) throw new Error(`a folder of the element's own, not «${inside}»`)
  let program = []
  if (task !== null) {
    const file = path.join(sessionDir, `task-${unitTag}.txt`)
    fs.writeFileSync(file, task)
    program = ['/bin/bash', '-c', FROM_FILE, file]
  }
  const [sudo, ...pre] = opts.prefix || ['/usr/bin/sudo', '-n']
  const helper = opts.helper || wall.HELPER
  const kv = Object.entries(given).map(([k, v]) => `${k}=${v}`)
  const claude = opts.claude || '/usr/local/lib/fractera/bin/claude'
  return {
    cmd: sudo,
    args: [...pre, helper, 'agent', id, '--unit', unitTag, ...(inside ? ['--in', inside] : []), ...kv, '--', ...program, claude, ...out],
    // node-pty needs an environment for sudo itself; the element never sees it (the helper starts from an empty one). TERM is the one name
    // sudo lets through: `dumb` for a headless run — its stream is read by a program, nothing may paint it
    env: { PATH: '/usr/local/bin:/usr/bin:/bin', TERM: task === null ? 'xterm-256color' : 'dumb' },
    unitTag,
    dropped,
    stop: () => execFile(sudo, [...pre, helper, 'unit-stop', id, '--unit', unitTag], () => {}),
  }
}

// ✗ fractera.ai, 2026-12-22: the sign-in opened in Telegram and then on the panel's page, both under the ONE name `shell` — the second start
// stopped the first, the dying first stopped the second by that name, systemd-run hung on the dead unit and held the name, and every next
// sign-in gave no link until the core restarted. So every start has a name of its own and its `stop` reaches only itself; two doors (or two
// tabs) stand side by side. Letters only, twelve at most — what the server's helper takes, so no server needs a new helper for this.
const shellUnit = () => `shell${Array.from(randomBytes(7), (b) => String.fromCharCode(97 + (b % 26))).join('')}`

/** The element's login shell (`claude auth login` into its own Claude folder) as fe-<id>, in a unit of its own for every start. */
function walledShell({ root, id, home, opts = {} }) {
  const wall = require(path.join(root, 'lib', 'hosting', 'element-wall.cjs'))
  const [sudo, ...pre] = opts.prefix || ['/usr/bin/sudo', '-n']
  const helper = opts.helper || wall.HELPER
  const unit = shellUnit()
  return {
    cmd: sudo,
    unitTag: unit,
    args: [...pre, helper, 'agent', id, '--unit', unit, ...(home ? [`CLAUDE_CONFIG_DIR=${home}`] : []), '--', '/bin/bash', '-l'],
    env: { PATH: '/usr/local/bin:/usr/bin:/bin', TERM: 'xterm-256color' },
    stop: () => execFile(sudo, [...pre, helper, 'unit-stop', id, '--unit', unit], () => {}),
  }
}

module.exports = { walledAt, walledLaunch, walledShell, KEEP_ENV }
