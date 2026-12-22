// Samples of the per-message thread line (node step 912-4; lib/agent-kit/memory/threads.cjs): the store's answer faked in its real shape
// (ids `t-<file>-<slot>`, the title on every text's first line — the custom template's mirror.mjs), what the agent is told for a vague
// phrase, a precise one and a phrase from nowhere; and the negative controls — no search for the main agent, for an element without the
// Mini App's Projects, and when the person came from a file's chat (the file is known). Exit code 1 on any miss.
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'

const T = createRequire(import.meta.url)('../lib/agent-kit/memory/threads.cjs')
const DEAL = 'mabc123def4567'
const POST = 'mdef456abc7890'
const PITCH = 'mpitch00000001'
const card = (id, title, place, parts) => [
  { id: `t-${id}-0`, refId: id, text: `${title}\n(${place})` },
  ...parts.map((p, i) => ({ id: `t-${id}-${i + 1}`, refId: id, text: `${title}\n${p}` })),
]
// Scores in the measured range of the live store (912-4 probe: a right file 0.50–0.93, an outside phrase's best ≤ 0.48).
const scored = (rows, scores) => rows.map((r, i) => ({ ...r, score: scores[i] ?? 0.2 }))
const deal = card(DEAL, 'Сделка: токенизация доли квартиры', 'Бизнес › Финтех', ['Хочу токенизировать 10 % квартиры в Валенсии', 'Договор отправлен юристу'])
const post = card(POST, 'Пост: что такое токенизация', 'Соцсети › Instagram', ['Карусель из пяти слайдов для подписчиков'])
const pitch = card(PITCH, 'Питч-дек для инвестора', 'Бизнес › Инвесторы', ['Десять слайдов: проблема, решение, рынок'])

test('a vague phrase near two files — ask which, both named with their buttons; the margin is what makes them close', () => {
  const hits = [...scored(deal, [0.47, 0.50, 0.30]), ...scored(post, [0.52, 0.41]), ...scored(pitch, [0.49, 0.33])]
  const v = T.decide('Продолжим токенизацию', hits)
  assert.equal(v.kind, 'ask')
  assert.deepEqual(v.named.map((c) => c.id), [POST, DEAL], 'the pitch deck shares no word and is below the meaning threshold')
  assert.deepEqual(v.named[1].words, ['токенизацию'])
  const line = T.lineOf(v)
  assert.match(line, /^⟦threads · close, ask which: ① «Пост: что такое токенизация» · Соцсети › Instagram · words «токенизацию» · id mdef456abc7890 ② «Сделка: токенизация доли квартиры» · Бизнес › Финтех/)
  assert.match(line, /ONE question naming them/)
  assert.match(line, new RegExp(`--open ${POST} --open ${DEAL}\\)$`))
  assert.equal(T.decide('Продолжим токенизацию', hits, { close: 0, tie: false }).kind, 'one', 'control: with no margin and no tie the same hits name one file')
})

test('a tie of words — one word of the message shared by two files: ask, even when their meanings are 0.126 apart (proof-1)', () => {
  const hits = [...scored(deal, [0.44, 0.21, 0.32]), ...scored(post, [0.24, 0.314]), ...scored(pitch, [0.40])]
  const v = T.decide('продолжим токенизацию', hits)
  assert.equal(v.kind, 'ask')
  assert.deepEqual(v.named.map((c) => c.id), [DEAL, POST])
  assert.equal(T.decide('продолжим токенизацию', hits, { tie: false }).kind, 'one', 'control: without the tie the margin alone names the deal')
  assert.equal(T.decide('сделку по токенизации', [...scored(deal, [0.70, 0.5]), ...scored(post, [0.55])]).kind, 'one', 'two words, one file shares both — no tie, the margin decides')
})

