// The lock of the person's Chrome (core step 1012, part 1): lib/agent-kit/chrome-lock.cjs — who has no tools, who asks the switch, every
// failure of the check refuses, the fence, the page of a stop. Each rule with the case where it must NOT act.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { createPublicKey, verify } from 'node:crypto'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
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
  for (const f of ['lib/agent-kit/chrome-lock.cjs', 'lib/node', 'lib/domain', 'lib/web4-items', 'lib/element-key.cjs']) cpSync(join(ROOT, f), join(root, f), { recursive: true })
  mkdirSync(join(root, 'WEB4-ITEMS-REGISTRY'), { recursive: true })
  writeFileSync(join(root, 'WEB4-ITEMS-REGISTRY', 'web4-items.json'), typeof services === 'string' ? services : JSON.stringify({ services }))
  writeFileSync(join(root, '.env.local'), 'DATA_SECRET=test-secret\nSETTINGS_SECRET=node-secret\n')
  return root
}
// as «Браузер» answers: `allow` is true only with the line of the journal on its disk
const OPEN = { gate: { allow: true, reason: null, rev: 3 }, status: 200, hang: false }
let face = OPEN, asked = [], keys = []
const server = createServer((rq, rs) => {
  if (face.hang) return
  keys.push(rq.headers['x-node-key'])
  let b = ''; rq.on('data', (d) => { b += d }); rq.on('end', () => {
    const say = (code, v) => { rs.writeHead(code, { 'content-type': 'application/json' }); rs.end(typeof v === 'string' ? v : JSON.stringify(v)) }
    if (rq.url.startsWith('/api/gate?')) { asked.push(Object.fromEntries(new URL(rq.url, 'http://x').searchParams)); return say(face.status, face.gate) }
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
await t('the main agent: «разрешено» lets the call through; asked are the tool and the host, never the address', async () => {
  const r = await run(root, 'main', visit, ' || exit 2')
  assert.equal(r.code, 0, r.err)
  assert.deepEqual(asked, [{ who: 'main', tool: 'navigate', site: 'github.com' }])
  assert.ok(keys.every((k) => k?.startsWith('brows.')), 'its own key, never the node key')
})
await t('the main agent: «запрещено» refuses with the reason', async () => {
  face = { ...OPEN, gate: { allow: false, reason: 'off', rev: 4 } }
  const r = await run(root, 'main', visit, ' || exit 2')
  assert.equal(r.code, 2); assert.match(r.err, /запрещено/)
})
await t('every doubt refuses: a strange answer, an error, silence, a hung «Браузер», a broken registry, a broken input, a missing file', async () => {
  const cases = []
  for (const [name, f] of [['a strange answer', { gate: { allow: 'yes' } }], ['an empty answer', { gate: {} }], ['no answer in JSON', { gate: 'oops' }], ['an error', { status: 500 }]]) {
    face = { ...OPEN, ...f }
    cases.push([name, await run(root, 'main', visit, ' || exit 2')])
  }
  face = { ...OPEN, hang: true }
  const hung = await run(root, 'main', visit, ' || exit 2')
  assert.ok(hung.ms < 6000, `its own deadline: ${hung.ms} ms`)
  face = OPEN
  const gone = node('gone', [{ ...browser, port: 9 }])
  rmSync(join(node('half', [browser]), 'lib', 'node'), { recursive: true })
  const all = await Promise.all([run(gone, 'main', visit), run(broken, 'main', visit), run(root, 'main', 'not json'), run(join(tmp, 'half'), 'main', visit), run(join(tmp, 'nowhere'), 'main', visit, ' || exit 2'), run(root, 'main', null, ' || exit 2')])
  cases.push(['hung', hung], ...all.map((r, i) => [['silence', 'broken registry', 'broken input', 'half of the files', 'missing file', 'input never ends'][i], r]))
  for (const [name, r] of cases) assert.equal(r.code, 2, `${name}: ${r.code}`)
})
await t('negative: a node with no switch asks nobody and lets the main agent work', async () => {
  asked = []
  assert.equal((await run(bare, 'main', visit, ' || exit 2')).code, 0); assert.equal(asked.length, 0)
})
await t('the settings of the core call the check before every Chrome tool, closed when it fails', () => {
  const g = JSON.parse(readFileSync(join(ROOT, '.claude', 'settings.json'), 'utf8')).hooks.PreToolUse.find((h) => new RegExp(`^(?:${h.matcher})$`).test(visit.tool_name))
  assert.match(g.hooks[0].command, /chrome-lock\.cjs" main \|\| exit 2$/)
  assert.equal(g.hooks[0].onFailure, 'block')
  assert.ok(g.hooks[0].timeout * 1000 > lock.DEADLINE_MS + 2000)
})
await t('the pages of «Браузер» itself are closed to the main agent even on «разрешено», in a batch too; its practice page is open', async () => {
  const go = (url) => run(root, 'main', { tool_name: 'mcp__claude-in-chrome__navigate', tool_input: { url } })
  const batch = { tool_name: 'mcp__claude-in-chrome__browser_batch', tool_input: { actions: [{ name: 'navigate', input: { url: `localhost:${port}/ru/admin/browser/work` } }] } }
  const [own, local, inBatch, tryIt, other] = await Promise.all([go(`http://127.0.0.1:${port}/ru/admin/browser/work`), go(`localhost:${port}/api/gate`), run(root, 'main', batch), go(`http://localhost:${port}/ru/try?c=1`), go('http://localhost:1/ru')])
  assert.deepEqual([own.code, local.code, inBatch.code, tryIt.code, other.code], [2, 2, 2, 0, 0]); assert.match(own.err, /the person alone/)
  const e = { port }
  assert.ok(lock.ownPage('browser.my.site/ru/admin', e, 'https://browser.my.site')); assert.ok(!lock.ownPage('https://browser.other.site/', e, 'https://browser.my.site')); assert.ok(lock.ownPage('https://browser.my.site/ru/try/../admin/browser/work', e, 'https://browser.my.site'))
})
await t('the owner\'s entry: the public half proves it, for one element and one minute; a changed letter, another key — no', () => {
  const press = req(join(ROOT, 'lib', 'node', 'owner-press.cjs'))
  const key = (r) => createPublicKey({ key: Buffer.from(press.publicKey(r), 'base64'), format: 'der', type: 'spki' })
  const token = press.enter(root, 'brows', 1000), [body, sign] = token.split('.')
  const said = JSON.parse(Buffer.from(body, 'base64url'))
  assert.deepEqual([said.who, said.do, said.to, said.exp], ['owner', 'enter', 'brows', 61000])
  assert.notEqual(said.nonce, JSON.parse(Buffer.from(press.enter(root, 'brows').split('.')[0], 'base64url')).nonce)
  assert.ok(verify(null, Buffer.from(body), key(root), Buffer.from(sign, 'base64url')))
  assert.ok(!verify(null, Buffer.from(`${body}A`), key(root), Buffer.from(sign, 'base64url')))
  assert.ok(!verify(null, Buffer.from(body), key(bare), Buffer.from(sign, 'base64url')), 'another node\'s key')
  assert.equal(statSync(press.fileOf(root)).mode & 0o077, process.platform === 'win32' ? statSync(press.fileOf(root)).mode & 0o077 : 0)
  assert.equal(press.browserPage(bare, 'ru'), null, 'no «Браузер» — no entry')
})
await t('the Pult: «Работа в браузере» stands only at «Браузер», and only a press signed by Telegram within the hour gets the entry', () => {
  const page = req(join(ROOT, 'lib', 'node', 'tg-app', 'page.cjs')).html('ru'), route = readFileSync(join(ROOT, 'app', 'api', 'node', 'tg-app', 'route.ts'), 'utf8')
  assert.ok(page.includes('if(e.browser&&e.site){') && page.includes('Работа в браузере'))
  const act = route.slice(route.indexOf('if (action === "browser")')); assert.ok(act.indexOf('maxAgeS: 3600') < act.indexOf('ownerPress.browserPage('))
  assert.ok(route.indexOf('if (action === "browser")') > route.indexOf('if (!signed.ok)'))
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
await t('a press from the Personal HQ: signed for its bot\'s launch by the owner alone; a stranger, a forged, an old launch, another element — refused', () => {
  const press = req(join(ROOT, 'lib', 'node', 'owner-press.cjs')), app = req(join(ROOT, 'lib', 'node', 'telegram-webapp.cjs')), NOW = 1_800_000_000_000
  const home = node('press-home', [{ id: 'brows', kind: 'user', folder: 'b', port: 1, card: { provides: ['browser-gate'] }, provides: ['browser-gate'] }, { id: 'hq1', kind: 'user', folder: 'h', port: 2 }, { id: 'other', kind: 'user', folder: 'o', port: 3 }])
  const asks = req(join(ROOT, 'lib', 'node', 'person-asks-telegram.cjs'))
  const bot = (id, token, allowFrom) => { const d = join(home, 'data', 'services', id, 'channel', 'telegram'); mkdirSync(d, { recursive: true }); writeFileSync(join(d, '.env'), `TELEGRAM_BOT_TOKEN=${token}\n`); writeFileSync(join(d, 'access.json'), JSON.stringify({ allowFrom })) }
  bot('build', '1:main', ['7']); bot('hq1', '2:hq', ['7', '8']); bot('other', '3:other', ['7'])
  assert.ok(asks.bot(home, 'hq1'), 'the stand holds the bots where the node looks for them')
  mkdirSync(join(home, 'data', 'main-agent'), { recursive: true }); writeFileSync(join(home, 'data', 'main-agent', 'hq.json'), JSON.stringify({ id: 'hq1' }))
  const launch = (id, token, at = NOW) => { const f = { auth_date: String(at / 1000), user: JSON.stringify({ id }) }; return new URLSearchParams({ ...f, hash: app.sign(f, token) }).toString() }
  const ok = press.pressFrom(home, 'hq1', launch(7, '2:hq'), NOW)
  assert.equal(ok.ok, true, ok.reason)
  const [body, sign] = ok.token.split('.'), { exp, nonce, ...said } = JSON.parse(Buffer.from(body, 'base64url'))
  assert.deepEqual([said, exp], [{ who: 'owner', do: 'press', to: 'brows', via: 'hq1' }, NOW + press.TTL_MS]); assert.ok(nonce)
  assert.ok(verify(null, Buffer.from(body), createPublicKey({ key: Buffer.from(press.publicKey(home), 'base64'), format: 'der', type: 'spki' }), Buffer.from(sign, 'base64url')))
  const why = (via, init, now = NOW) => press.pressFrom(home, via, init, now).reason
  assert.deepEqual([why('hq1', launch(8, '2:hq')), why('hq1', launch(9, '2:hq')), why('hq1', launch(7, '1:main')), why('hq1', ''), why('hq1', launch(7, '2:hq'), NOW + 25 * 3600e3), why('other', launch(7, '3:other')), why(null, launch(7, '2:hq'))],
    ['not-owner', 'not-allowed', 'forged', 'no-data', 'stale', 'not-hq', 'not-hq'])
})
await t('a press names its act (1043-S): `what` is inside the signature; another form of it is refused, never dropped', () => {
  const press = req(join(ROOT, 'lib', 'node', 'owner-press.cjs')), app = req(join(ROOT, 'lib', 'node', 'telegram-webapp.cjs')), NOW = 1_800_000_000_000
  const home = join(tmp, 'press-home'), f = { auth_date: String(NOW / 1000), user: JSON.stringify({ id: 7 }) }
  const init = new URLSearchParams({ ...f, hash: app.sign(f, '2:hq') }).toString(), what = 'ab'.repeat(32)
  const r = press.pressFrom(home, 'hq1', init, NOW, what)
  assert.equal(r.ok, true, r.reason)
  assert.equal(JSON.parse(Buffer.from(r.token.split('.')[0], 'base64url')).what, what)
  for (const bad of ['', 'send', what.toUpperCase(), `${what}0`, null, 7, { what }]) assert.equal(press.pressFrom(home, 'hq1', init, NOW, bad).reason, 'bad-what')
})
await t('a tab is brought forward for the one element that opens pages in the person\'s Chrome (1043-R5), for nobody else', () => {
  const home = node('front-home', [{ id: 'brows', kind: 'core', folder: 'b', port: 1, provides: ['browser-gate'] }, { id: 'road', kind: 'user', folder: 'r', port: 2, provides: ['chrome-list', 'chrome-open'] }, { id: 'hq1', kind: 'user', folder: 'h', port: 3 }])
  assert.deepEqual(['road', 'hq1', 'brows', 'gone', '', null].map((id) => lock.opensChrome(id, home)), [true, false, false, false, false, false])
  assert.equal(lock.opensChrome('road', join(tmp, 'no-such-node')), false)
})
await t('a worktree of the workshop belongs to its node', () => {
  assert.equal(lock.nodeRoot('/n/data/workshop/core-1'), '/n'); assert.equal(lock.nodeRoot('/n'), '/n')
})
server.closeAllConnections?.(); server.close(); rmSync(tmp, { recursive: true, force: true })
console.log(process.exitCode ? `===CHROME_LOCK_TEST_FAILED=== ${passed} passed` : `===CHROME_LOCK_TEST_OK=== ${passed} passed`)
