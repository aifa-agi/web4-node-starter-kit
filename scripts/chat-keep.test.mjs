// 968-A4: the element's chat from its session (lib/agent-kit/memory/chat-keep.cjs) — T-A4a…d of development-docs/development-steps/
// new-steps/968/968-main.md. A temporary node with one custom element whose `scripts/chat.mjs` is a stub that records its arguments and
// environment; the session log is written in Claude Code's own shapes (measured 2026-12-14 in a live log: a Telegram message is a meta
// `user` line, one that came while the agent worked an `attachment.queued_command`, a reply's «sent (id: N)» a `tool_result`).
// No network, no data layer. Run: npm run test:chat-keep
import { createRequire } from 'node:module'
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, appendFileSync, existsSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'

const require = createRequire(import.meta.url)
const CORE = join(dirname(fileURLToPath(import.meta.url)), '..')
process.chdir(CORE)
const ck = require(join(CORE, 'lib/agent-kit/memory/chat-keep.cjs'))
const record = require(join(CORE, 'lib/agent-kit/memory/record.cjs'))
const relay = require(join(CORE, 'lib/agent-kit/hook-relay-run.cjs'))
const modes = require(join(CORE, 'lib/agent-kit/modes.cjs'))

let failed = 0
const t = async (name, fn) => { try { await fn(); console.log(`ok   ${name}`) } catch (e) { failed++; console.log(`FAIL ${name}\n     ${e.message}`) } }

// the node: a custom element «shop» with the chat command, a native «auth» without it
const W = mkdtempSync(join(tmpdir(), 'chat-keep-'))
const NODE = join(W, 'node')
const SHOP = join(NODE, 'WEB4-ITEMS', 'user', 'shop')
mkdirSync(join(SHOP, 'scripts'), { recursive: true })
mkdirSync(join(NODE, 'WEB4-ITEMS', 'core', 'auth'), { recursive: true })
mkdirSync(join(NODE, 'WEB4-ITEMS-REGISTRY'), { recursive: true })
mkdirSync(join(NODE, 'data', 'services', 'shop'), { recursive: true })
writeFileSync(join(NODE, 'WEB4-ITEMS-REGISTRY', 'web4-items.json'), JSON.stringify({ services: [{ id: 'shop', kind: 'user' }, { id: 'auth', kind: 'core' }] }))
const CALLS = join(SHOP, 'calls.jsonl')
writeFileSync(join(SHOP, 'scripts', 'chat.mjs'), `import { appendFileSync } from 'node:fs'
const a = process.argv.slice(2)
appendFileSync(${JSON.stringify(CALLS)}, JSON.stringify({ args: a, env: Object.keys(process.env) }) + '\\n')
console.log(JSON.stringify({ id: 'm-' + a[a.indexOf('--tg') + 1], chatId: a[a.indexOf('--chat') + 1], stored: true }))
`)
// the node's real layout (968-A6 live): the plugin's state of an element is data/services/<id>/channel/telegram/
const INBOX = join(NODE, 'data', 'services', 'shop', 'channel', 'telegram', 'inbox')
mkdirSync(INBOX, { recursive: true })
const PHOTO = join(INBOX, '1765700000-AgAD.jpg')
writeFileSync(PHOTO, Buffer.from([0xff, 0xd8, 0xff, 0xe0]))

