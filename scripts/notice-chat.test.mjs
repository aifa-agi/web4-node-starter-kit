// 968-A5: the reminder's talk from the element's own chat store (lib/node/notice-talk.cjs) — T-A5a…c of development-docs/development-
// steps/new-steps/968/968-main.md. A fake element on this machine's loopback answers `GET /api/chat` and `/api/chat/file` as the custom
// template's doors do (lib/chat/doors.mjs pageOf, lib/chat/server.ts) and only to the node's key for THAT element (element-call-key.cjs);
// the node's diary holds only the rows a case writes. No network beyond 127.0.0.1. Run: npm run test:notice-chat
import { createRequire } from 'node:module'
import http from 'node:http'
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'

const require = createRequire(import.meta.url)
const CORE = join(dirname(fileURLToPath(import.meta.url)), '..')
delete process.env.DATA_SECRET
const talk = require(join(CORE, 'lib/node/notice-talk.cjs'))
const { elementKeyOf } = require(join(CORE, 'lib/element-key.cjs'))
const win = require(join(CORE, 'lib/node/tg-app/reminder-window.cjs'))

let failed = 0
const t = async (name, fn) => { try { await fn(); console.log(`ok   ${name}`) } catch (e) { failed++; console.log(`FAIL ${name}\n     ${e.message}`) } }

const SECRET = 'notice-chat-test-secret'
const CHAT = 'abcdefghijkl01'
const OTHER = 'otherchat0001'
const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3])
const at0 = Date.parse('2026-12-14T09:00:00Z')
const id2 = (i) => `m${String(i).padStart(2, '0')}`
// 25 messages in the matter's chat (the last one with a picture), one in another chat
const chats = {
  [CHAT]: Array.from({ length: 25 }, (_, k) => ({ id: id2(k + 1), role: k % 2 ? 'assistant' : 'user', parts: [{ type: 'text', text: `реплика ${k + 1}` }, ...(k === 24 ? [{ type: 'file', mediaType: 'image/png', url: 'storage:st1' }] : [])], metadata: { at: at0 + k * 60_000, via: 'telegram', author: k % 2 ? 'agent' : 'person:42' } })),
  [OTHER]: [{ id: 'o1', role: 'user', parts: [{ type: 'text', text: 'чужое' }], metadata: { at: at0, via: 'telegram', author: 'person:42' } }],
}
let mode = 'ok'
const KEY = elementKeyOf('shop', SECRET)
let wanted = KEY
const json = (res, status, body) => { res.writeHead(status, { 'content-type': 'application/json' }); res.end(JSON.stringify(body)) }
const server = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x')
  if (mode === '404') return json(res, 404, { error: 'no such door' })
  if (req.headers['x-node-key'] !== wanted) return json(res, 401, { error: 'bad_key' })
  const q = Object.fromEntries(u.searchParams)
  if (u.pathname === '/api/chat') {
    const all = chats[q.chat] ?? []
    const n = Number(q.limit ?? 10)
    const anchor = q.around ?? q.before ?? q.after
    const i = anchor ? all.findIndex((m) => m.id === anchor) : -1
    if (anchor && i < 0) return json(res, 404, { ok: false, error: 'not-in-chat' })
    if (q.around) return json(res, 200, { ok: true, chat: q.chat, messages: [all[i]], before: i > 0, after: i < all.length - 1 })
    if (q.before) { const from = Math.max(0, i - n); return json(res, 200, { ok: true, chat: q.chat, messages: all.slice(from, i), before: from > 0, after: true }) }
    if (q.after) return json(res, 200, { ok: true, chat: q.chat, messages: all.slice(i + 1, i + 1 + n), before: true, after: i + 1 + n < all.length })
    return json(res, 200, { ok: true, chat: q.chat, messages: all.slice(-n), before: all.length > n, after: false })
  }
  if (u.pathname === '/api/chat/file' && q.message === 'm25' && q.idx === '1') { res.writeHead(200, { 'content-type': 'image/png' }); return res.end(PNG) }
  return json(res, 404, { error: 'none' })
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const PORT = server.address().port

// the node: three custom elements on the fake's port — shop, an app of its own, one whose port answers nobody
const W = mkdtempSync(join(tmpdir(), 'notice-chat-'))
writeFileSync(join(W, '.env.local'), `DATA_SECRET=${SECRET}\n`)
mkdirSync(join(W, 'WEB4-ITEMS-REGISTRY'), { recursive: true })
writeFileSync(join(W, 'WEB4-ITEMS-REGISTRY', 'web4-items.json'), JSON.stringify({ services: [
  { id: 'shop', kind: 'user', port: PORT, app: 'project' }, { id: 'own1', kind: 'user', port: PORT, app: 'own' }, { id: 'gone', kind: 'user', port: 9, app: 'project' },
] }))
mkdirSync(join(W, 'data', 'node', 'memory', 'episodes'), { recursive: true })
writeFileSync(join(W, 'data', 'node', 'memory', 'episodes', '2026-12.jsonl'), ['shop', 'gone'].map((agent) => JSON.stringify({ t: '2026-12-14T08:00:00.000Z', agent, session: 's1', who: 'person', via: 'telegram', text: 'из дневника' })).join('\n') + '\n')
const notice = (from, chat = CHAT) => ({ id: 'n1', kind: 'reminder', from, who: 'Магазин', text: `Позвонить мастеру — https://shop.example.com/ru/tg/projects/life/home/${chat}`, at: '2026-12-14T12:00:00.000Z' })
const ids = (r) => r.lines.map((l) => l.c.split(':')[2])

