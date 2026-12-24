// Core step 1008-2: «Вернуть» brings the CODE of the version that was live before — and nothing else; «готово» only when it runs; what goes live is
// what is committed. A bench of its own: a node in a temporary folder, a real git repository of one born element, the real scripts of the return and
// of the deployment, an installer that only writes the stamp. No build, no network, no Telegram, no model.
import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const req = createRequire(import.meta.url)
const tmp = realpathSync(mkdtempSync(join(tmpdir(), 'version-back-')))
process.chdir(tmp)
const code = req(join(ROOT, 'lib', 'deploy', 'element-code.cjs'))
const { previousLive, previousOf } = req(join(ROOT, 'lib', 'deploy', 'previous-version.cjs'))
const { versionBack } = await import(join(ROOT, 'lib', 'web4-items', 'version-back.mjs'))
let passed = 0
const t = async (name, fn) => { try { await fn(); passed++; console.log(`  ✓ ${name}`) } catch (e) { process.exitCode = 1; console.log(`  ✗ ${name}\n    ${e.stack}`) } }

const el = join(tmp, 'WEB4-ITEMS', 'user', 'aaa11')
const at = (p) => join(el, p)
const put = (p, text, base = el) => { mkdirSync(dirname(join(base, p)), { recursive: true }); writeFileSync(join(base, p), text) }
const get = (p) => readFileSync(at(p), 'utf8')
// a moment of the bench: git writes it into the commit and into its log of HEAD
const git = (args, when) => execFileSync('git', ['-C', el, '-c', 'user.name=t', '-c', 'user.email=t@t.test', '-c', 'commit.gpgsign=false', ...args], { encoding: 'utf8', env: { ...process.env, ...(when ? { GIT_AUTHOR_DATE: when, GIT_COMMITTER_DATE: when } : {}) } }).trim()
const commit = (files, subject, when) => { for (const [p, text] of Object.entries(files)) put(p, text); git(['add', '-A']); git(['commit', '-qm', subject], when); return git(['rev-parse', 'HEAD']) }
const live = (sha) => put('.install-stamp.json', JSON.stringify({ version: `v0.3.1+${sha.slice(0, 7)}` }))
const history = (rows) => put('logs/deploy-history.jsonl', rows.map((r) => `${JSON.stringify({ id: 'aaa11', version: 'v0.3.1', ok: true, ...r })}\n`).join(''), tmp)
const passport = (o) => `${JSON.stringify({ id: 'aaa11', name: 'Personal HQ', ...o }, null, 2)}\n`
const TREE = 'app/[lang]/(protectedLayer)/tg/_projects'
const PASS = 'OWN-SERVICE-PROPS/OWN-SERVICE-PROPS.json'
const quiet = () => git(['status', '--porcelain', '--untracked-files=all'])

put('WEB4-ITEMS-REGISTRY/web4-items.json', JSON.stringify({ services: [{ id: 'aaa11', kind: 'user', version: 'v0.3.1', born: { version: 'v0.3.1' } }, { id: 'bbb22', kind: 'core', version: 'v1.0.2' }] }), tmp)
put('logs/runtime.json', JSON.stringify({ port: 1 }), tmp) // the core of this bench is silent — never the live one
mkdirSync(el, { recursive: true })
execFileSync('git', ['init', '-q', el])
const A = commit({
  '.gitignore': '.install-stamp.json\n', 'page.txt': 'the first page', 'old.txt': 'only in the first',
  [PASS]: passport({ description: 'first', runtime: 1 }), 'development-docs/current-step.md': 'step 1',
  [`${TREE}/life/family/items.json`]: '[]\n', [`${TREE}/life/family/meta.json`]: '{}', 'DESIGN-CONFIG/design-config.json': '{"look":"first"}',
}, 'The first page', '2026-12-20T10:00:00Z')

await t('one version was ever live — nothing to bring back, said as null (negative)', async () => {
  live(A); history([{ at: '2026-12-20T10:05:00Z' }])
  assert.equal(await previousLive(tmp, 'aaa11', el), null)
})
// a builder's branch: its commit is OLDER than the second deployment and lands after it, by a fast-forward — as the builder's merge does (983-3)
git(['switch', '-q', '-c', 'build/x'], '2026-12-20T10:09:00Z')
commit({ 'draft.txt': 'an unfinished page' }, 'The builder is at work', '2026-12-20T10:10:00Z')
git(['switch', '-q', '-'], '2026-12-20T10:11:00Z')
git(['merge', '-q', '--ff-only', 'build/x'], '2026-12-20T10:30:00Z')
const B = commit({
  'page.txt': 'the second page', 'new.txt': 'only in the second', [PASS]: passport({ description: 'second', runtime: 2 }),
  'development-docs/current-step.md': 'step 2', [`${TREE}/life/garden/items.json`]: '[]\n', [`${TREE}/life/garden/meta.json`]: '{}',
}, 'The second page', '2026-12-20T10:40:00Z')
git(['rm', '-q', 'old.txt']); const C = commit({}, 'The old file goes', '2026-12-20T10:41:00Z')