// the session log, line by line
const LOG = (name) => { mkdirSync(join(W, 'claude', 'projects', '-x-shop'), { recursive: true }); return join(W, 'claude', 'projects', '-x-shop', `${name}.jsonl`) }
let clock = Date.parse('2026-12-14T10:00:00Z')
const ts = () => new Date((clock += 1000)).toISOString()
const line = (f, o) => appendFileSync(f, `${JSON.stringify(o)}\n`)
const channel = (msg, at, text, extra = '') => `<channel source="plugin:telegram:telegram" chat_id="42" message_id="${msg}" user="roma" user_id="42" ts="${at}"${extra}>\n${text}\n</channel>`
const tg = (f, msg, text, extra = '') => { const at = ts(); line(f, { type: 'user', isMeta: true, timestamp: at, message: { role: 'user', content: channel(msg, at, text, extra) } }) }
const queued = (f, msg, text, extra = '') => { const at = ts(); line(f, { type: 'attachment', timestamp: at, attachment: { type: 'queued_command', prompt: channel(msg, at, text, extra) } }) }
let use = 0
const result = (f, u, id) => line(f, { type: 'user', timestamp: ts(), message: { role: 'user', content: [{ tool_use_id: u, type: 'tool_result', content: [{ type: 'text', text: `sent (id: ${id})` }] }] } })
const reply = (f, id, text, { files, sent = true } = {}) => {
  const u = `toolu_${++use}`
  line(f, { type: 'assistant', timestamp: ts(), message: { role: 'assistant', content: [{ type: 'tool_use', id: u, name: 'mcp__plugin_telegram_telegram__reply', input: { chat_id: '42', text, ...(files ? { files } : {}) } }] } })
  if (sent) result(f, u, id)
  return u
}
const bash = (f, command, out = '') => {
  const u = `toolu_${++use}`
  line(f, { type: 'assistant', timestamp: ts(), message: { role: 'assistant', content: [{ type: 'tool_use', id: u, name: 'Bash', input: { command } }] } })
  line(f, { type: 'user', timestamp: ts(), message: { role: 'user', content: [{ tool_use_id: u, type: 'tool_result', content: out }] } })
}

const calls = () => (existsSync(CALLS) ? readFileSync(CALLS, 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l)) : [])
const reset = () => rmSync(CALLS, { force: true })
const LATER = Date.parse('2026-12-31T00:00:00Z')
const run = (f, o = {}) => ck.keep({ root: NODE, element: 'shop', transcript: f, sessionId: o.session ?? `sess-${f.split('/').pop().replace('.jsonl', '')}`, startedAt: LATER, memory: () => true, ...o })
const arg = (c, k) => c.args[c.args.indexOf(k) + 1]
const tgs = () => calls().map((c) => arg(c, '--tg'))

await t('T-A4a the person\'s photo and words, the question and the summary — never the interim line', () => {
  const f = LOG('a1'); reset()
  tg(f, 500, 'Вот фото шкафа, найди мастера', ` image_path="${PHOTO}"`)
  reply(f, 101, 'Ищу мастеров рядом…')
  reply(f, 102, 'Нашёл двоих.\n\nПозвонить первому?')
  bash(f, 'npm run projects -- event abcdefghijkl01 found "двое мастеров"')
  reply(f, 103, 'Записал в дело «Шкаф».')
  const r = run(f)
  const cs = calls()
  assert.equal(r.saved, 3)
  assert.deepEqual(tgs(), ['42:500', '42:102', '42:103'])
  assert.equal(arg(cs[0], '--author'), 'person:42'); assert.equal(arg(cs[0], '--role'), 'user'); assert.equal(arg(cs[0], '--via'), 'telegram')
  assert.equal(arg(cs[0], '--file'), PHOTO); assert.equal(arg(cs[0], '--text'), 'Вот фото шкафа, найди мастера')
  assert.equal(Number(arg(cs[0], '--at')), Date.parse('2026-12-14T10:00:01Z'), 'the person\'s time is the message\'s own ts')
  assert.equal(arg(cs[1], '--author'), 'agent'); assert.equal(arg(cs[1], '--role'), 'assistant')
  assert.ok(cs.every((c) => arg(c, '--chat') === 'abcdefghijkl01'), 'the turn wrote one file: its chat')
})