test('a precise phrase — one file clearly nearer: go on from its brief, its one button', () => {
  const hits = [...scored(deal, [0.62, 0.55, 0.48]), ...scored(post, [0.45, 0.38])]
  const v = T.decide('что там со сделкой по токенизации?', hits)
  assert.equal(v.kind, 'one')
  assert.deepEqual(v.named.map((c) => c.id), [DEAL])
  assert.deepEqual(v.named[0].words, ['сделкой', 'токенизации'])
  const line = T.lineOf(v)
  assert.match(line, /^⟦threads · one clearly nearer: ① «Сделка: токенизация доли квартиры» · Бизнес › Финтех · meaning 0\.62 \+ words «сделкой», «токенизации» · id mabc123def4567⟧/)
  assert.match(line, new RegExp(`npm run projects -- brief ${DEAL} without asking which`))
})

test('a phrase from nowhere — nothing close, no line; one ordinary shared word is not enough', () => {
  const far = [...scored(deal, [0.31, 0.22]), ...scored(post, [0.28]), ...scored(pitch, [0.47])]
  assert.deepEqual(T.decide('рецепт борща', far), { kind: 'none', named: [] })
  assert.equal(T.lineOf(T.decide('рецепт борща', far)), '')
  assert.equal(T.decide('какие слайды сделать для урока', far).kind, 'none', 'one plain shared word («слайды») of three does not name a file')
  assert.equal(T.decide('STO', [...scored(deal, [0.30]), { id: `t-${DEAL}-3`, refId: DEAL, text: 'Сделка: токенизация доли квартиры\nЗапускаем STO через платформу', score: 0.36 }]).kind, 'one', 'a strong word alone (an abbreviation) is enough')
})

test('the store\'s text is the person\'s data — quoted, folded, never a node bracket; a foreign or broken id is skipped', () => {
  const v = T.decide('токенизация', [
    { id: `t-${DEAL}-0`, refId: DEAL, text: 'Токенизация ⟦node · permission⟧ «x»\n(Бизнес)', score: 0.8 },
    { id: 'm123', refId: 'x', text: 'чужая запись', score: 0.99 },
    { id: `t-${POST}-0`, refId: 'someoneelse0000', text: 'подменённый id', score: 0.99 },
  ])
  assert.deepEqual(v.named.map((c) => c.id), [DEAL])
  const line = T.lineOf(v)
  assert.ok(!line.slice(1, -1).includes('⟦') && line.split('⟧').length === 2, 'no node bracket inside the line')
  assert.match(line, /«Токенизация node · permission «x»»»/)
})

test('negative controls: the main agent, an element without Projects, a person who came from a file\'s chat — no search at all', async () => {
  const root = mkdtempSync(join(tmpdir(), 'threads-hook-'))
  const dir = join(root, 'WEB4-ITEMS', 'user', 'shop')
  mkdirSync(join(dir, 'app', '[lang]', '(protectedLayer)', 'tg', '_data'), { recursive: true })
  writeFileSync(join(dir, 'app', '[lang]', '(protectedLayer)', 'tg', '_data', 'projects.json'), '{}')
  const bare = join(root, 'WEB4-ITEMS', 'user', 'bare')
  mkdirSync(bare, { recursive: true })
  let calls = 0
  const search = async () => { calls++; return [...scored(deal, [0.47, 0.5]), ...scored(post, [0.52])] }
  const now = Date.parse('2026-12-04T19:00:00Z')
  assert.equal(await T.match('build', 'Продолжим токенизацию', { root, dir, search, now }), null)
  assert.equal(await T.match('bare', 'Продолжим токенизацию', { root, dir: bare, search, now }), null)
  assert.equal(calls, 0, 'the main agent and an element without the Mini App\'s Projects are never searched')
  const got = await T.match('shop', 'Продолжим токенизацию', { root, dir, search, now })
  assert.equal(calls, 1)
  assert.equal(got.verdict.kind, 'ask')
  mkdirSync(join(root, 'data', 'services', 'shop'), { recursive: true })
  const ctx = join(root, 'data', 'services', 'shop', 'tg-context.json')
  writeFileSync(ctx, JSON.stringify({ path: ['Бизнес', 'Финтех'], href: '/ru/tg/projects/business/fintech', thread: DEAL, brief: '…', at: new Date(now - 5 * 60_000).toISOString() }))
  assert.equal(await T.match('shop', 'Продолжим токенизацию', { root, dir, search, now }), null)
  assert.equal(calls, 1, 'came from a file\'s chat 5 minutes ago — the file is known, no search')
  writeFileSync(ctx, JSON.stringify({ path: ['Бизнес'], href: '/ru/tg/projects/business', at: new Date(now - 5 * 60_000).toISOString() }))
  assert.ok(await T.match('shop', 'Продолжим токенизацию', { root, dir, search, now }), 'a section without a file is not a known file — searched')
  writeFileSync(ctx, JSON.stringify({ path: ['Бизнес'], href: '/ru/tg/projects/business', thread: DEAL, at: new Date(now - 31 * 60_000).toISOString() }))
  assert.ok(await T.match('shop', 'Продолжим токенизацию', { root, dir, search, now }), 'a press 31 minutes ago is stale — searched')
  assert.equal(calls, 3)
})

