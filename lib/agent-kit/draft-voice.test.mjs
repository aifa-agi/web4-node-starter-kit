// 989-2 — the thinking draft speaks with the voice (Roma 2026-12-19, Telegram 2966: «✨ Секретарь смотрит на день…» — «это надо
// сделать»); a working process gets the draft alone, never the cleaning of 639. No network: Telegram is a spy, so is the 30-second deletion.
// Run: node --test lib/agent-kit/draft-voice.test.mjs
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, readdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const HERE = path.dirname(fileURLToPath(import.meta.url))
const CORE = path.join(HERE, '..', '..')
const p = require('./progress.cjs')
const v = require('./voices.cjs')
const relay = require('./hook-relay-run.cjs')

/** A node with the element «shop» (its bot alive — its pid is this process — chat 42) and the main agent's bot (chat 7). */
function node({ ledByMain = false } = {}) {
  const root = mkdtempSync(path.join(tmpdir(), 'draft-voice-'))
  for (const [el, chat] of [['shop', '42'], ['build', '7']]) {
    const dir = path.join(root, 'data', 'services', el, 'channel', 'telegram')
    mkdirSync(dir, { recursive: true })
    writeFileSync(path.join(dir, '.env'), `TELEGRAM_BOT_TOKEN=T-${el}\n`)
    writeFileSync(path.join(dir, 'access.json'), JSON.stringify({ allowFrom: [chat] }))
    writeFileSync(path.join(dir, 'person.json'), JSON.stringify({ lang: 'ru' }))
    writeFileSync(path.join(dir, 'bot.pid'), String(process.pid))
  }
  mkdirSync(path.join(root, 'data', 'node', 'progress'), { recursive: true })
  if (ledByMain) writeFileSync(path.join(root, 'data', 'node', 'woken-by-main.json'), JSON.stringify({ shop: Date.now() }))
  return root
}

/** Telegram and the 30-second deletion replaced by spies: every call recorded, every send answered with a fresh message number. */
function spies() {
  const calls = []
  const vanished = []
  let id = 500
  globalThis.fetch = async (url, init) => {
    const [, bot, method] = /\/bot([^/]+)\/(\w+)$/.exec(String(url)) ?? []
    calls.push({ bot, method, body: JSON.parse(init.body) })
    return { json: async () => ({ ok: true, result: { message_id: ++id } }) }
  }
  p.impl.vanishLater = (token, items) => { vanished.push(...items) }
  return { calls, vanished, drafts: () => calls.filter((c) => c.method === 'sendMessageDraft') }
}
const pre = (tool, input) => ({ hook_event_name: 'PreToolUse', tool_name: tool, tool_input: input })
const reply = (id, text) => ({ hook_event_name: 'PostToolUse', tool_name: 'mcp__plugin_telegram_telegram__reply', tool_input: { chat_id: '42', text }, tool_response: `sent (id: ${id})`, session_id: 's-1' })
const progressFile = (root, f) => path.join(root, 'data', 'node', 'progress', f)

test('the line: who, then what it does in the third person; a working turn opens looking at the day; no file names', () => {
  assert.equal(p.draftLine('Секретарь', 'readFile', { start: true, lang: 'ru' }), '✨ Секретарь смотрит на день…')
  assert.equal(p.draftLine('Строитель', 'edit', { lang: 'ru' }), '✨ Строитель вносит правки…')
  assert.equal(p.draftLine('Secretary', 'search', { lang: 'en' }), '✨ Secretary is searching…')
  assert.equal(p.draftLine('Builder', 'npm', { lang: 'de' }), '✨ Builder is working…', 'another language of the person gets English')
  assert.equal(p.draftLine('Строитель', 'no-such-action', { lang: 'ru' }), '✨ Строитель думает…')
  const [key, arg] = p.phraseOf('Read', { file_path: '/x/secret-plan.md' })
  assert.equal(arg, 'secret-plan.md')
  assert.ok(!p.draftLine('Секретарь', key).includes('secret-plan'), 'a file name never reaches the person')
})