await t('an old record names no commit: it is where HEAD stood when that build began — never a branch that came later (by date alone — wrong)', async () => {
  live(C); history([{ at: '2026-12-20T10:05:00Z' }, { at: '2026-12-20T10:21:00Z' }, { at: '2026-12-20T10:45:00Z', seconds: 60, commit: C.slice(0, 12) }])
  const p = await previousLive(tmp, 'aaa11', el)
  assert.deepEqual([p.version, p.commit, p.subject, p.source], [A.slice(0, 7), A, 'The first page', 'live'])
  assert.notEqual(git(['log', '-1', '--format=%H', '--before=2026-12-20T10:20:00Z']), A, 'the naive date search must fall into the branch, else this check proves nothing')
})
await t('a deployment that failed was never live; the same code under another commit is not «previous» (negatives)', async () => {
  history([{ at: '2026-12-20T10:05:00Z', commit: A.slice(0, 12), ok: false }, { at: '2026-12-20T10:45:00Z', commit: C.slice(0, 12) }])
  assert.equal(await previousLive(tmp, 'aaa11', el), null)
  git(['commit', '-q', '--allow-empty', '-m', 'Only words'], '2026-12-20T10:50:00Z'); const D = git(['rev-parse', 'HEAD'])
  live(D); history([{ at: '2026-12-20T10:45:00Z', commit: C.slice(0, 12) }, { at: '2026-12-20T10:55:00Z', commit: D.slice(0, 12) }])
  assert.equal(await previousLive(tmp, 'aaa11', el), null)
  git(['reset', '-q', '--soft', C]); live(C)
})

