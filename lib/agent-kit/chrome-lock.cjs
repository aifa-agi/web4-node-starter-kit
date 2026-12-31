'use strict'
// THE LOCK OF THE PERSON'S CHROME (core step 1012, part 1). Roma, 2026-12-25, Telegram 4552: a switch he moves himself, held by code —
// «запрещено» until he moves it. The switch, the journal and the consents live in the element that gives the word `browser-gate` in its
// passport («Браузер»); the core keeps no copy. Three walls, one file:
//   1. an element's session (its face, a matter's run, their subagents and continued conversations) has no Chrome tool at all —
//      `sessionLock`, joined to every start by the bridge's `agentArgs`; it asks «Браузер» for the browser instead;
//   2. the main agent keeps its hands for the node's own chores: before every Chrome call the hook asks the switch and writes the call into
//      the journal of «Браузер» (`main` — `node lib/agent-kit/chrome-lock.cjs main || exit 2` in the core's .claude/settings.json);
//   3. a fence on the terminal (`fence`): the words of a command that would go round the lock. It catches a mistake, never an intent.
// 🔒 Measured 2026-12-25 (Claude Code 2.1.358): a hook that throws, is missing or hangs past its timeout lets the call PASS; only exit 2
// refuses. So `main` has its own deadline far below the hook's, answers 2 to every doubt, its line ends with `|| exit 2`, and `onFailure: "block"` stands beside it
// (Claude Code 2.1.295 and later; found by the agent of «Браузер»). The fence
// answers 0 to its own failure: a broken fence must not stop every agent of the node.
// 🔒 A node with no such element has no switch to ask: nothing changes there — its agents work in Chrome as before.
const fs = require('node:fs')
const path = require('node:path')

const WORD = 'browser-gate'
const TOOLS = 'mcp__claude-in-chrome__*'
const DEADLINE_MS = 1500

/** The node this file serves: a worktree of the workshop belongs to the node it stands in. */
function nodeRoot(dir = path.resolve(__dirname, '..', '..')) {
  const at = dir.replace(/\\/g, '/').indexOf('/data/workshop/')
  return at > 0 ? dir.slice(0, at) : dir
}

/** The element that keeps the switch: its id, null — none on this node. Throws when the registry cannot be read: a doubt is never «none». */
function keeper(root = nodeRoot()) {
  const reg = JSON.parse(fs.readFileSync(path.join(root, 'WEB4-ITEMS-REGISTRY', 'web4-items.json'), 'utf8'))
  if (!Array.isArray(reg.services)) throw new Error('the registry has no list of elements')
  return require('../node/element-call-key.cjs').whoGives(WORD, { root })
}

/** May `element` bring a tab forward by its exact address where a switch is kept (1043-R5)? Only the one that opens pages in the person's Chrome
 * for the node (it gives `chrome-open`): it names the page it has just opened, and learns no more than «found». An unreadable registry — no. */
function opensChrome(element, root = nodeRoot()) {
  try { return Boolean(element) && require('../node/element-call-key.cjs').whoGives('chrome-open', { root }) === element } catch { return false }
}

/** What a session of `element` starts with: the deny rule and the flag, or null (the main agent; a node with no switch). An unreadable
 * registry locks: the element asks for the browser instead of taking it. */
function sessionLock(element, { root = nodeRoot(), flagKnown = true } = {}) {
  if (!element || element === 'build') return null
  try { if (!keeper(root)) return null } catch { /* unreadable — locked */ }
  return { deny: [TOOLS], args: flagKnown ? ['--no-chrome'] : [] }
}

/** The site of a call, for the journal: a host, never an address. */
function siteOf(input) {
  const url = typeof input?.url === 'string' ? input.url.trim() : ''
  if (!url) return null
  try { return new URL(/^[a-z][a-z0-9+.-]*:/i.test(url) ? url : `https://${url}`).host || null } catch { return null }
}

