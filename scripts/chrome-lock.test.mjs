// The lock of the person's Chrome (core step 1012, part 1): lib/agent-kit/chrome-lock.cjs — who has no tools, who asks the switch, every
// failure of the check refuses, the fence, the page of a stop. Each rule with the case where it must NOT act.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const req = createRequire(import.meta.url)
const lock = req(join(ROOT, 'lib', 'agent-kit', 'chrome-lock.cjs'))
const relay = req(join(ROOT, 'lib', 'agent-kit', 'hook-relay-run.cjs'))
const tmp = mkdtempSync(join(tmpdir(), 'chrome-lock-'))
let passed = 0
const t = async (name, fn) => { try { await fn(); passed += 1; console.log(`  ✓ ${name}`) } catch (e) { process.exitCode = 1; console.log(`  ✗ ${name}\n    ${String(e.message).split('\n').join('\n    ')}`) } }

// a node of its own with the lock's own files; the switch lives in a small server here
const node = (name, services) => {
  const root = join(tmp, name)
  for (const f of ['lib/agent-kit/chrome-lock.cjs', 'lib/node/element-call-key.cjs', 'lib/element-key.cjs', 'lib/web4-items/element-app.cjs']) { mkdirSync(dirname(join(root, f)), { recursive: true }); cpSync(join(ROOT, f), join(root, f)) }
  mkdirSync(join(root, 'WEB4-ITEMS-REGISTRY'), { recursive: true })
  writeFileSync(join(root, 'WEB4-ITEMS-REGISTRY', 'web4-items.json'), typeof services === 'string' ? services : JSON.stringify({ services }))
  writeFileSync(join(root, '.env.local'), 'DATA_SECRET=test-secret\nSETTINGS_SECRET=node-secret\n')
  return root
}
let face = { gate: { my: { on: true } }, status: 200, hang: false, journal: 200 }, kept = [], keys = []
const server = createServer((rq, rs) => {
  if (face.hang) return
  keys.push(rq.headers['x-node-key'])
  let b = ''; rq.on('data', (d) => { b += d }); rq.on('end', () => {
    const say = (code, v) => { rs.writeHead(code, { 'content-type': 'application/json' }); rs.end(typeof v === 'string' ? v : JSON.stringify(v)) }
    if (rq.url === '/api/gate') return say(face.status, face.gate)
    if (rq.url === '/api/journal') { if (face.journal === 200) kept.push(JSON.parse(b)); return say(face.journal, {}) }
    const stop = { '/api/stops/a1': { state: 'open', page: 'https://shop.example/login?t=1' }, '/api/stops/a2': { state: 'closed', page: 'https://shop.example/' }, '/api/stops/a3': { state: 'open' } }[rq.url]
    return stop ? say(200, stop) : say(404, {})
  })
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const port = server.address().port
const browser = { id: 'brows', kind: 'user', app: 'project', port, provides: ['browser', 'browser-gate'] }
const hq = { id: 'hq', kind: 'user', app: 'project', port: 1, provides: ['day'] }
const [root, bare, broken] = [node('with', [hq, browser]), node('bare', [hq, { ...browser, provides: ['browser'] }]), node('broken', '{ "services": [')]
const env = { ...process.env }; delete env.DATA_SECRET; delete env.SETTINGS_SECRET
const run = (where, mode, input, tail = '') => new Promise((done) => {
  const at = Date.now(), p = spawn(`"${process.execPath}" "${join(where, 'lib', 'agent-kit', 'chrome-lock.cjs')}" ${mode}${tail}`, { shell: true, env, stdio: ['pipe', 'ignore', 'pipe'] })
  let err = ''; p.stderr.on('data', (d) => { err += d }); p.on('close', (code) => done({ code, err, ms: Date.now() - at }))
  p.stdin.on('error', () => {}); if (input !== null) p.stdin.end(typeof input === 'string' ? input : JSON.stringify(input))
})
const visit = { tool_name: 'mcp__claude-in-chrome__navigate', tool_input: { url: 'https://github.com/settings?token=abc' } }

await t('an element starts with no Chrome tool; the main agent keeps its own; a node with no switch — as before; an unreadable registry locks', () => {
  assert.deepEqual(lock.sessionLock('hq', { root }), { deny: ['mcp__claude-in-chrome__*'], args: ['--no-chrome'] })
  assert.deepEqual(lock.sessionLock('hq', { root, flagKnown: false }).args, [], 'an old Claude Code gets the rule alone: an unknown flag starts no session')
  assert.equal(lock.sessionLock('build', { root }), null)
  assert.equal(lock.sessionLock('hq', { root: bare }), null)
  assert.ok(lock.sessionLock('hq', { root: broken }))
})
await t('the main agent: «разрешено» lets the call through and it stands in the journal — the host, never the address', async () => {
  const r = await run(root, 'main', visit, ' || exit 2')
  assert.equal(r.code, 0, r.err)
  assert.deepEqual(kept, [{ from: 'build', tool: 'navigate', site: 'github.com', decision: 'allowed' }])
  assert.ok(keys.every((k) => k?.startsWith('brows.')), 'its own key, never the node key')
})
await t('the main agent: «запрещено» refuses with the reason and is written down', async () => {
  kept = []; face.gate = { my: { on: false } }
  const r = await run(root, 'main', visit, ' || exit 2')
  assert.equal(r.code, 2); assert.match(r.err, /запрещено/); assert.equal(kept[0].decision, 'refused')
})
await t('every doubt refuses: a strange answer, an error, a lost journal, silence, a hung «Браузер», a broken registry, a broken input, a missing file', async () => {
  const cases = []
  for (const [name, f] of [['a strange answer', { gate: { my: { on: 'yes' } } }], ['no answer in JSON', { gate: 'oops' }], ['an error', { status: 500 }], ['no journal', { journal: 500 }]]) {
    face = { gate: { my: { on: true } }, status: 200, hang: false, journal: 200, ...f }
    cases.push([name, await run(root, 'main', visit, ' || exit 2')])
  }
  face = { gate: { my: { on: true } }, status: 200, hang: true, journal: 200 }
  const hung = await run(root, 'main', visit, ' || exit 2')
  assert.ok(hung.ms < 6000, `its own deadline: ${hung.ms} ms`)
  face.hang = false
  const gone = node('gone', [{ ...browser, port: 9 }])
  rmSync(join(node('half', [browser]), 'lib', 'node'), { recursive: true })
  const all = await Promise.all([run(gone, 'main', visit), run(broken, 'main', visit), run(root, 'main', 'not json'), run(join(tmp, 'half'), 'main', visit), run(join(tmp, 'nowhere'), 'main', visit, ' || exit 2'), run(root, 'main', null, ' || exit 2')])
  cases.push(['hung', hung], ...all.map((r, i) => [['silence', 'broken registry', 'broken input', 'half of the files', 'missing file', 'input never ends'][i], r]))
  for (const [name, r] of cases) assert.equal(r.code, 2, `${name}: ${r.code}`)
})
await t('negative: a node with no switch asks nobody and lets the main agent work', async () => {
  kept = []
  assert.equal((await run(bare, 'main', visit, ' || exit 2')).code, 0); assert.equal(kept.length, 0)
})
await t('the settings of the core call the check before every Chrome tool, closed when it fails', () => {
  const g = JSON.parse(readFileSync(join(ROOT, '.claude', 'settings.json'), 'utf8')).hooks.PreToolUse.find((h) => new RegExp(`^(?:${h.matcher})$`).test(visit.tool_name))
  assert.match(g.hooks[0].command, /chrome-lock\.cjs" main \|\| exit 2$/)
  assert.ok(g.hooks[0].timeout * 1000 > lock.DEADLINE_MS + 2000)
})
await t('the fence: the ways round are caught where a command stands', () => {
  for (const c of ['claude --chrome -p x', 'cd /tmp && /Users/a/.local/bin/claude -p x --chrome', 'A=1 claude --model haiku --chrome', "osascript -e 'tell application \"Google Chrome\" to activate'", 'open -a "Google Chrome" https://a.b', 'open -na Google\\ Chrome', '"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --remote-debugging-port=9222', 'cp -r ~/Library/Application\\ Support/Google/Chrome/Default /tmp', 'ls "$HOME/Library/Application Support/Google/Chrome"']) assert.ok(lock.wayRound(c), c)
})
await t('negative: the work of an agent passes — a search for these words, a commit about them, the node\'s own commands, another app', () => {
  for (const c of ['grep -rn "claude --chrome" lib', 'git commit -m "the fence stops osascript of Google Chrome"', 'npm run browser -- focus github.com', 'npm run eyes -- https://a.b', 'open report.pdf', 'claude --no-chrome -p x', 'rg -- --remote-debugging-port lib', 'osascript -e "beep"', '', null]) assert.equal(lock.wayRound(c), null, String(c))
})
await t('the fence as a hook: refuses with the way, and its own failure stops nobody; on a server it crosses the wall by its name', async () => {
  const bad = { tool_input: { command: 'claude --chrome' } }
  const [a, b, c] = await Promise.all([run(root, 'fence', bad), run(root, 'fence', 'not json'), run(root, 'fence', { tool_input: { command: 'ls' } })])
  assert.equal(a.code, 2); assert.match(a.err, /«Браузер»/); assert.equal(b.code, 0); assert.equal(c.code, 0)
  assert.equal(lock.fenceHook(bare), null)
  const twin = relay.relayOne({ type: 'command', command: '/usr/bin/node', args: [join(ROOT, 'lib', 'agent-kit', 'chrome-lock.cjs'), 'fence'], timeout: 5 }, { node: '/usr/bin/node', relay: '/x/relay.cjs' })
  assert.ok(twin.args.includes('chrome-fence'))
  assert.deepEqual(relay.planOf(ROOT, 'chrome-fence', 'shop1', 'main').args, ['fence'], 'an element never runs the main agent\'s check')
})
await t('the page of a stop comes from «Браузер»: open — its page; closed, unknown, pageless, a strange number, no «Браузер» — no page', async () => {
  assert.deepEqual(await lock.stopPage('a1', { root }), { ok: true, status: 200, page: 'https://shop.example/login?t=1' })
  const no = async (stop, r = root) => (await lock.stopPage(stop, { root: r })).status
  assert.deepEqual(await Promise.all([no('a2'), no('zz'), no('a3'), no('../gate'), no('a1', bare), no('a1', join(tmp, 'gone'))]), [410, 404, 409, 400, 404, 502])
})
await t('where a tab stands is told without the address\'s query, fragment or name', () => {
  const b = req(join(ROOT, 'lib', 'node', 'browser.cjs'))
  assert.equal(b.bareUrl('https://me:pw@a.b/in/ok?code=1#t'), 'https://a.b/in/ok')
  assert.equal(b.bareUrl('chrome://newtab/x?y'), 'chrome://newtab/x'); assert.equal(b.bareUrl('about:blank'), null)
})
await t('a worktree of the workshop belongs to its node', () => {
  assert.equal(lock.nodeRoot('/n/data/workshop/core-1'), '/n'); assert.equal(lock.nodeRoot('/n'), '/n')
})
server.closeAllConnections?.(); server.close(); rmSync(tmp, { recursive: true, force: true })
console.log(process.exitCode ? `===CHROME_LOCK_TEST_FAILED=== ${passed} passed` : `===CHROME_LOCK_TEST_OK=== ${passed} passed`)
