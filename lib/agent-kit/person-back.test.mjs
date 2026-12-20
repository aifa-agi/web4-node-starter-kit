// 993-5 5-6 (Roma 3335, 3339) — the person writes, the node's lines that waited for them go. No network: the deletion is a spy.
// Run: node --test lib/agent-kit/person-back.test.mjs
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'

const require = createRequire(import.meta.url)
const b = require('./person-back.cjs')
const kit = require('../../app/[lang]/(architectLayer)/architect/kits/_agent-kit/core/server/telegram.cjs')

const MAP = {
  kub97: [
    { via: 'kub97', chat: 9296863226, messageId: 41, kind: 'close' },
    { via: 'kub97', chat: 9296863226, messageId: 42, kind: 'held' },
    { via: 'kub97', chat: 555, messageId: 43, kind: 'close' },
    { via: 'kub97', chat: 9296863226, messageId: 44, kind: 'trust' },
  ],
  stripe: [{ via: 'build', chat: 9296863226, messageId: 45, kind: 'waiting' }],
  shop: [{ via: 'kub97', chat: 9296863226, messageId: 46, kind: 'failed' }],
}

test('backSplit: this bot and this chat, the waiting kinds only; another chat, another bot, a trust question stay', () => {
  const { gone, map } = b.backSplit(MAP, 'kub97', '9296863226')
  assert.deepEqual(gone.map((x) => x.messageId).sort(), [41, 42, 46])
  assert.deepEqual(map, { kub97: [MAP.kub97[2], MAP.kub97[3]], stripe: MAP.stripe }, 'negative: chat 555, the main bot\'s line and trust are kept')
})

test('the kit\'s copy is the same rule (the core\'s build cannot require this file)', () => {
  for (const [via, chat] of [['kub97', '9296863226'], ['build', 9296863226], ['kub97', '555'], ['none', '1']]) assert.deepEqual(kit.backSplit(MAP, via, chat), b.backSplit(MAP, via, chat))
  assert.deepEqual(kit.backSplit(null, 'kub97', '1'), { gone: [], map: {} })
})

test('personBack: the record loses them, each is deleted with the bot\'s own token; nothing waiting — nothing done', async () => {
  const root = mkdtempSync(path.join(tmpdir(), 'person-back-'))
  mkdirSync(path.join(root, 'data', 'node'), { recursive: true })
  mkdirSync(path.join(root, 'data', 'services', 'kub97', 'channel', 'telegram'), { recursive: true })
  writeFileSync(path.join(root, 'data', 'services', 'kub97', 'channel', 'telegram', '.env'), 'TELEGRAM_BOT_TOKEN=T-kub97\n')
  const f = path.join(root, 'data', 'node', 'telegram-until-session-ends.json')
  writeFileSync(f, JSON.stringify(MAP))
  const del = []
  assert.equal(await b.personBack(root, 'kub97', '9296863226', { del: async (t, c, id) => { del.push([t, String(c), id]) } }), 3)
  assert.deepEqual(del.map((x) => x[2]).sort(), [41, 42, 46])
  assert.ok(del.every((x) => x[0] === 'T-kub97'))
  assert.equal(JSON.parse(readFileSync(f, 'utf8')).kub97.length, 2)
  assert.equal(await b.personBack(root, 'kub97', '9296863226', { del: async () => { throw new Error('never') } }), 0, 'negative: a second message finds nothing')
  assert.equal(await b.personBack(root, '../x', '1'), 0, 'negative: a bot name that is not one')
})

test('chatOfPrompt: only a Telegram message of the person', () => {
  assert.equal(b.chatOfPrompt('<channel source="plugin:telegram:telegram" chat_id="9296863226" message_id="1">Привет</channel>'), '9296863226')
  assert.equal(b.chatOfPrompt('⟦node · context-reset⟧ chat_id="1"'), null, 'negative: a node line typed into the session')
})

test('the poller calls it for an admitted person, and the two troubles join the record', () => {
  const src = readFileSync('app/[lang]/(architectLayer)/architect/kits/_agent-kit/core/server/telegram.cjs', 'utf8')
  assert.match(src, /if \(!activated\) try \{ personBack\(service, msg\.chat\.id\) \}/)
  assert.match(src, /untilSessionEnds\(service, service, 'held', shown\)/)
  assert.match(src, /untilSessionEnds\(service, service, 'failed', shown\)/)
  assert.match(readFileSync('lib/agent-kit/progress.cjs', 'utf8'), /back\.personBack\(root, element, chat\)/)
})