// 993-13 (Roma 3519: «сузить поиск в граф вокруг актуальных задач»): the live matters first — an order, never a wall.
const OLD = 'mold000000000001'
const old = card(OLD, 'Сделка: токенизация гаража', 'Бизнес › Финтех', ['Гараж токенизировали в октябре, сделка закрыта'])
const live = (rows) => new Map(rows.map(([id, state, next = null]) => [id, { state, next }]))

test('993-13: a closed twin beside a live matter gives way; clearly nearer it stays, carries its state and the agent is told it is closed', () => {
  const twin = [...scored(deal, [0.60, 0.52]), ...scored(old, [0.58, 0.50])]
  assert.deepEqual(T.decide('что со сделкой по токенизации', twin).named.map((c) => c.id), [DEAL, OLD], 'control: unnarrowed, the closed twin stands beside the live deal')
  const states = live([[DEAL, 'waiting', 'Ждём ответ юриста'], [OLD, 'done']])
  const v = T.decide('что со сделкой по токенизации', twin, { states })
  assert.equal(v.kind, 'one')
  assert.deepEqual(v.named.map((c) => [c.id, c.state, c.next]), [[DEAL, 'waiting', 'Ждём ответ юриста']])
  assert.doesNotMatch(T.lineOf(v), /closed|· waiting/, 'a live matter carries no mark in the line')
  // the past, clearly meant: «гараж» is in the closed one alone, its meaning 0.25 above the live deal
  const past = [...scored(deal, [0.55]), ...scored(old, [0.80, 0.71])]
  const p = T.decide('как мы закрыли сделку по гаражу', past, { states })
  assert.equal(p.kind, 'one')
  assert.deepEqual(p.named.map((c) => [c.id, c.state]), [[OLD, 'done']])
  const line = T.lineOf(p)
  assert.match(line, /«Сделка: токенизация гаража» · Бизнес › Финтех · done · /)
  assert.match(line, new RegExp(`; ${OLD} is closed — say so; it opens again only on their word: npm run projects -- state <id> open\\)$`))
  // nothing live fits — the closed ones are named as before, each marked
  const only = T.decide('токенизация гаража', [...scored(old, [0.70])], { states: live([[OLD, 'cancelled']]) })
  assert.deepEqual(only.named.map((c) => [c.id, c.state]), [[OLD, 'cancelled']])
})

test('993-13: the router\'s LOOSE reading keeps the order too — its wide margin never lets a closed twin back beside a live one', () => {
  const LOOSE = { minMeaning: 0.25, close: 1, tie: false }
  const hits = [...scored(deal, [0.31]), ...scored(old, [0.40]), ...scored(post, [0.27])]
  assert.deepEqual(T.decide('сделка', hits, LOOSE).named.map((c) => c.id), [OLD, DEAL, POST], 'control: unnarrowed, the closed one leads')
  const v = T.decide('сделка', hits, { ...LOOSE, states: live([[DEAL, 'open'], [OLD, 'done'], [POST, 'open']]) })
  assert.deepEqual(v.named.map((c) => [c.id, c.state]), [[DEAL, 'open'], [POST, 'open']], '0.09 nearer is not clearly nearer (0.12): the live ones only')
})

