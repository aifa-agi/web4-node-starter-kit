// 974-1 / 974-4 — the node knows its «Личный Штаб» and hands it a matter with one button (Roma 2026-12-15, Telegram 1531; 2026-12-19,
// 3002). Doors and Telegram are fakes, no network. Run: node --test lib/node/hq.test.mjs
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { mkdtempSync, mkdirSync, writeFileSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'

const require = createRequire(import.meta.url)
const hq = require('./hq.cjs')

/** A node with elements «Рома 2» (kub97), «Тест бота» (i9eon), «Геохрон» (s1f03); bots for the ones named in `bots`. */
function node(bots = ['kub97', 'i9eon']) {
  const root = mkdtempSync(path.join(tmpdir(), 'hq-'))
  for (const el of bots) {
    const dir = path.join(root, 'data', 'services', el, 'channel', 'telegram')
    mkdirSync(dir, { recursive: true })
    writeFileSync(path.join(dir, '.env'), `TELEGRAM_BOT_TOKEN=T-${el}\n`)
    writeFileSync(path.join(dir, 'access.json'), JSON.stringify({ allowFrom: ['42'] }))
  }
  return root
}
const ELEMENTS = [{ id: 'kub97', name: 'Рома 2' }, { id: 'i9eon', name: 'Тест бота' }, { id: 's1f03', name: 'Геохрон' }]
/** The HQ door: `hq` — the elements whose Projects answer it; the rest answer 404 (no door) or nothing (`silent`). */
const doors = (hqs, silent = []) => {
  const calls = []
  return { calls, door: async (root, id, body) => { calls.push({ id, body }); if (silent.includes(id)) return null; return hqs.includes(id) ? { status: 200, json: { ok: true, projects: true, map: { life: [['home', 'Дом']] } } } : { status: 404, json: null } } }
}
const alive = (dead = [], quiet = []) => async (root, token) => {
  const id = token.slice(2)
  if (quiet.includes(id)) return { state: 'silent' }
  return dead.includes(id) ? { state: 'dead', why: 'token-dead' } : { state: 'alive', me: { id: 1, username: `${id}_bot`, canManage: true } }
}

test('one element answers the HQ door with a living bot → it is the HQ, written for the node', async () => {
  const root = node()
  const r = await hq.resolve(root, { door: doors(['kub97']).door, alive: alive(), elements: ELEMENTS })
  assert.deepEqual(r, { ok: true, id: 'kub97', name: 'Рома 2', bot: 'kub97_bot', link: 'https://t.me/kub97_bot', by: 'found', map: { life: [['home', 'Дом']] } })
  assert.equal(hq.read(root).id, 'kub97')
})

test('NEGATIVE: an element without the door (404) or silent is never chosen; two with the door → the question, nothing written', async () => {
  const root = node()
  const none = await hq.resolve(root, { door: doors([], ['s1f03']).door, alive: alive(), elements: ELEMENTS })
  assert.deepEqual(none, { ok: false, reason: 'none' })
  const two = await hq.resolve(root, { door: doors(['kub97', 'i9eon']).door, alive: alive(), elements: ELEMENTS })
  assert.equal(two.reason, 'several')
  assert.deepEqual(two.candidates.map((c) => c.id), ['kub97', 'i9eon'])
  assert.equal(existsSync(hq.fileOf(root)), false)
})

test('a dead bot → «its bot first», never a button to nowhere; Telegram silent → silent, not dead', async () => {
  const dead = await hq.resolve(node(), { door: doors(['kub97']).door, alive: alive(['kub97']), elements: ELEMENTS })
  assert.deepEqual(dead, { ok: false, reason: 'no-bot', id: 'kub97', name: 'Рома 2' })
  const nobot = await hq.resolve(node(['i9eon']), { door: doors(['kub97']).door, alive: alive(), elements: ELEMENTS })
  assert.equal(nobot.reason, 'no-bot')
  const quiet = await hq.resolve(node(), { door: doors(['kub97']).door, alive: alive([], ['kub97']), elements: ELEMENTS })
  assert.equal(quiet.reason, 'silent')
})

test('the record wins while its element answers; a record whose element lost the door is found again', async () => {
  const root = node()
  hq.write(root, 'i9eon', 'person')
  const d = doors(['kub97', 'i9eon'])
  const kept = await hq.resolve(root, { door: d.door, alive: alive(), elements: ELEMENTS })
  assert.equal(kept.id, 'i9eon')
  assert.equal(kept.by, 'person')
  assert.equal(d.calls.length, 1, 'only the recorded element is asked')
  const moved = await hq.resolve(root, { door: doors(['kub97']).door, alive: alive(), elements: ELEMENTS })
  assert.equal(moved.id, 'kub97')
  assert.equal(hq.read(root).id, 'kub97')
})

test('the message: the short answer, the reason, a URL button into that very proposal or file — never a web_app of the main bot', () => {
  assert.equal(hq.startLink('kub97_bot', 'proposal', 'abc123'), 'https://t.me/kub97_bot?startapp=p_abc123')
  assert.equal(hq.startLink('kub97_bot', 'file', 'mxpdvinxf903a71f'), 'https://t.me/kub97_bot?startapp=f_mxpdvinxf903a71f')
  assert.equal(hq.startLink('bad bot', 'file', 'x'), null)
  const m = hq.messageOf('Сломался ящик — разберёмся <сегодня>', hq.startLink('kub97_bot', 'proposal', 'abc123'), 'ru')
  assert.match(m.text, /^Сломался ящик — разберёмся &lt;сегодня&gt;\n\n<i>Это дело для Личного Штаба: там оно не потеряется/)
  assert.deepEqual(m.reply_markup, { inline_keyboard: [[{ text: '🏠 Перейти в Личный Штаб', url: 'https://t.me/kub97_bot?startapp=p_abc123' }]] })
  // NEGATIVE: no link (the HQ unreachable) → no keyboard at all
  assert.equal(hq.messageOf('x', null, 'ru').reply_markup, undefined)
})