await t('the return: the code of the first version is back by a NEW commit; bots, settings, records and the person\'s items stay as they are now', async () => {
  history([{ at: '2026-12-20T10:05:00Z' }, { at: '2026-12-20T10:45:00Z', seconds: 60, commit: C.slice(0, 12) }])
  // what lives in the folder unsaved: the node's fields of the passport, a setting, an added item, the agent's work, a key nobody may commit
  put(PASS, passport({ description: 'second', runtime: 2, telegramBots: [{ bot: 'hq' }] }))
  put('DESIGN-CONFIG/design-config.json', '{"look":"now"}')
  put(`${TREE}/life/family/items.json`, '[{"slug":"sofia"}]\n')
  put('development-docs/current-step.md', 'step 3')
  put('half.txt', 'half a page'); put('.env.production', 'KEY=1')
  const p = await previousLive(tmp, 'aaa11', el)
  const r = versionBack(el, p.commit)
  assert.equal(r.ok, true, JSON.stringify(r)); assert.equal(r.already, false)
  assert.deepEqual([get('page.txt'), get('old.txt'), existsSync(at('new.txt')), existsSync(at('draft.txt')), existsSync(at('half.txt'))], ['the first page', 'only in the first', false, false, false])
  const pass = JSON.parse(get(PASS)); assert.deepEqual([pass.description, pass.runtime, pass.telegramBots], ['first', 1, [{ bot: 'hq' }]])
  assert.deepEqual([get('DESIGN-CONFIG/design-config.json'), get('development-docs/current-step.md'), get(`${TREE}/life/family/items.json`)], ['{"look":"now"}', 'step 3', '[{"slug":"sofia"}]\n'])
  assert.equal(existsSync(at(`${TREE}/life/garden/items.json`)), false, 'a direction the first version does not know goes whole')
  // nothing is lost: the unsaved work is a commit of its own, the version left behind is in the history, the key is in no commit
  assert.equal(git(['show', `${r.saved}:half.txt`]), 'half a page'); assert.equal(git(['show', `${C}:page.txt`]), 'the second page')
  assert.equal(git(['log', '--all', '--format=%h', '--', '.env.production']), ''); assert.ok(existsSync(at('.env.production')))
  assert.equal(git(['log', '-1', '--format=%s|%an']), `Откат к ${A.slice(0, 7)}: The first page / Rollback to ${A.slice(0, 7)}|Fractera node`)
  assert.equal(git(['rev-parse', 'HEAD^']), r.saved)
  rmSync(at('.env.production'))
  assert.deepEqual(code.edits(el), [], quiet())
})
await t('pressed again after a build that failed: no second commit, only the build is left; once it runs — nothing to do', () => {
  const head = git(['rev-parse', 'HEAD'])
  const again = versionBack(el, A)
  assert.deepEqual([again.ok, again.already, again.commit, git(['rev-parse', 'HEAD'])], [true, true, head, head])
  live(head)
  assert.equal(versionBack(el, A).error, 'same-version')
})
await t('after the return «previous» is the version left behind, named by its own words — the way forward again', async () => {
  const R = git(['rev-parse', 'HEAD'])
  history([{ at: '2026-12-20T10:05:00Z' }, { at: '2026-12-20T10:45:00Z', seconds: 60, commit: C.slice(0, 12) }, { at: new Date().toISOString(), seconds: 9, commit: R.slice(0, 12) }])
  const p = await previousLive(tmp, 'aaa11', el); assert.deepEqual([p.commit, p.subject], [C, 'The old file goes'])
  const r = versionBack(el, p.commit); assert.equal(r.ok, true); assert.deepEqual([get('page.txt'), existsSync(at('new.txt')), JSON.parse(get(PASS)).telegramBots.length], ['the second page', true, 1])
  live(git(['rev-parse', 'HEAD'])); history([{ at: '2026-12-20T10:45:00Z', commit: R.slice(0, 12) }, { at: new Date().toISOString(), commit: git(['rev-parse', '--short=12', 'HEAD']) }])
  assert.equal((await previousLive(tmp, 'aaa11', el)).subject, 'The first page', 'the marks of the returns are not the version\'s words')
})
await t('refusals change nothing: a stranger commit, words, an open merge, a git that cannot commit (the folder is laid back)', () => {
  const head = git(['rev-parse', 'HEAD']), was = quiet()
  git(['commit-tree', `${A}^{tree}`, '-m', 'a stranger'])
  const stranger = git(['commit-tree', `${A}^{tree}`, '-m', 'a stranger'])
  assert.equal(versionBack(el, stranger).error, 'not-in-history'); assert.equal(versionBack(el, 'the first one').error, 'bad-commit')
  put('.git/MERGE_HEAD', `${A}\n`); assert.equal(versionBack(el, A).error, 'folder-busy'); rmSync(at('.git/MERGE_HEAD'))
  put('.git/HEAD.lock', ''); const r = versionBack(el, A); rmSync(at('.git/HEAD.lock'))
  assert.deepEqual([r.ok, r.error], [false, 'git-failed'])
  assert.deepEqual([git(['rev-parse', 'HEAD']), quiet(), get('page.txt'), JSON.parse(get(PASS)).description], [head, was, 'the second page', 'second'])
})

await t('the board waits for code alone: records and items, unsaved or committed, are nothing to deploy; one line of code is (negative)', async () => {
  const { build } = await import('esbuild')
  const out = await build({ entryPoints: [join(ROOT, 'lib', 'web4-items', 'element-code-state.ts')], bundle: true, platform: 'node', format: 'cjs', write: false, alias: { '@': ROOT }, plugins: [{ name: 'server-only', setup: (b) => { b.onResolve({ filter: /^server-only$/ }, () => ({ path: 'so', namespace: 'so' })); b.onLoad({ filter: /.*/, namespace: 'so' }, () => ({ contents: '' })) } }] })
  const m = { exports: {} }; new Function('module', 'exports', 'require', out.outputFiles[0].text)(m, m.exports, req)
  const both = async () => { const a = m.exports.elementCodeState(el), b = await m.exports.elementCodeStateAsync(el); assert.deepEqual(a, b); return [a.pending, a.changes] }
  const head = git(['rev-parse', 'HEAD']); live(head); assert.deepEqual(await both(), [false, []])
  put('development-docs/current-step.md', 'step 7'); put(`${TREE}/life/family/items.json`, '[{"slug":"two"}]\n'); assert.deepEqual(await both(), [false, []])
  git(['add', 'development-docs', 'app']); git(['commit', '-qm', 'node: what stood unsaved']); assert.deepEqual(await both(), [false, []])
  put('page.txt', 'a new line'); assert.deepEqual(await both(), [true, ['page.txt']]); git(['commit', '-qam', 'code']); assert.deepEqual(await both(), [true, []])
  git(['reset', '-q', '--hard', head]); assert.deepEqual(code.edits(el), [])
})
await t('what is in no commit is named to whoever deploys: only the node\'s own files — nothing to name (negative)', () => {
  assert.equal(code.looseEdits([{ id: 'aaa11', dir: el }]), null, quiet())
  put('development-docs/current-step.md', 'step 9'); put(`${TREE}/life/family/items.json`, '[{"slug":"new"}]\n')
  assert.equal(code.looseEdits([{ id: 'aaa11', dir: el }]), null, 'records and items written while it runs stop no deployment')
  put('landing.txt', 'unfinished')
  const r = code.looseEdits([{ id: 'aaa11', dir: el }])
  assert.deepEqual(r.loose, [{ id: 'aaa11', files: ['landing.txt'] }]); assert.match(r.reason, /^loose-edits — .*aaa11: landing\.txt.*commit the finished work first/)
  rmSync(at('landing.txt'))
})