await t('T-A5a the first page is the matter\'s chat from the element\'s door: the latest 10, the picture by its part, the cursor by id', async () => {
  const r = await talk.talk(W, notice('shop'))
  assert.equal(r.ok, true); assert.equal(r.found, 'chat'); assert.equal(r.more, true); assert.equal(r.newer, false)
  assert.deepEqual(ids(r), Array.from({ length: 10 }, (_, k) => id2(k + 16)))
  assert.deepEqual(r.lines.at(-1).files, [{ i: 1, type: 'image/png' }]); assert.equal(r.lines.at(-1).who, 'person')
  assert.equal(r.lines[0].t, new Date(at0 + 15 * 60_000).toISOString()); assert.equal(r.lines[0].text, 'реплика 16')
})

await t('T-A5a up by `before=<id>`, down by `after=<id>`: all 25, in order, none twice', async () => {
  const seen = []
  let r = await talk.talk(W, notice('shop'))
  seen.unshift(...ids(r))
  while (r.more) { r = await talk.talk(W, notice('shop'), { before: `m:${CHAT}:${seen[0]}` }); seen.unshift(...ids(r)) }
  assert.deepEqual(seen, Array.from({ length: 25 }, (_, k) => id2(k + 1)))
  const down = await talk.talk(W, notice('shop'), { after: `m:${CHAT}:m10` })
  assert.deepEqual(ids(down), Array.from({ length: 10 }, (_, k) => id2(k + 11))); assert.equal(down.newer, true)
})

await t('T-A5a a link naming no kept chat → the diary, as today', async () => {
  const r = await talk.talk(W, notice('shop', 'nochathere0001'))
  assert.equal(r.ok, true); assert.notEqual(r.found, 'chat'); assert.deepEqual(r.lines.map((l) => l.text), ['из дневника'])
})

await t('T-A5b fallbacks: no door, an element before the store (404) → the diary; a refused key (401) is logged and falls back, never an empty talk', async () => {
  const noDoor = await talk.talk(W, notice('gone'))
  assert.deepEqual(noDoor.lines.map((l) => l.text), ['из дневника'])
  mode = '404'
  const old = await talk.talk(W, notice('shop'))
  mode = 'ok'
  assert.deepEqual(old.lines.map((l) => l.text), ['из дневника'])
  wanted = 'shop.another-key'
  const logged = []
  const log = console.log
  console.log = (...a) => logged.push(a.join(' '))
  const refused = await talk.talk(W, notice('shop'))
  console.log = log
  wanted = KEY
  assert.deepEqual(refused.lines.map((l) => l.text), ['из дневника'])
  assert.ok(logged.some((l) => /shop: its chat door refused the node's key \(401\)/.test(l)), logged.join(' | '))
})

await t('T-A5c a picture streams only for a message of that reminder\'s chat and element', async () => {
  const pic = await talk.talkFile(W, notice('shop'), `m:${CHAT}:m25`, 1)
  assert.equal(pic.ok, true); assert.equal(pic.type, 'image/png'); assert.deepEqual(Buffer.from(pic.data, 'base64'), PNG)
  assert.equal((await talk.talkFile(W, notice('shop'), `m:${CHAT}:o1`, 0)).reason, 'gone', 'negative: another chat\'s message under this chat\'s name → 404')
  assert.equal((await talk.talkFile(W, notice('shop'), `m:${OTHER}:o1`, 0)).reason, 'bad-file', 'negative: a cursor of another chat')
  assert.equal((await talk.talkFile(W, notice('own1'), `m:${CHAT}:m25`, 1)).reason, 'own-app', 'negative: an app of its own stays its owner\'s')
  assert.equal((await talk.talk(W, notice('shop'), { before: `m:${OTHER}:o1` })).reason, 'bad-cursor', 'negative: a page of another chat')
  assert.equal((await talk.talk(W, notice('own1'))).reason, 'own-app')
})

await t('the window pages by the store\'s cursor and draws pictures through the core, never by markup', () => {
  assert.ok(win.SOURCE.includes("q.before=st.lines[0].c||st.lines[0].t"))
  assert.ok(win.SOURCE.includes("call({action:'talkFile',id:n.id,c:l.c,i:f.i})"))
  assert.ok(!/innerHTML/.test(win.SOURCE) && !win.SOURCE.includes('`'))
})

await t('T-B4a the window: a kept «(photo)» beside its picture shows the picture alone; with no picture the words stay', () => {
  const pic = { type: 'file', mediaType: 'image/jpeg', url: 'storage:st9' }
  const [a] = talk.linesOf('ch1', [{ id: 'p1', role: 'user', parts: [{ type: 'text', text: '(photo)' }, pic], metadata: { at: 1 } }])
  assert.equal(a.text, ''); assert.deepEqual(a.files, [{ i: 1, type: 'image/jpeg' }])
  const [b] = talk.linesOf('ch1', [{ id: 'p2', role: 'user', parts: [{ type: 'text', text: 'Вот ящик' }, pic], metadata: { at: 2 } }])
  assert.equal(b.text, 'Вот ящик')
  const [c] = talk.linesOf('ch1', [{ id: 'p3', role: 'user', parts: [{ type: 'text', text: '(photo)' }], metadata: { at: 3 } }])
  assert.equal(c.text, '(photo)', 'no picture kept — the words are the only trace')
})

server.close()
rmSync(W, { recursive: true, force: true })
console.log(failed ? `\n${failed} FAILED` : '\nall passed')
process.exit(failed ? 1 : 0)