await t('989-3 who spoke: a reply opening with its voice keeps it as --sender and loses the line; none → the session\'s default; the person never', () => {
  const f = LOG('v1'); reset()
  // the reply hook saw a working session last (989-2's file): its voices are Личный Штаб and Секретарь
  mkdirSync(join(NODE, 'data', 'node', 'progress'), { recursive: true })
  writeFileSync(join(NODE, 'data', 'node', 'progress', 'voice-shop.json'), JSON.stringify({ kind: 'hq', line: '🗂 Личный Штаб', mode: 'work', at: Date.now() }))
  tg(f, 600, 'Во сколько забрать детей?')
  reply(f, 201, '*📅 Секретарь*\nВ 15:30 у ворот школы. Напомнить?')
  reply(f, 202, 'Записал в дело.')
  run(f)
  const cs = calls()
  assert.equal(cs.length, 3)
  assert.equal(cs[0].args.includes('--sender'), false, 'the person\'s words carry no sender')
  assert.equal(arg(cs[1], '--sender'), 'secretary')
  assert.equal(arg(cs[1], '--text'), 'В 15:30 у ворот школы. Напомнить?', 'the voice line leaves the stored words')
  assert.equal(arg(cs[2], '--sender'), 'hq', 'no voice line → the working session\'s default')
  // NEGATIVE control: a build session may not speak as the Secretary — the sender is the Builder, and the foreign line goes as the reply
  // hook replaces it in Telegram (989-1 withVoice): the store keeps what the person read
  writeFileSync(join(NODE, 'data', 'node', 'progress', 'voice-shop.json'), JSON.stringify({ kind: 'builder', mode: 'build', at: Date.now() }))
  const g = LOG('v2'); reset()
  tg(g, 610, 'как дела?')
  reply(g, 211, '📅 Секретарь\nпривет')
  run(g)
  assert.equal(arg(calls()[1], '--sender'), 'builder')
  assert.equal(arg(calls()[1], '--text'), 'привет')
  rmSync(join(NODE, 'data', 'node', 'progress', 'voice-shop.json'), { force: true })
})

await t('T-A4a negative control: a writer without the rule keeps «Ищу…» too — the test above would catch it', () => {
  const f = LOG('a2'); reset()
  tg(f, 510, 'привет'); reply(f, 111, 'Ищу…'); reply(f, 112, 'Готово.')
  run(f, { survive: (turn) => turn.replies.filter((x) => x.ids.length) })
  assert.deepEqual(tgs(), ['42:510', '42:111', '42:112'])
})

await t('T-A4a a reply with a file stays though not the newest; a file the element cannot read never costs the words', () => {
  const f = LOG('a3'); reset()
  tg(f, 520, 'покажи'); reply(f, 121, 'Вот макет.', { files: [PHOTO] }); reply(f, 122, 'Что-то ещё?\n\nГотово.')
  run(f)
  assert.deepEqual(tgs(), ['42:520', '42:121', '42:122'])
  assert.equal(arg(calls()[1], '--file'), PHOTO)
  const f2 = LOG('a4'); reset()
  tg(f2, 530, 'фото', ` image_path="${PHOTO}"`); reply(f2, 123, 'Вижу.')
  const seen = []
  const r = run(f2, { spawn: (cmd, args) => { seen.push(args); return args.includes('--file') ? { status: 1, stderr: 'EACCES' } : { status: 0, stdout: '{"id":"m","stored":true}' } } })
  assert.equal(r.saved, 2); assert.equal(seen.length, 3); assert.ok(!seen[1].includes('--file') && seen[1].includes('фото'))
})

