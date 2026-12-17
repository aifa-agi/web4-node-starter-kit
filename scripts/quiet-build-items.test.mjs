// THE ELEMENTS COME BACK AFTER A CORE BUILD, WHATEVER GREW IN THEIR PLACE (node step 982; ✗ 2026-12-17). `npm run test:quiet-build-items`.
import assert from 'node:assert/strict'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = join(dirname(fileURLToPath(import.meta.url)), '..')
const lid = createRequire(import.meta.url)('../lib/deploy/quiet-build.cjs')
const base = mkdtempSync(join(tmpdir(), 'f-items-'))
const node = (name) => { const root = join(base, name); mkdirSync(join(root, 'WEB4-ITEMS/user/shop'), { recursive: true }); writeFileSync(join(root, 'WEB4-ITEMS/user/shop/server.js'), 'REAL'); return root }
const real = (root) => readFileSync(join(root, 'WEB4-ITEMS/user/shop/server.js'), 'utf8')
const said = []
const say = (m) => said.push(m)
try {
  const a = node('plain')
  assert.equal(lid.itemsAside(a, say), true)
  assert.ok(!existsSync(join(a, 'WEB4-ITEMS')))
  assert.equal(lid.itemsBack(a, say), true)
  assert.equal(real(a), 'REAL')
  assert.equal(lid.itemsBack(a, say), false, 'nothing aside — nothing to do')
  console.log('  ✓ aside and back')

  const b = node('grown')
  lid.itemsAside(b, say)
  mkdirSync(join(b, 'WEB4-ITEMS/user/shop/.next-dev'), { recursive: true }) // a forgotten dev server writes to its absolute path
  said.length = 0
  assert.equal(lid.itemsBack(b, say), true)
  assert.equal(real(b), 'REAL', 'the elements are back')
  const left = readdirSync(base).find((n) => n.startsWith('grown-WEB4-ITEMS-left-'))
  assert.ok(left && existsSync(join(base, left, 'user/shop/.next-dev')), 'what grew is kept, not deleted')
  assert.ok(said.some((m) => m.includes(left)), 'and said aloud')
  assert.ok(!existsSync(lid.asideDir(b)))
  console.log('  ✓ a folder grown during the build never keeps the elements out')

  const cut = readFileSync(join(HERE, 'lib/deploy/update-cut.cjs'), 'utf8')
  assert.match(cut, /itemsAside: fs\.existsSync\(lid\.asideDir\(root\)\),/, 'a cut update sees the elements aside beside a grown folder too')
  console.log('===QUIET_BUILD_ITEMS_OK=== 3 checks')
} finally { rmSync(base, { recursive: true, force: true }) }