// ── the machine's command, whole: the real scripts, an installer that builds nothing ────────────────────────────────────────────────────
mkdirSync(join(tmp, 'scripts'), { recursive: true })
symlinkSync(join(ROOT, 'lib'), join(tmp, 'lib'), 'junction')
for (const f of ['deploy-rollback.mjs', 'deploy-elements.mjs', 'spawn-free.mjs']) symlinkSync(join(ROOT, 'scripts', f), join(tmp, 'scripts', f))
put('scripts/services-install.mjs', `import { execFileSync } from 'node:child_process'
import { existsSync, writeFileSync } from 'node:fs'
if (existsSync('installer-breaks')) { console.log('ОШИБКА сборки'); process.exit(1) }
const el = 'WEB4-ITEMS/user/aaa11'
if (!existsSync('installer-lies')) writeFileSync(el + '/.install-stamp.json', JSON.stringify({ version: 'v0.3.1+' + execFileSync('git', ['-C', el, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim() }))
if (existsSync('agent-commits')) execFileSync('git', ['-C', el, '-c', 'user.name=t', '-c', 'user.email=t@t.test', 'commit', '-qam', 'New code during the build'])
console.log('  собран в .next-a')
`, tmp)
const env = { ...process.env, NODE_OPTIONS: '--preserve-symlinks --preserve-symlinks-main', FRACTERA_RETRY_PAUSE_MS: '1' }
delete env.FRACTERA_DEPLOY_BY; delete env.FRACTERA_DEPLOY_CARD
const run = (...a) => { const r = spawnSync(process.execPath, a, { cwd: tmp, env, encoding: 'utf8', timeout: 100_000 }); return { rc: r.status, out: `${r.stdout}${r.stderr}` } }
const last = () => JSON.parse(readFileSync(join(tmp, 'logs', 'deploy-history.jsonl'), 'utf8').trim().split('\n').at(-1))
const waitless = () => writeFileSync(join(tmp, 'WEB4-ITEMS-REGISTRY', 'web4-items.json'), JSON.stringify({ services: [{ id: 'aaa11', kind: 'user', version: 'v0.3.1', born: { version: 'v0.3.1' } }] }))
waitless()

await t('`deploy:rollback` of a born element: the first page is back AND runs; the registry\'s number is not touched; the record names the commit', () => {
  const r = run('scripts/deploy-rollback.mjs', 'aaa11')
  assert.match(r.out, /===ROLLBACK_OK=== aaa11/, r.out); assert.equal(r.rc, 0)
  assert.deepEqual([get('page.txt'), code.runningOf(el)], ['the first page', git(['rev-parse', 'HEAD'])])
  assert.equal(JSON.parse(readFileSync(join(tmp, 'WEB4-ITEMS-REGISTRY', 'web4-items.json'), 'utf8')).services[0].version, 'v0.3.1')
  assert.equal(last().commit, git(['rev-parse', '--short=12', 'HEAD'])); assert.equal(last().ok, true)
})
await t('«готово» never without the effect: the installer left another version running, or broke — the command fails in words (negatives)', () => {
  put('installer-lies', '', tmp); const lie = run('scripts/deploy-rollback.mjs', 'aaa11'); rmSync(join(tmp, 'installer-lies'))
  assert.equal(lie.rc, 1); assert.match(lie.out, /не удалось — работает v0\.3\.1\+/); assert.doesNotMatch(lie.out, /ROLLBACK_OK/)
  put('installer-breaks', '', tmp); const broke = run('scripts/deploy-rollback.mjs', 'aaa11'); rmSync(join(tmp, 'installer-breaks'))
  assert.equal(broke.rc, 1); assert.doesNotMatch(broke.out, /ROLLBACK_OK/); assert.equal(last().ok, false)
})
await t('a deployment says what the stamp cannot: files in no commit went live, new code was committed while it was built', () => {
  put('landing.txt', 'unfinished'); run('scripts/deploy-elements.mjs', 'aaa11')
  const one = JSON.parse(readFileSync(join(tmp, 'logs', 'deploy-state.json'), 'utf8')).results[0]
  assert.deepEqual([one.ok, one.loose, last().loose], [true, 1, 1]); assert.match(one.note, /вместе с несохранёнными файлами: 1 \(landing\.txt\)/)
  git(['add', '-A']); put('page.txt', 'new code'); put('agent-commits', '', tmp); run('scripts/deploy-elements.mjs', 'aaa11'); rmSync(join(tmp, 'agent-commits'))
  const two = JSON.parse(readFileSync(join(tmp, 'logs', 'deploy-state.json'), 'utf8')).results[0]
  assert.equal(two.moved, git(['rev-parse', '--short=7', 'HEAD'])); assert.match(two.note, /во время сборки появился коммит/)
  run('scripts/deploy-elements.mjs', 'aaa11')
  const clean = JSON.parse(readFileSync(join(tmp, 'logs', 'deploy-state.json'), 'utf8')).results[0]; assert.deepEqual([clean.loose, clean.moved, clean.commit], [undefined, undefined, git(['rev-parse', '--short=12', 'HEAD'])])
})