await t('T-A4b the chat: a fresh came-from wins; 31 minutes old it is ignored; two files → general; reads → general; add → its id; reply --open → its chat', () => {
  const ctx = join(NODE, 'data', 'services', 'shop', 'tg-context.json')
  let f = LOG('b1'); reset()
  tg(f, 540, 'а сколько стоит?')
  writeFileSync(ctx, JSON.stringify({ at: new Date(clock - 5 * 60_000).toISOString(), path: ['Дом', 'Шкаф'], thread: 'zzzzzzzzzzzz01' }))
  bash(f, 'npm run projects -- event abcdefghijkl02 said "цена"'); reply(f, 141, 'Около 40 €.')
  run(f); assert.deepEqual(calls().map((c) => arg(c, '--chat')), ['zzzzzzzzzzzz01', 'zzzzzzzzzzzz01'])
  f = LOG('b2'); reset()
  tg(f, 550, 'и ещё')
  writeFileSync(ctx, JSON.stringify({ at: new Date(clock - 31 * 60_000).toISOString(), path: ['Дом'], thread: 'zzzzzzzzzzzz01' }))
  bash(f, 'npm run -s projects -- event abcdefghijkl02 said "ещё"'); reply(f, 151, 'Ок.')
  run(f); assert.deepEqual(calls().map((c) => arg(c, '--chat')), ['abcdefghijkl02', 'abcdefghijkl02'])
  rmSync(ctx)
  f = LOG('b3'); reset()
  tg(f, 560, 'обнови оба'); bash(f, 'npm run projects -- event abcdefghijkl02 done "x"'); bash(f, 'npm run projects -- next abcdefghijkl03 "y" --at "2026-12-15 10:00"'); reply(f, 161, 'Оба.')
  run(f); assert.ok(calls().length === 2 && calls().every((c) => arg(c, '--chat') === 'general'))
  f = LOG('b4'); reset()
  tg(f, 570, 'что там?'); bash(f, 'npm run projects -- brief abcdefghijkl02'); bash(f, 'npm run projects -- pull abcdefghijkl02'); reply(f, 171, 'Ждём.')
  run(f); assert.ok(calls().length === 2 && calls().every((c) => arg(c, '--chat') === 'general'))
  f = LOG('b5'); reset()
  tg(f, 580, 'заведи дело'); bash(f, 'npm run projects -- add life/home "Шкаф" --text "сломался ящик"', '===PROJECTS_ADDED=== newfileid0001 · 10:00 · page /ru/tg/x'); reply(f, 181, 'Завёл.')
  run(f); assert.ok(calls().length === 2 && calls().every((c) => arg(c, '--chat') === 'newfileid0001'))
  // an answer with a button (`projects reply --open`): the element kept it itself and names its chat; the person's words go beside it
  f = LOG('b6'); reset()
  tg(f, 590, 'как там шкаф?'); bash(f, 'npm run projects -- reply "Мастер придёт завтра" --chat 42 --open replyfile0001', '===PROJECTS_REPLY=== sent with 1 button(s) · message 777 · chat replyfile0001 — this message is your answer of the turn: send nothing after it')
  run(f); assert.deepEqual(calls().map((c) => [arg(c, '--tg'), arg(c, '--chat')]), [['42:590', 'replyfile0001']], 'the node never writes the element\'s own answer twice')
})

await t('T-A4c the mark: a second run writes nothing; a new turn once; a turn opened after the run began or a reply in flight waits', () => {
  const f = LOG('c1'); const session = 'sess-c1-0001'; reset()
  tg(f, 600, 'раз'); reply(f, 201, 'Один.')
  run(f, { session }); assert.equal(calls().length, 2)
  reset(); run(f, { session }); assert.equal(calls().length, 0, 'nothing twice')
  tg(f, 601, 'два'); reply(f, 202, 'Два.')
  reset(); run(f, { session }); assert.deepEqual(tgs(), ['42:601', '42:202'])
  tg(f, 602, 'три')
  reset(); run(f, { session, startedAt: clock - 500 }); assert.equal(calls().length, 0, 'the turn that opened after the Stop waits')
  const u = reply(f, 203, 'Ищу…', { sent: false })
  reset(); run(f, { session }); assert.equal(calls().length, 0, 'a reply in flight holds its turn')
  result(f, u, 203); reply(f, 204, 'Три.')
  reset(); run(f, { session }); assert.deepEqual(tgs(), ['42:602', '42:204'])
})