test('who speaks: the voice of the last reply when the session may use it, else the default — the reply hook\'s rule', () => {
  const root = node()
  assert.equal(p.draftVoice(root, 'shop', 'work', 'ru'), 'Личный Штаб')
  v.rememberVoice(root, 'shop', { kind: 'secretary', line: '📅 Секретарь', mode: 'work' })
  assert.equal(p.draftVoice(root, 'shop', 'work', 'ru'), 'Секретарь')
  assert.equal(p.draftVoice(root, 'shop', 'build', 'ru'), 'Строитель', 'the Secretary is not a voice of a build')
  v.rememberVoice(root, 'shop', { kind: 'matter', line: '📁 Покупка дома', mode: 'build', matter: true })
  assert.equal(p.draftVoice(root, 'shop', 'work', 'ru'), 'Личный Штаб', 'a matter\'s voice never speaks for the face')
  assert.equal(v.nameOf('⚙️ Узел'), 'Узел')
})

test('the reply hook remembers the voice it put: the one the agent wrote, or the session\'s default', () => {
  const root = node()
  const run = (text) => execFileSync(process.execPath, [path.join(HERE, 'voice.cjs'), root, 'shop', 'work'],
    { input: JSON.stringify({ tool_name: 'mcp__plugin_telegram_telegram__reply', tool_input: { chat_id: '42', text } }) })
  run('📅 Секретарь\nВ 16:35 собеседование.')
  assert.equal(v.lastVoice(root, 'shop').kind, 'secretary')
  run('Проект готов к запуску.')
  assert.equal(v.lastVoice(root, 'shop').kind, 'hq')
})

test('a working process: one bold voiced line in its own chat — the day first, then what it does; after Stop the day again', async () => {
  const root = node()
  const s = spies()
  v.rememberVoice(root, 'shop', { kind: 'secretary', line: '📅 Секретарь', mode: 'work' })
  await p.onPre(root, 'shop', pre('Read', { file_path: '/a/day.md' }), 'work')
  const first = s.drafts().at(-1)
  assert.equal(first.body.text, '<b>✨ Секретарь смотрит на день…</b>')
  assert.equal(first.bot, 'T-shop')
  assert.equal(first.body.chat_id, 42)
  const mark = JSON.parse(readFileSync(progressFile(root, 'start-shop.json'), 'utf8'))
  writeFileSync(progressFile(root, 'start-shop.json'), JSON.stringify({ ...mark, shown: Date.now() - 5000 })) // the first seconds passed
  await p.onPre(root, 'shop', pre('Grep', { pattern: 'x' }), 'work')
  assert.equal(s.drafts().at(-1).body.text, '<b>✨ Секретарь ищет…</b>')
  assert.equal(s.drafts().at(-1).body.draft_id, first.body.draft_id, 'the same draft is redrawn')
  await p.turnEnd(root, 'shop')
  await p.onPre(root, 'shop', pre('Bash', { command: 'npm run plan' }), 'work')
  assert.equal(s.drafts().at(-1).body.text, '<b>✨ Секретарь смотрит на день…</b>')
})

test('a working process: its replies are never cleaned — no deletion, no hint, no 615-6 mark; the answer closes the draft', async () => {
  const root = node()
  const s = spies()
  await p.onPre(root, 'shop', pre('Read', { file_path: '/a/day.md' }), 'work')
  assert.ok(existsSync(progressFile(root, 'shop-42.json')))
  await p.onPost(root, 'shop', reply(100, 'Ищу…'), 'work')
  await p.onPost(root, 'shop', reply(101, 'Готово.'), 'work')
  assert.deepEqual(s.vanished, [], 'the 30-second deletion is never asked')
  assert.equal(s.calls.filter((c) => c.method === 'deleteMessage').length, 0)
  assert.equal(s.calls.filter((c) => c.method === 'sendMessage').length, 0, 'no hint') // 639: остаётся (a test counting that no hint is sent)
  assert.ok(!existsSync(progressFile(root, 'replied-shop.json')))
  assert.ok(!existsSync(progressFile(root, 'shop-42.json')), 'the draft is closed')
})

