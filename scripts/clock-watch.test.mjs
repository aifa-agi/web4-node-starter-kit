// Step 1003: a build of the core covered 10:00 — the watcher of the clocks waits for the element's own clock, then names the build, never
// «its process fell». Run: node scripts/clock-watch.test.mjs (a scratch root, a stand-in door, no network).
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
const require = createRequire(import.meta.url)
const root = mkdtempSync(join(tmpdir(), 'clock-watch-'))
const put = (p, v) => { mkdirSync(join(root, p, '..'), { recursive: true }); writeFileSync(join(root, p), typeof v === 'string' ? v : JSON.stringify(v)) }
const here = process.cwd()
process.chdir(root)
const clocks = require('../lib/web4-items/all-clocks.cjs')
const lid = require('../lib/deploy/quiet-build.cjs')
const RUNS = 'WEB4-ITEMS/user/probe/data/cron-runs.jsonl'
const at = (hms) => new Date(`2026-12-23T${hms}`)
put('WEB4-ITEMS-REGISTRY/web4-items.json', { services: [{ id: 'probe', kind: 'user' }] })
put('WEB4-ITEMS/user/probe/data/cron.json', { schedules: [{ id: 'a', event: 'node-notice', name: 'Измерить проём', message: 'x', time: '10:00', repeat: 'once', start: '2026-12-23', enabled: true }] })
let passed = 0
const t = async (name, f) => {
  for (const p of ['data/node/clock-watch.json', 'data/node/lids.json', RUNS]) rmSync(join(root, p), { force: true })
  const said = []
  await f((lids) => put('data/node/lids.json', lids), async (now, more) => { await clocks.watchTick(root, at(now), async (n) => { said.push(n); return { ok: true } }, 'ru', more); return said })
  passed += 1; console.log(`  ✓ ${name}`)
}
const BUILD = [{ from: at('09:58:00').toISOString(), to: at('10:05:38').toISOString() }]
const up = { upSince: at('10:05:38') }

await t('the core is up again, the element\'s clock has not gone through its minutes yet: silence', async (lids, tick) => {
  lids(BUILD); assert.equal((await tick('10:05:39', up)).length, 0); assert.equal((await tick('10:08:30', up)).length, 0)
})
await t('the element\'s clock ran it late by itself: silence for good', async (lids, tick) => {
  lids(BUILD); assert.equal((await tick('10:05:39', up)).length, 0)
  put(RUNS, `${JSON.stringify({ slot: '2026-12-23T10:00', at: 'x', schedule: 'a', ok: true })}\n`)
  assert.equal((await tick('10:09:00', up)).length, 0)
})
await t('an element whose clock does not catch up yet: one word, and the reason is our build', async (lids, tick) => {
  lids(BUILD); const said = await tick('10:09:00', up); await tick('10:10:00', up)
  assert.equal(said.length, 1); assert.match(said[0].text, /«Измерить проём» в 10:00 не сработала: в эту минуту собиралось ядро, и элемент стоял/); assert.doesNotMatch(said[0].text, /упал/)
})
await t('NEGATIVE: no build over that minute — the old reason stays', async (lids, tick) => {
  lids([{ from: at('08:00:00').toISOString(), to: at('08:07:00').toISOString() }]); const said = await tick('10:04:00', { upSince: at('08:07:00') })
  assert.equal(said.length, 1); assert.match(said[0].text, /его процесс не работал/)
})
await t('the lid writes its own time: closed, opened, the last ten kept', async () => {
  for (let i = 0; i < 12; i++) lid.noteLid(root, at('09:58:00').toISOString())
  const l = JSON.parse(readFileSync(join(root, 'data/node/lids.json'), 'utf8')); assert.equal(l.length, 10); assert.ok(l[9].from && l[9].to); assert.equal(lid.lids(root).length, 10)
})
process.chdir(here)
rmSync(root, { recursive: true, force: true })
console.log(`${passed} passed`)