await t('T-A4c a turn cut by an API error (no Stop) is written at the next Stop; SessionEnd takes the last turn as it stands', () => {
  const f = LOG('c2'); const session = 'sess-c2-0001'; reset()
  tg(f, 610, 'первый'); reply(f, 211, 'Ответ.')
  tg(f, 611, 'второй'); reply(f, 212, 'Второй ответ.')
  run(f, { session }); assert.deepEqual(tgs(), ['42:610', '42:211', '42:611', '42:212'])
  tg(f, 612, 'третий')
  reset(); run(f, { session, event: 'SessionEnd', startedAt: clock - 1000 }); assert.deepEqual(tgs(), ['42:612'])
})

await t('T-A4c a message queued while the agent worked opens its own turn (as UserPromptSubmit does), and the diary reads it too', () => {
  const f = LOG('c3'); reset()
  tg(f, 620, 'собери'); reply(f, 221, 'Собираю, минут десять.'); queued(f, 621, 'погнали?'); reply(f, 222, 'Да, уже.')
  run(f); assert.deepEqual(tgs(), ['42:620', '42:221', '42:621', '42:222'])
  const q = JSON.parse(readFileSync(f, 'utf8').split('\n').find((l) => l.includes('queued_command')))
  assert.deepEqual(record.rowsOfLine(q).map((r) => [r.who, r.via, r.text]), [['person', 'telegram', 'погнали?']])
})

await t('T-A4c «не запоминай»: nothing is written and the mark moves on — turning memory on again brings nothing back', () => {
  const f = LOG('c4'); const session = 'sess-c4-0001'; reset()
  tg(f, 630, 'секрет'); reply(f, 231, 'Не запомню.')
  run(f, { session, memory: () => false }); assert.equal(calls().length, 0)
  run(f, { session }); assert.equal(calls().length, 0)
})

await t('T-A4d the wall: a walled element\'s save is the helper\'s `run` as fe-shop, with nothing of the node\'s environment', () => {
  const fake = join(W, 'fractera-element'); writeFileSync(fake, '#!/bin/sh\n', { mode: 0o755 })
  const nodeEnv = join(W, 'node.env'); writeFileSync(nodeEnv, `NODE_USER=fractera\nNODE_DIR=${NODE}\n`)
  const passwd = join(W, 'passwd'); writeFileSync(passwd, 'root:x:0:0::/root:/bin/bash\nfe-shop:x:998:997::/var/lib/fractera-el/shop:/usr/sbin/nologin\n')
  process.env.DATA_SECRET = 'node-secret-must-not-cross'; process.env.SETTINGS_SECRET = 'node-key-must-not-cross'
  const seen = []
  const f = LOG('d1'); reset()
  tg(f, 700, 'за стеной'); reply(f, 301, 'Слышу.')
  const r = run(f, { wall: { helper: fake, nodeEnv, passwd, anyPlatform: true, prefix: ['/usr/bin/sudo', '-n'] }, spawn: (cmd, args, opts) => { seen.push({ cmd, args, env: opts.env, cwd: opts.cwd }); return { status: 0, stdout: '{"id":"m1","stored":true}' } } })
  delete process.env.DATA_SECRET; delete process.env.SETTINGS_SECRET
  assert.equal(r.saved, 2); assert.equal(seen.length, 2)
  for (const s of seen) {
    const i = s.args.indexOf('--')
    assert.equal(s.cmd, '/usr/bin/sudo'); assert.deepEqual(s.args.slice(0, 4), ['-n', fake, 'run', 'shop'])
    assert.match(s.args[i + 1], /node$/); assert.deepEqual(s.args.slice(i + 2, i + 4), ['scripts/chat.mjs', 'save'])
    assert.ok(!JSON.stringify(s).includes('must-not-cross'), 'no key of the node in the call')
    assert.deepEqual(Object.keys(s.env).sort(), ['HOME', 'LANG', 'NODE_ENV', 'PATH']); assert.equal(s.cwd, SHOP)
  }
})

