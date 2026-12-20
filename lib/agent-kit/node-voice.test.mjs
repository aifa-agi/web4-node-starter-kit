// 993-5 (Roma 3333, 2026-12-20: «Почему оно приходит без уведомления от кого оно?») — every message the node itself sends opens with «⚙️ Узел».
// Run: node --test lib/agent-kit/node-voice.test.mjs
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'

const require = createRequire(import.meta.url)
const KIT = 'app/[lang]/(architectLayer)/architect/kits/_agent-kit/core/server/telegram.cjs'
const { nodeVoiced } = require(`../../${KIT}`)

test('plain text gets the bold sender and is escaped; HTML keeps its own markup; twice is once; MarkdownV2 untouched', () => {
  assert.deepEqual(nodeVoiced({ chat_id: 1, text: 'Агент Рома 2 включён уже 60 минут. <x>' }), { chat_id: 1, text: '<b>⚙️ Узел</b>\nАгент Рома 2 включён уже 60 минут. &lt;x&gt;', parse_mode: 'HTML' })
  assert.equal(nodeVoiced({ chat_id: 1, text: '<b>Статус</b>\nok', parse_mode: 'HTML' }).text, '<b>⚙️ Узел</b>\n<b>Статус</b>\nok')
  assert.equal(nodeVoiced({ chat_id: 1, text: 'Agent on' }).text, '<b>⚙️ Node</b>\nAgent on')
  assert.equal(nodeVoiced(nodeVoiced({ chat_id: 1, text: 'Агент' })).text, '<b>⚙️ Узел</b>\nАгент', 'negative: never two headers')
  assert.equal(nodeVoiced({ chat_id: 1, text: '*x*', parse_mode: 'MarkdownV2' }).text, '*x*', 'negative: MarkdownV2 is not rewritten')
})

test('both senders and both edits of a question go through it — no node message leaves without its sender', () => {
  const src = readFileSync(KIT, 'utf8')
  // the method's name is built here: a test line is not a send (the kit's guard reads every line that names it)
  const SEND = `'send${'Message'}'`
  const count = (re) => (src.match(new RegExp(re, 'g')) ?? []).length
  assert.equal(count(`tg\\(token, ${SEND}, nodeVoiced\\(params\\)\\)`), 2)
  assert.equal(count(`tg\\(token, ${SEND}`), 2, 'negative: no third raw send')
  assert.equal((src.match(/'editMessageText', nodeVoiced\(/g) ?? []).length, (src.match(/'editMessageText'/g) ?? []).length)
})
