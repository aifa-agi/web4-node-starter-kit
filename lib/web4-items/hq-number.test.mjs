// node lib/web4-items/hq-number.test.mjs — the number of a Personal HQ and whose subscription follows from it (core step 1043).
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const hq = require('./hq-number.cjs'), { accountOf, ownOnly } = require('../agent-kit/claude-account.cjs')
const root = mkdtempSync(join(tmpdir(), 'hq-number-'))
const put = (services, record) => {
  mkdirSync(join(root, 'WEB4-ITEMS-REGISTRY'), { recursive: true }); mkdirSync(join(root, 'data', 'main-agent'), { recursive: true })
  writeFileSync(join(root, 'WEB4-ITEMS-REGISTRY', 'web4-items.json'), JSON.stringify({ services: services.map((s) => ({ kind: 'user', app: 'project', ...s })) }))
  writeFileSync(join(root, 'data', 'main-agent', 'hq.json'), JSON.stringify(record ? { id: record } : {}))
}
let n = 0
const t = (name, fn) => { fn(); n++; console.log(`  ✓ ${name}`) }
try {
  put([{ id: 'site' }], null)
  t('a node with no HQ: the first one is 00, an ordinary element has no number', () => { assert.equal(hq.nextNumber(root), '00'); assert.equal(hq.numberOf(root, 'site'), null) })
  put([{ id: 'old' }, { id: 'site' }], 'old')
  t('an HQ born before the field, named by the record, is 00; the next is 01', () => { assert.equal(hq.numberOf(root, 'old'), '00'); assert.equal(hq.nextNumber(root), '01') })
  put([{ id: 'old' }, { id: 'marina', hq: '01' }, { id: 'site' }], 'old')
  t('at home: 00 on the node\'s login, 01 on its own alone, an ordinary element as before', () => {
    assert.equal(accountOf(root, 'old'), 'node'); assert.equal(accountOf(root, 'marina'), 'none'); assert.equal(accountOf(root, 'site'), 'node')
    assert.deepEqual([ownOnly(root, 'old'), ownOnly(root, 'marina'), ownOnly(root, 'site')], [false, true, false])
  })
  t('01 signed in to its own → own', () => {
    mkdirSync(join(root, 'data', 'services', 'marina', 'claude'), { recursive: true }); writeFileSync(join(root, 'data', 'services', 'marina', 'claude', '.credentials.json'), '{}')
    assert.equal(accountOf(root, 'marina'), 'own')
  })
  put([{ id: 'first', hq: '00' }, { id: 'marina', hq: '01' }], 'marina')
  t('negative: the record pointing at 01 does not make it 00', () => { assert.equal(hq.numberOf(root, 'marina'), '01'); assert.equal(hq.nextNumber(root), '02') })
  put([{ id: 'first', hq: '00' }, { id: 'site' }], 'site')
  t('negative: the record names an ordinary element while 00 stands → no second 00', () => assert.equal(hq.numberOf(root, 'site'), null))
  put([{ id: 'last', hq: '99' }], null)
  t('negative: after 99 there is no number, never 100', () => assert.equal(hq.nextNumber(root), null))
  t('the number stands in the name once', () => { assert.equal(hq.nameWith('Личный Штаб', '01'), 'Личный Штаб 01'); assert.equal(hq.nameWith('Личный Штаб 01', '01'), 'Личный Штаб 01') })
} finally { rmSync(root, { recursive: true, force: true }) }
console.log(`hq-number: ${n} ✓`)