await t('T-A4d at home: the same small environment — the element\'s own process never sees the node\'s keys', () => {
  process.env.DATA_SECRET = 'node-secret-must-not-cross'
  const f = LOG('d2'); reset()
  tg(f, 710, 'дома'); reply(f, 124, 'Да.'); run(f)
  delete process.env.DATA_SECRET
  const [c] = calls()
  assert.ok(c && !c.env.includes('DATA_SECRET') && !c.env.includes('SETTINGS_SECRET'), c && c.env.join(','))
})

await t('T-A4d negative: no scripts/chat.mjs → no call; the main agent → no call; a photo path outside the plugin\'s inbox is dropped', () => {
  const f = LOG('d3'); reset(); tg(f, 720, 'x')
  assert.equal(ck.keep({ root: NODE, element: 'auth', transcript: f, sessionId: 'sess-d3-0001' }).skipped, 'no-chat')
  assert.equal(ck.keep({ root: NODE, element: 'build', transcript: f, sessionId: 'sess-d3-0002' }).skipped, 'element')
  assert.equal(calls().length, 0)
  const f2 = LOG('d4'); tg(f2, 730, 'смотри', ` image_path="${join(NODE, '.env.local.jpg')}"`); reply(f2, 125, 'Смотрю.'); run(f2)
  assert.ok(!calls()[0].args.includes('--file'))
  // 968-A6: a photo in ANOTHER element's inbox (the right shape, the wrong owner) is dropped too; the words stay
  const theirs = join(NODE, 'data', 'services', 'auth', 'channel', 'telegram', 'inbox'); mkdirSync(theirs, { recursive: true })
  const foreign = join(theirs, '1765700001-AgAE.jpg'); writeFileSync(foreign, Buffer.from([0xff, 0xd8]))
  reset(); const f3 = LOG('d5'); tg(f3, 740, 'чужое', ` image_path="${foreign}"`); reply(f3, 126, 'Нет.'); run(f3)
  assert.ok(!calls()[0].args.includes('--file')); assert.equal(arg(calls()[0], '--text'), 'чужое')
})

await t('968-A6 live: an album of four photos — one opens the turn, three queue — and ONE answer with a button: all four in the matter, each with its photo', () => {
  reset()
  const f = LOG('album')
  const shots = [0, 1, 2, 3].map((i) => { const p = join(INBOX, `176570010${i}-Alb${i}.jpg`); writeFileSync(p, Buffer.from([0xff, 0xd8])); return p })
  tg(f, 910, '(photo)', ` image_path="${shots[0]}"`)
  queued(f, 911, '(photo)', ` image_path="${shots[1]}"`); queued(f, 912, '(photo)', ` image_path="${shots[2]}"`); queued(f, 913, '(photo)', ` image_path="${shots[3]}"`)
  bash(f, 'npm run projects -- reply "Посмотрел фото" --chat 42 --open albumfile0001', '===PROJECTS_REPLY=== sent with 1 button(s) · message 914 · chat albumfile0001 — this message is your answer')
  const r = run(f)
  const cs = calls().filter((c) => arg(c, '--role') === 'user')
  assert.equal(cs.length, 4, JSON.stringify(r))
  assert.deepEqual(cs.map((c) => arg(c, '--chat')), Array(4).fill('albumfile0001'))
  assert.deepEqual(cs.map((c) => arg(c, '--file')), shots)
})