const REFUSED = {
  off: 'The person keeps «Мой браузер» on «запрещено»: their Chrome is closed for you. Do not look for another way in. Say it in one line and offer the switch — the page of «Браузер», «Работа в браузере»; only the person moves it.',
  own: 'This is a page of «Браузер» itself: the switch there is moved by the person alone. Open to you is only its practice page, /<lang>/try.',
  silent: 'The element «Браузер» does not answer, so nobody can say whether the person allows their Chrome: the call is refused. Look at it with `npm run where`; do not look for another way in.',
}

/** The address a call opens, or null; `browser_batch` holds calls of its own. */
const opened = (call) => [call, ...(Array.isArray(call?.tool_input?.actions) ? call.tool_input.actions.map((a) => ({ tool_input: a?.input })) : [])]
  .map((c) => (typeof c?.tool_input?.url === 'string' ? c.tool_input.url.trim() : '')).filter(Boolean)

/** Is it a page of «Браузер» itself? There stands the person's switch: only the practice page `/<lang>/try` is open to an agent. */
function ownPage(url, entry, site) {
  let u
  try { u = new URL(/^[a-z][a-z0-9+.-]*:/i.test(url) && !/^localhost:/i.test(url) ? url : `https://${url}`) } catch { return false }
  const here = ['localhost', '127.0.0.1', '[::1]'].includes(u.hostname) && Number(u.port) === Number(entry.port)
  const there = site ? u.hostname === new URL(site).hostname : false
  return (here || there) && !/^\/[a-z]{2}\/try\/?$/.test(u.pathname)
}

/** May the main agent make this call? `{ allow, reason }`; every doubt is a refusal. «Браузер» answers and writes its journal in one call. */
async function mainMay(call, { root = nodeRoot(), get = fetch, deadline = DEADLINE_MS } = {}) {
  try {
    const id = keeper(root)
    if (!id) return { allow: true, reason: null }
    const { entryOf, keyFor } = require('../node/element-call-key.cjs')
    const entry = entryOf(id, { root })
    const site = require('../node/tg-menu.cjs').elementSite(root, id)
    if (opened(call).some((url) => ownPage(url, entry, site))) return { allow: false, reason: REFUSED.own }
    const tool = String(call?.tool_name ?? '').replace(/^mcp__claude-in-chrome__/, '')
    const q = new URLSearchParams({ who: 'main', tool, site: opened(call).map((url) => siteOf({ url })).filter(Boolean)[0] ?? '' })
    const r = await get(`http://127.0.0.1:${entry.port}/api/gate?${q}`, { headers: { 'X-Node-Key': keyFor(id, { root }) }, signal: AbortSignal.timeout(deadline), redirect: 'error' })
    if (!r.ok) return { allow: false, reason: REFUSED.silent }
    const said = await r.json()
    if (said?.allow === true) return { allow: true, reason: null }
    return { allow: false, reason: said?.allow === false ? REFUSED.off : REFUSED.silent }
  } catch { return { allow: false, reason: REFUSED.silent } }
}

/** The page of an open stop of «Браузер», by its number: `{ ok, page }`, or why not. The core opens nothing an element names itself. */
async function stopPage(stop, { root = nodeRoot(), get = fetch, deadline = DEADLINE_MS } = {}) {
  if (!/^[a-z0-9]{1,10}$/i.test(String(stop ?? ''))) return { ok: false, status: 400, reason: 'stop: the number of a stop of «Браузер»' }
  try {
    const id = keeper(root)
    if (!id) return { ok: false, status: 404, reason: 'no «Браузер» on this node' }
    const { entryOf, keyFor } = require('../node/element-call-key.cjs')
    const r = await get(`http://127.0.0.1:${entryOf(id, { root }).port}/api/stops/${stop}`, { headers: { 'X-Node-Key': keyFor(id, { root }) }, signal: AbortSignal.timeout(deadline), redirect: 'error' })
    if (r.status === 404) return { ok: false, status: 404, reason: 'no such stop' }
    if (!r.ok) return { ok: false, status: 502, reason: '«Браузер» does not answer' }
    const s = await r.json()
    if (s?.state === 'closed') return { ok: false, status: 410, reason: 'the stop is closed' }
    return typeof s?.page === 'string' ? { ok: true, status: 200, page: s.page } : { ok: false, status: 409, reason: 'the stop has no page' }
  } catch { return { ok: false, status: 502, reason: '«Браузер» does not answer' } }
}

