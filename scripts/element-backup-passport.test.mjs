// TESTS OF WHAT AN ELEMENT'S GITHUB BACKUP LEAVES OUT OF ITS PASSPORT (node step 980). `npm run test:element-backup`.
// ✗ 2026-12-16: a public push of «Рома 2» would have committed the node's `telegramBots` (a personal bot's name) with its passport.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
// the module is «server-only» TypeScript: bundled with that marker emptied, so the rule runs here as the core runs it
const out = await build({ entryPoints: [join(ROOT, 'lib', 'web4-items', 'element-code-state.ts')], bundle: true, platform: 'node', format: 'cjs', write: false, plugins: [{ name: 'server-only', setup: (b) => { b.onResolve({ filter: /^server-only$/ }, () => ({ path: 'so', namespace: 'so' })); b.onLoad({ filter: /.*/, namespace: 'so' }, () => ({ contents: '' })) } }] })
const bundled = { exports: {} }
new Function('module', 'exports', 'require', out.outputFiles[0].text)(bundled, bundled.exports, createRequire(import.meta.url))
const { NODE_PASSPORT_FIELDS, PASSPORT_PATHS, onlyNodePassportFields } = bundled.exports
let passed = 0
const t = (name, fn) => { try { fn(); passed++; console.log(`  ✓ ${name}`) } catch (e) { process.exitCode = 1; console.log(`  ✗ ${name}\n    ${e.message}`) } }
const committed = JSON.stringify({ name: 'shop', role: 'sells', development: { step: 1 } })

t('a passport changed only in the node\'s fields is no edit of the backup', () => {
  assert.ok(NODE_PASSPORT_FIELDS.has('telegramBots'))
  assert.ok(PASSPORT_PATHS.has('OWN-SERVICE-PROPS/OWN-SERVICE-PROPS.json'))
  const now = JSON.stringify({ ...JSON.parse(committed), telegramBots: [{ username: 'personal_bot' }] })
  assert.equal(onlyNodePassportFields(committed, now), true)
})

t('negative: a change of the element\'s own field is an edit, with or without the node\'s', () => {
  const own = JSON.stringify({ ...JSON.parse(committed), development: { step: 2 }, telegramBots: [] })
  assert.equal(onlyNodePassportFields(committed, own), false)
  assert.equal(onlyNodePassportFields(null, committed), false)
})

t('the backup\'s list of edits drops such a passport', () => {
  const src = readFileSync(join(ROOT, 'lib', 'web4-items', 'element-github.ts'), 'utf8')
  assert.match(src, /function changes\(dir: string\)[\s\S]{0,400}!nodeOnlyPassport\(dir, f\)\)/)
  assert.match(src, /function nodeOnlyPassport[\s\S]{0,300}onlyNodePassportFields\(committed\.out/)
})

console.log(process.exitCode ? `===ELEMENT_BACKUP_FAILED=== ${passed} passed` : `===ELEMENT_BACKUP_OK=== ${passed} passed`)