test('negative control: a build session in the same chat does clean — the earlier reply of its turn vanishes', async () => {
  const root = node()
  const s = spies()
  await p.onPrompt(root, 'shop')
  await p.onPost(root, 'shop', reply(100, 'Ищу…'), 'build')
  await p.onPost(root, 'shop', reply(101, 'Готово.'), 'build')
  assert.ok(s.vanished.some(([chat, id]) => String(chat) === '42' && id === 100), 'the interim reply 100 is deleted in 30 s')
  assert.ok(!s.vanished.some(([, id]) => id === 101), 'the summary stays')
  assert.ok(existsSync(progressFile(root, 'replied-shop.json')))
})

test('the main agent\'s chat keeps its 🧠 lines: an element it leads draws there with its name, never with a voice', async () => {
  const root = node({ ledByMain: true })
  const s = spies()
  await p.onPre(root, 'shop', pre('Read', { file_path: '/a/b.md' }), 'build')
  const d = s.drafts().at(-1)
  assert.equal(d.bot, 'T-build')
  assert.equal(d.body.chat_id, 7)
  assert.match(d.body.text, /^<pre>🧠 thinking \d\d:\d\d:\d\d shop:/)
  assert.ok(!d.body.text.includes('✨'))
})

test('behind a wall the relay carries the kind and nothing else', () => {
  const at = { node: '/usr/bin/node', relay: '/n/lib/agent-kit/hook-relay.cjs' }
  const hook = (...extra) => ({ type: 'command', command: '/opt/node', args: ['/n/lib/agent-kit/progress.cjs', '/n', 'shop', ...extra], async: true, timeout: 30 })
  assert.deepEqual(relay.relayOne(hook('work'), at).args, [at.relay, 'progress', 'work'])
  assert.deepEqual(relay.relayOne(hook(), at).args, [at.relay, 'progress'])
  assert.deepEqual(relay.planOf('/n', 'progress', 'shop', 'work').args, ['/n', 'shop', 'work'])
  assert.deepEqual(relay.planOf('/n', 'progress', 'shop', '../../x').args, ['/n', 'shop'], 'a foreign word is dropped')
})

test('the bridge: a working process gets the draft alone (no UserPromptSubmit), a build keeps 639; every kit copy carries it', () => {
  const master = path.join(CORE, 'app', '[lang]', '(architectLayer)', 'architect', 'kits', '_agent-kit', 'core', 'server', 'bridge.cjs')
  const src = readFileSync(master, 'utf8')
  const at = src.indexOf('function progressHooks(')
  const body = src.slice(at, src.indexOf('\n}\n', at) + 2)
  const progressHooks = new Function('path', 'existsSync', 'process', `${body}; return progressHooks`)(path, () => true, process)
  const work = progressHooks('shop', 'work')
  assert.equal(work.UserPromptSubmit, undefined)
  assert.deepEqual(work.PreToolUse[0].hooks[0].args.slice(-2), ['shop', 'work'])
  assert.ok(work.Stop && work.PostToolUse)
  assert.ok(progressHooks('shop', 'build').UserPromptSubmit)
  assert.match(src, /const progress = !matter \? progressHooks\(element, mode\) : null/)
  const sections = path.join(CORE, 'app', '[lang]', '(architectLayer)', 'architect')
  const copies = readdirSync(sections).map((d) => path.join(sections, d, '_agent-kit', 'server', 'bridge.cjs')).filter((f) => existsSync(f))
  assert.ok(copies.length >= 13, `kit copies found: ${copies.length}`)
  for (const f of copies) assert.ok(readFileSync(f, 'utf8').includes(body), `${path.relative(CORE, f)} carries the master's progressHooks`)
})