// The ways round, by the words of a command. `npm run browser` and `npm run eyes` stay: the first shows a page and presses nothing, the
// second is a clean browser of the node.
// Only where a command stands: a search for these words, a commit message or a text about them passes.
const AT = String.raw`(?:^|[;&|(\n\x60])\s*(?:(?:\w+=\S*|exec|nohup|command|env|sudo|time)\s+)*(?:[^\s;&|]*\/)?`
const CHROME = String.raw`google[\s\\]*chrome|chrome\.app|chromium`
const ROUND = [
  [new RegExp(String.raw`${AT}claude\b[^|;&\n]*\s--chrome\b`), 'a Claude run with the person\'s Chrome'],
  [new RegExp(String.raw`${AT}osascript\b[\s\S]*(?:${CHROME})`, 'i'), 'a script that drives Chrome'],
  [new RegExp(String.raw`${AT}open\s[^;&|\n]*(?:${CHROME})`, 'i'), 'opening the person\'s Chrome'],
  [new RegExp(String.raw`(?:${CHROME})[^|;&\n]*\s--remote-debugging-(?:port|pipe)\b`, 'i'), 'a debugging port of Chrome'],
  [/Application[\s\\]+Support\/(?:Google\/Chrome|Chromium)\b|\.config\/(?:google-chrome|chromium)\b|Google\\+Chrome\\+User Data/i, 'the folder of Chrome\'s profiles'],
]
/** The way round this command takes, or null. */
function wayRound(command) {
  const s = String(command ?? '')
  return ROUND.find(([re]) => re.test(s))?.[1] ?? null
}

const fenceText = (what) => `Refused by the node: ${what}. The person's browser is reached only through the element «Браузер», under their own switch. Ask it for the work; to show the person a page use npm run browser.`

/** The fence as a hook of one session; null — no such element here. */
function fenceHook(root = nodeRoot()) {
  try { if (!keeper(root)) return null } catch { return null }
  const file = path.join(root, 'lib', 'agent-kit', 'chrome-lock.cjs').replace(/\\/g, '/')
  return { matcher: 'Bash|PowerShell', hooks: [{ type: 'command', command: process.execPath, args: [file, 'fence'], timeout: 5 }] }
}

module.exports = { WORD, TOOLS, DEADLINE_MS, nodeRoot, keeper, opensChrome, sessionLock, siteOf, mainMay, ownPage, stopPage, wayRound, fenceHook, REFUSED }

if (require.main === module) {
  const mode = process.argv[2]
  const refuse = (text) => { fs.writeSync(2, `${text}\n`); process.exit(2) }
  if (mode === 'main') setTimeout(() => refuse(REFUSED.silent), DEADLINE_MS + 500) // whatever hangs, stdin too
  let input = ''
  process.stdin.on('data', (d) => { input += d })
  process.stdin.on('end', async () => {
    if (mode === 'fence') {
      let what = null
      try { what = wayRound(JSON.parse(input)?.tool_input?.command) } catch { /* its own failure lets the command go */ }
      if (what) refuse(fenceText(what))
      process.exit(0)
    }
    try {
      const r = await mainMay(JSON.parse(input))
      if (!r.allow) refuse(r.reason)
    } catch { refuse(REFUSED.silent) }
    process.exit(0)
  })
}
