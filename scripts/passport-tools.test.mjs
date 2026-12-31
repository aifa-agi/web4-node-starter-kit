// Samples of a native's tools in its card (node step 1042, 31 December 2026). `npm run own` of the native starter writes every tool into the card as
// `tool:<group>/<tool>`; the core knew the plain word alone. ✗ Browser-use, the first native with tools: its description was refused, the registry held
// no entry of its card, and «who gives chrome-open» found nobody. Here the real door (`takeDescription`) runs in a small node of its own: the card goes
// in, the registry holds the words, a neighbour finds the element by the word and by a search. Every wrong name is still refused, the registry untouched.
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import { passportProblems, wordOfSkill } from '../lib/a2a/passport.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const req = createRequire(import.meta.url)
const { whoGives } = req('../lib/node/element-call-key.cjs')
const { readElementProps } = req('../lib/web4-items/element-props.cjs')
let passed = 0
const t = (name, fn) => { try { fn(); passed++; console.log(`  ✓ ${name}`) } catch (e) { process.exitCode = 1; console.log(`  ✗ ${name}\n    ${e.message}`) } }

const node = mkdtempSync(join(tmpdir(), 'tools-')), REG = join(node, 'WEB4-ITEMS-REGISTRY', 'web4-items.json'), EL = join(node, 'WEB4-ITEMS', 'user', 'nat1')
const put = (file, value) => { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, typeof value === 'string' ? value : `${JSON.stringify(value, null, 2)}\n`) }
const skill = (id, tags = ['base']) => ({ id, name: id, description: `What ${id} does.`, tags, examples: [] })
const door = (id, path) => ({ skill: id, protocol: 'http', method: 'POST', path, key: 'X-Node-Key', input: {}, output: { ok: true }, callers: ['*'] })
/** The card as `npm run own` writes it: the skills of the template, then the tools, a door for each of them. */
function card(tools, plain = ['requests', 'contract']) {
  put(join(EL, 'OWN-SERVICE-PROPS', 'A2A-CARD.json'), {
    defaultInputModes: ['application/json'], defaultOutputModes: ['application/json'],
    skills: [...plain.map((id) => skill(id)), ...tools.map((id) => skill(id, ['http-door', 'tool', id.split(/[:/]/)[1] || 'none']))],
    capabilities: { extensions: [{ uri: 'https://fractera.ai/a2a/ext/node/v1', params: { visibility: 'node', a2aEndpoint: '/api/a2a', doors: tools.map((id) => door(id, `/api/callers/:who/tools/${id.replace(/^tool:/, '')}`)) } }] },
  })
}
put(join(EL, 'OWN-SERVICE-PROPS', 'OWN-SERVICE-PROPS.json'), { id: 'nat1', name: 'Browser-use', shortDescription: 'Opens one page in the Chrome the person chose and says what stands on it.', elementType: 'native', visibility: 'node', network: { a2a: false, why: 'it works in the browser of the person of this node' } })
put(join(EL, 'package.json'), { version: '1.1.0' })
const fresh = () => put(REG, { services: [
  { id: 'nat1', kind: 'user', app: 'project', port: 24702, provides: ['element-site'] },
  { id: 'hq', kind: 'user', app: 'project', port: 24703, provides: ['element-site'] },
] })
const entry = () => JSON.parse(readFileSync(REG, 'utf8')).services.find((s) => s.id === 'nat1')

// the door is «server-only» TypeScript and reads the node from the folder it stands in: bundled with that marker emptied, started inside the small node
const out = await build({
  stdin: { contents: 'export { takeDescription } from "@/lib/web4-items/element-describe"\nexport { findEntries } from "@/lib/a2a/node-registry"', resolveDir: ROOT, loader: 'ts' },
  bundle: true, platform: 'node', format: 'cjs', write: false, logLevel: 'silent', alias: { '@': ROOT },
  plugins: [{ name: 'server-only', setup: (b) => { b.onResolve({ filter: /^server-only$/ }, () => ({ path: 'so', namespace: 'so' })); b.onLoad({ filter: /.*/, namespace: 'so' }, () => ({ contents: '' })) } }],
})
const home = process.cwd()
process.chdir(node)
const m = { exports: {} }
new Function('module', 'exports', 'require', out.outputFiles[0].text)(m, m.exports, req)
const { takeDescription, findEntries } = m.exports