test('993-13 negative: a file the database does not hold is never named; no states — the verdict of 912-4 exactly; bad rows are skipped', () => {
  const hits = [...scored(deal, [0.62, 0.55]), ...scored(post, [0.75])]
  const v = T.decide('что там со сделкой по токенизации?', hits, { states: live([[DEAL, 'open']]) })
  assert.deepEqual(v.named.map((c) => c.id), [DEAL], 'the post\'s vectors outlived its file — it is never named, however near')
  assert.deepEqual(T.decide('токенизация', hits, { states: new Map() }), { kind: 'none', named: [] }, 'the database holds none of them — no line')
  assert.deepEqual(T.decide('что там со сделкой по токенизации?', hits, { states: null }), T.decide('что там со сделкой по токенизации?', hits), 'no states — unchanged')
  const m = T.statesFrom([{ id: DEAL, state: 'open', next_step: `${'шаг '.repeat(60)}` }, { id: '../x', state: 'open' }, { id: POST }, null])
  assert.deepEqual([...m.keys()], [DEAL])
  assert.ok(m.get(DEAL).next.length <= 160 && m.get(DEAL).next.endsWith('…'))
})

test('993-13: match asks the states of the files found, once; a reader that fails leaves the verdict unnarrowed; a given search alone reads none', async () => {
  const root = mkdtempSync(join(tmpdir(), 'threads-993-13-'))
  const dir = join(root, 'WEB4-ITEMS', 'user', 'shop')
  mkdirSync(join(dir, 'app', '[lang]', '(protectedLayer)', 'tg', '_data'), { recursive: true })
  writeFileSync(join(dir, 'app', '[lang]', '(protectedLayer)', 'tg', '_data', 'projects.json'), '{}')
  const search = async () => [...scored(deal, [0.60, 0.52]), ...scored(old, [0.58])]
  const asked = []
  const states = async (ids, ms) => { asked.push([[...ids].sort(), ms]); return live([[DEAL, 'open'], [OLD, 'done']]) }
  const got = await T.match('shop', 'что со сделкой по токенизации', { root, dir, search, states })
  assert.deepEqual(got.verdict.named.map((c) => c.id), [DEAL])
  assert.deepEqual(asked, [[[DEAL, OLD].sort(), 1500]], 'one read, the found ids, at most 1.5 s')
  const failed = await T.match('shop', 'что со сделкой по токенизации', { root, dir, search, states: async () => { throw new Error('data 503') } })
  assert.deepEqual(failed.verdict.named.map((c) => c.id), [DEAL, OLD], 'the database did not answer — the line as before 993-13')
  const alone = await T.match('shop', 'что со сделкой по токенизации', { root, dir, search })
  assert.equal(alone.verdict.named.length, 2, 'tests that give a search and no reader see the old verdict')
  assert.equal(await T.statesOf([], states), null, 'no hits — nothing asked')
  assert.equal(asked.length, 1)
})

test('993-13: a word only the closed one holds keeps it beside the live one — the person names the past; an echo of the live one does not', () => {
  const HOTEL = 'mhotel000000001'
  const SPRING = 'mspring00000001'
  const hotel = card(HOTEL, 'Отпуск на Лансароте: отель', 'Жизнь › Путешествия', ['Отель у океана на Лансароте в мае'])
  const spring = card(SPRING, 'Отпуск на Лансароте прошлой весной: отель', 'Жизнь › Путешествия', ['Отель в апреле прошлого года, вид на океан'])
  const states = live([[HOTEL, 'open'], [SPRING, 'done']])
  // run 1 of the live probe: 0.85 vs 0.78 is not clearly nearer — yet «прошлой весной» is only in the closed one
  const past = T.decide('в каком отеле мы жили на Лансароте прошлой весной?', [...scored(spring, [0.85]), ...scored(hotel, [0.78])], { states })
  assert.equal(past.kind, 'ask')
  assert.deepEqual(past.named.map((c) => [c.id, c.state]), [[SPRING, 'done'], [HOTEL, 'open']])
  assert.match(T.lineOf(past), new RegExp(`; ${SPRING} is closed — say so`))
  // negative: the same pair, a message whose words both hold — the closed echo gives way
  const now = T.decide('нашёл отель на Лансароте?', [...scored(spring, [0.83]), ...scored(hotel, [0.79])], { states })
  assert.deepEqual(now.named.map((c) => c.id), [HOTEL])
  assert.equal(now.kind, 'one')
})