await t('a second deployment beside a running one starts nothing and leaves its record alone; a dead one\'s lock does not hold (negative)', () => {
  const lock = (pid) => put('logs/deploy-state.json', JSON.stringify({ running: true, pid, startedAt: new Date().toISOString(), queue: ['bbb22'], current: 'bbb22', results: [] }), tmp)
  const state = () => JSON.parse(readFileSync(join(tmp, 'logs', 'deploy-state.json'), 'utf8'))
  lock(process.pid); const r = run('scripts/deploy-elements.mjs', 'aaa11'); assert.equal(r.rc, 1); assert.match(r.out, /уже идёт другое развёртывание \(bbb22\)/); assert.deepEqual([state().running, state().current], [true, 'bbb22'])
  lock(999999); assert.equal(run('scripts/deploy-elements.mjs', 'aaa11').rc, 0); assert.equal(state().results[0].id, 'aaa11')
})
await t('a native on a tag of Fractera keeps its road: the registry\'s earlier version, no commit named', async () => {
  const native = join(tmp, 'WEB4-ITEMS', 'core', 'bbb22'); put('.install-stamp.json', JSON.stringify({ version: 'v1.0.2' }), native)
  writeFileSync(join(tmp, 'WEB4-ITEMS-REGISTRY', 'web4-items.json'), JSON.stringify({ services: [{ id: 'bbb22', kind: 'core', version: 'v1.0.2' }] }))
  writeFileSync(join(tmp, 'logs', 'deploy-history.jsonl'), `${JSON.stringify({ id: 'bbb22', version: 'v1.0.1', ok: true, at: '2026-12-01T00:00:00Z' })}\n${JSON.stringify({ id: 'bbb22', version: 'v1.0.2', ok: true, at: '2026-12-02T00:00:00Z' })}\n`)
  assert.deepEqual(await previousOf(tmp, 'bbb22', native), { version: 'v1.0.1', at: '2026-12-01T00:00:00Z', source: 'history', commit: null, subject: null })
})
await t('the wiring: the door refuses loose files unless a button that shows them says so; the three buttons say it', () => {
  const src = (f) => readFileSync(join(ROOT, f), 'utf8')
  const door = src('app/api/node/deploy/route.ts')
  const gate = door.indexOf('if (body.committed !== false)'), start = door.indexOf('startFree("deploy-elements.mjs"')
  assert.ok(gate > 0 && gate < start && door.slice(gate, start).includes('code.looseEdits('))
  assert.ok(door.indexOf('rollbackElement(id, to.commit, wakes)') > door.indexOf('rollback.previousOf(ROOT, id, dir)'))
  for (const f of ['components/deploy/deploy-board.client.tsx', 'app/[lang]/(architectLayer)/_components/element-deploy.client.tsx', 'app/api/node/my-build/route.ts']) assert.match(src(f), /JSON\.stringify\(\{ ids(?:: \[id\])?, committed: false \}\)/, f)
})
process.chdir(ROOT)
rmSync(tmp, { recursive: true, force: true })
if (!process.exitCode) console.log(`===VERSION_BACK_OK=== ${passed} passed`)