t('the word of a skill: a plain name is itself, a tool is its group and its name', () => {
  assert.equal(wordOfSkill('current-user'), 'current-user')
  assert.equal(wordOfSkill('tool:chrome/open'), 'chrome-open')
  assert.equal(wordOfSkill('tool:street-maps/find-way'), 'street-maps-find-way')
})
t('the card of a native with tools stands: no problem in it, each tool with its own door', () => {
  card(['tool:chrome/list', 'tool:chrome/open'])
  assert.deepEqual(passportProblems(readElementProps(EL)).problems, [])
})
t('the door takes it: the registry holds the words and the entry of the card, and a neighbour finds the element by them', () => {
  fresh()
  const r = takeDescription('nat1')
  assert.equal(r.ok, true, JSON.stringify(r))
  assert.deepEqual(entry().provides, ['requests', 'contract', 'chrome-list', 'chrome-open'])
  assert.deepEqual(entry().a2a.skills.map((s) => s.id), ['requests', 'contract', 'tool:chrome/list', 'tool:chrome/open'])
  assert.equal(whoGives('chrome-open', { root: node, but: 'hq' }), 'nat1')
  assert.equal(whoGives('chrome-open', { root: node, but: 'nat1' }), null, 'never the caller itself')
  assert.equal(whoGives('tool:chrome/open', { root: node }), null, 'it is asked for by the word alone')
  assert.equal(findEntries('open a page in the chrome').at(0)?.id, 'nat1')
})
t('the longest names a tool may have go in and are found: nothing the door writes is lost on the way', () => {
  const long = `tool:${'g'.repeat(39)}/${'t'.repeat(39)}`
  fresh(); card([long])
  assert.equal(takeDescription('nat1').ok, true)
  assert.equal(whoGives(entry().provides.at(-1), { root: node }), 'nat1')
})
t('a wrong name is refused and the registry stays as it was, to the byte', () => {
  fresh()
  const before = readFileSync(REG, 'utf8')
  for (const bad of ['tool:Chrome/open', 'tool:chrome', 'tool:chrome/', 'tool:/open', 'tool:chrome/open/more', 'tool:chrome/../open', 'tool:1chrome/open', 'Tool:chrome/open', 'chrome/open', 'skill:chrome/open', 'Chrome Open', `tool:${'g'.repeat(40)}/open`]) {
    card([bad])
    assert.equal(wordOfSkill(bad), null, bad)
    assert.deepEqual(takeDescription('nat1'), { ok: false, error: 'provides-bad-shape' }, bad)
    assert.ok(passportProblems(readElementProps(EL)).problems.some((p) => /\.id must be kebab-case, or tool:/.test(p)), bad)
  }
  assert.equal(readFileSync(REG, 'utf8'), before)
})
t('two skills that would answer to one word are refused: a neighbour could not tell them apart', () => {
  fresh()
  for (const [tools, plain] of [[['tool:a-b/c', 'tool:a/b-c'], ['requests']], [['tool:chrome/open'], ['chrome-open']]]) {
    card(tools, plain)
    assert.deepEqual(takeDescription('nat1'), { ok: false, error: 'provides-bad-shape' }, tools.join(' '))
  }
  assert.deepEqual(entry().provides, ['element-site'])
})
t('a door of a tool the card does not name, a key nobody knows and an example without words are still problems', () => {
  card(['tool:chrome/open'])
  const props = readElementProps(EL), { doors } = props.a2a.card.capabilities.extensions[0].params, at = 'doors[1] POST /api/callers/:who/tools/chrome/close:'
  doors.push({ ...door('tool:chrome/close', '/api/callers/:who/tools/chrome/close'), key: 'X-Any-Key' })
  props.a2a.card.skills[0].examples = ['']
  const { problems } = passportProblems(props)
  assert.equal(problems.length, 3, problems.join('\n'))
  assert.equal(problems[0], 'skills[0].examples must be strings')
  assert.equal(problems[1], `${at} skill «tool:chrome/close» is not in card.skills`)
  assert.ok(problems[2].startsWith(`${at} key must be one of`))
})

process.chdir(home)
rmSync(node, { recursive: true, force: true })
console.log(process.exitCode ? 'passport tools: FAILED' : `passport tools: ${passed} passed`)