await t('T-B4a: a photo with no caption from the element\'s own inbox is kept as the file alone — the plugin\'s «(photo)» is not the person\'s words; outside the inbox the words stay, the only trace', () => {
  reset()
  const f = LOG('b4a')
  const own = join(INBOX, '1765700300-B4a.jpg'); writeFileSync(own, Buffer.from([0xff, 0xd8]))
  tg(f, 930, '(photo)', ` image_path="${own}"`); reply(f, 140, 'Вижу.'); run(f)
  const mine = calls().find((c) => arg(c, '--tg') === '42:930')
  assert.equal(arg(mine, '--file'), own); assert.ok(!mine.args.includes('--text'), JSON.stringify(mine.args))
  // a caption is the person's own words — kept beside the file
  reset(); const f2 = LOG('b4a-caption'); tg(f2, 931, 'Вот ящик', ` image_path="${own}"`); reply(f2, 141, 'Вижу.'); run(f2)
  assert.equal(arg(calls().find((c) => arg(c, '--tg') === '42:931'), '--text'), 'Вот ящик')
  // negative: the same placeholder with the file in another element's inbox — no file, so «(photo)» stays
  const theirs = join(NODE, 'data', 'services', 'auth', 'channel', 'telegram', 'inbox'); mkdirSync(theirs, { recursive: true })
  const foreign = join(theirs, '1765700301-B4a.jpg'); writeFileSync(foreign, Buffer.from([0xff, 0xd8]))
  reset(); const f3 = LOG('b4a-foreign'); tg(f3, 932, '(photo)', ` image_path="${foreign}"`); reply(f3, 142, 'Нет.'); run(f3)
  const c3 = calls().find((c) => arg(c, '--tg') === '42:932')
  assert.ok(!c3.args.includes('--file')); assert.equal(arg(c3, '--text'), '(photo)')
})

await t('968-A6 negative: silent turns at the end wait for their answer (nothing written, the mark held); at SessionEnd they are kept', () => {
  reset()
  const f = LOG('album-wait')
  const p = join(INBOX, '1765700200-Wait.jpg'); writeFileSync(p, Buffer.from([0xff, 0xd8]))
  tg(f, 920, 'первое'); reply(f, 131, 'Принял.')
  tg(f, 921, '(photo)', ` image_path="${p}"`); queued(f, 922, '(photo)', ` image_path="${p}"`)
  run(f, { session: 'sess-album-wait' })
  assert.deepEqual(calls().filter((c) => arg(c, '--role') === 'user').map((c) => arg(c, '--tg')), ['42:920'], 'only the answered turn')
  reset()
  run(f, { session: 'sess-album-wait', event: 'SessionEnd' })
  assert.deepEqual(calls().filter((c) => arg(c, '--role') === 'user').map((c) => arg(c, '--tg')), ['42:921', '42:922'], 'kept at the end')
})

await t('T-A4d the relay: the fixed list gains chat-keep, another folder\'s transcript is refused (818-3); the hooks of a session', async () => {
  assert.ok(relay.NAMES.includes('chat-keep'))
  const at = { node: '/usr/bin/node', relay: '/n/lib/agent-kit/hook-relay.cjs' }
  const twin = relay.relayOne({ type: 'command', command: 'node /n/lib/agent-kit/memory/chat-keep.cjs shop', async: true, timeout: 60 }, at)
  assert.equal(twin.command, '/usr/bin/node /n/lib/agent-kit/hook-relay.cjs chat-keep'); assert.equal(twin.async, true)
  assert.match(relay.planOf(CORE, 'chat-keep', 'shop', null).script, /memory[\\/]chat-keep\.cjs$/)
  const r = await relay.runRelayed({ root: CORE, id: 'shop', dir: SHOP, name: 'chat-keep', stdin: JSON.stringify({ transcript_path: join(W, 'claude', 'projects', '-somewhere-else', 's.jsonl') }) })
  assert.equal(r.ok, false); assert.match(r.error, /chat-keep refused/)
  const h = modes.memoryHooks('shop', 'build')
  assert.ok(h.Stop[0].hooks.some((x) => /chat-keep\.cjs shop$/.test(x.command) && x.async === true))
  assert.ok(h.SessionEnd[0].hooks.some((x) => /chat-keep\.cjs shop$/.test(x.command) && x.timeout === 10))
  // 910-2: one session per element (sessionMode is always «build»), so no worker branch to test; the main agent keeps only the diary
  assert.ok(!JSON.stringify(modes.memoryHooks('build', 'build')).includes('chat-keep'), 'not the main agent')
})

rmSync(W, { recursive: true, force: true })
console.log(failed ? `\n${failed} FAILED` : '\nall passed')
process.exit(failed ? 1 : 0)
