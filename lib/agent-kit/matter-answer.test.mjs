// 993-5 hole 5 — the secretary's answer reaches the feed (Roma 2026-12-20, Telegram 3315, 3321). No network: the code's own card is a spy.
// Run: node --test lib/agent-kit/matter-answer.test.mjs
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'

const require = createRequire(import.meta.url)
const m = require('./matter-answer.cjs')

// the template's own task line (lib/matters/hand.mjs handTask, workshop b521aca) — with a Telegram chat and without one
const WITH = 'The person wrote in the element\'s main Telegram feed … Answer them: npm run projects -- reply "<your answer>" --gist "<one paragraph of its gist>" --chat 9296863226 --open mxpdvinxf903a71f.'
const WITHOUT = 'The person wrote … Answer them: only in this talk, no Telegram — npm run chat -- save --chat mxpdvinxf903a71f --via node --author executor --role assistant --text "<your answer>".'
const SAVE = 'npm run chat -- save --chat mxpdvinxf903a71f --via node --author executor --role assistant --text "Похоже, всё сходится"'
const REPLY = 'npm run projects -- reply "Похоже" --gist "Уголки для ящика" --chat 9296863226 --open mxpdvinxf903a71f'

test('replyOf: the Telegram chat and the file from the task; none without a chat, none for another file', () => {
  assert.deepEqual(m.replyOf(WITH, 'mxpdvinxf903a71f'), { tg: '9296863226', file: 'mxpdvinxf903a71f' })
  assert.equal(m.replyOf(WITHOUT, 'mxpdvinxf903a71f'), null, 'negative: a task with no Telegram chat is left alone')
  assert.equal(m.replyOf(WITH, 'otherfile123'), null, 'negative: a command for another file')
  const merged = `${WITH}\n\n${WITH.replace('9296863226', '111')}`
  assert.equal(m.replyOf(merged, 'mxpdvinxf903a71f').tg, '111', 'merged jobs: the last command wins')
})

test('talkOnly / sendsCard: the executor\'s answer saved only in the talk is caught; a card or a note is not', () => {
  assert.equal(m.talkOnly(SAVE), true)
  assert.equal(m.talkOnly('node scripts/chat.mjs save --chat x1234 --role assistant --text "a"'), true)
  assert.equal(m.talkOnly('npm run chat -- load --chat mxpdvinxf903a71f --limit 30'), false, 'negative: reading the talk')
  assert.equal(m.talkOnly('npm run chat -- save --chat x1234 --role user --text "a"'), false, 'negative: not the executor\'s answer')
  assert.equal(m.talkOnly(REPLY), false)
  assert.equal(m.sendsCard(REPLY), true)
  assert.equal(m.sendsCard(SAVE), false)
  assert.equal(m.sendsCard('npm run projects -- event x decided "y" 2>&1 | tail -1; npm run projects -- reply "Понял.\n\n1. Очисти.\n2. Заполни." --gist "g" --chat 9296863226 --open mxpdvinxf903a71f'), true, '✗ 23:59: an answer of several lines')
})

// ✗ 2026-12-22 11:04, kub97, Roma's real matter: the secretary wrote npm the short way — its card went out, the Stop hook held it as unsent
const SHORT = ['npm run -s', 'npm run --silent', 'npm -s run', 'npm --prefix /x/kub97 run', 'npm --loglevel=error run -s']
test('npm\'s short forms are the same command: a card sent with -s counts, a talk-only save with -s is refused', () => {
  for (const npm of SHORT) {
    assert.equal(m.sendsCard(REPLY.replace('npm run', npm)), true, npm)
    assert.equal(m.talkOnly(SAVE.replace('npm run', npm)), true, npm)
  }
  assert.equal(m.sendsCard(REPLY.replace('npm run projects', 'npm run projects -s')), true, 'a flag after the script\'s name')
  const t = transcript([call('s', REPLY.replace('npm run', 'npm run -s')), result('s', '===PROJECTS_REPLY=== the matter\'s message'), said('Обновил чек-лист.')])
  assert.equal(m.answer({ event: 'stop', tg: '9296863226', file: 'mxpdvinxf903a71f', input: { transcript_path: t, stop_hook_active: false }, send: () => ({ ok: true }) }), null, 'the real case: nothing is held')
  for (const other of ['npm run projectsx -- reply "a" --chat 1', 'npm run -s projects reply "a" --chat 1', 'npm run -s chat -- load --chat x1234', 'npm run -s projects -- brief x --chat 1']) {
    assert.equal(m.sendsCard(other), false, `negative: ${other}`)
    assert.equal(m.talkOnly(other), false, `negative: ${other}`)
  }
})

test('pre: the talk-only save is refused with the task\'s command; anything else passes', () => {
  const a = m.answer({ event: 'pre', tg: '9296863226', file: 'mxpdvinxf903a71f', input: { tool_name: 'Bash', tool_input: { command: SAVE } } })
  assert.equal(a.hookSpecificOutput.permissionDecision, 'deny')
  assert.match(a.hookSpecificOutput.permissionDecisionReason, /projects -- reply .* --chat 9296863226 --open mxpdvinxf903a71f/)
  assert.equal(m.answer({ event: 'pre', tg: '9296863226', file: 'mxpdvinxf903a71f', input: { tool_name: 'Bash', tool_input: { command: REPLY } } }), null)
  assert.equal(m.answer({ event: 'pre', tg: '9296863226', file: 'mxpdvinxf903a71f', input: { tool_name: 'Read', tool_input: { file_path: SAVE } } }), null)
  assert.equal(m.answer({ event: 'pre', tg: 'undefined', file: 'mxpdvinxf903a71f', input: { tool_name: 'Bash', tool_input: { command: SAVE } } }), null, 'negative: no target — no hold')
})

/** A transcript: an older run that sent its card, then the node's new task, then what this run did. */
function transcript(rows) {
  const dir = mkdtempSync(path.join(tmpdir(), 'matter-answer-'))
  const f = path.join(dir, 't.jsonl')
  const old = [
    { type: 'user', message: { content: '⟦node · matter-run · words · 03:00⟧ old task' } },
    { type: 'assistant', message: { content: [{ type: 'tool_use', id: 'old1', name: 'Bash', input: { command: REPLY } }] } },
    { type: 'user', message: { content: [{ type: 'tool_result', tool_use_id: 'old1', content: '===PROJECTS_REPLY=== the matter\'s card' }] } },
    { type: 'user', message: { content: `⟦node · matter-run · words · 22:42⟧ ${WITH}` } },
  ]
  writeFileSync(f, [...old, ...rows].map((r) => JSON.stringify(r)).join('\n') + '\n')
  return f
}
const said = (text) => ({ type: 'assistant', message: { content: [{ type: 'text', text }] } })
const call = (id, command) => ({ type: 'assistant', message: { content: [{ type: 'tool_use', id, name: 'Bash', input: { command } }] } })
const result = (id, content) => ({ type: 'user', message: { content: [{ type: 'tool_result', tool_use_id: id, content }] } })

test('runOf: only THIS run counts, and a card counts only when it answered ===PROJECTS_REPLY===', () => {
  assert.deepEqual(m.runOf(transcript([call('a', SAVE), result('a', 'saved'), said('Похоже, всё сходится. Сверь длину шурупа.')])), { sent: false, last: 'Похоже, всё сходится. Сверь длину шурупа.' }, 'negative: the older run\'s card is not this run\'s')
  assert.equal(m.runOf(transcript([call('b', REPLY), result('b', '===PROJECTS_REPLY=== the matter\'s card · ok')])).sent, true)
  assert.equal(m.runOf(transcript([call('c', REPLY), result('c', 'not sent — 400')])).sent, false, 'negative: a refused card')
})

test('stop: held once; the second end with no card → the code sends the last words itself; a sent card → nothing', () => {
  const t = transcript([said('Похоже, всё сходится: уголки нужны для ремонта ящика 🔧 Сверь длину шурупа.')])
  const sent = []
  const send = (text, gist) => { sent.push({ text, gist }); return { ok: true } }
  const first = m.answer({ event: 'stop', tg: '9296863226', file: 'mxpdvinxf903a71f', input: { transcript_path: t, stop_hook_active: false }, send })
  assert.equal(first.decision, "block")
  assert.match(first.reason, /--chat 9296863226 --open mxpdvinxf903a71f/)
  assert.equal(sent.length, 0, 'the first end: the model answers itself')
  assert.equal(m.answer({ event: 'stop', tg: '9296863226', file: 'mxpdvinxf903a71f', input: { transcript_path: t, stop_hook_active: true }, send }), null)
  assert.equal(sent.length, 1)
  assert.equal(sent[0].text, 'Похоже, всё сходится: уголки нужны для ремонта ящика 🔧 Сверь длину шурупа.')
  assert.equal(sent[0].gist, 'Похоже, всё сходится: уголки нужны для ремонта ящика 🔧 Сверь длину шурупа.', 'an emoji ends no sentence: the gist is the first one, ≤ 90')
  const done = transcript([call('d', REPLY), result('d', '===PROJECTS_REPLY=== ok'), said('Отправил.')])
  assert.equal(m.answer({ event: 'stop', tg: '9296863226', file: 'mxpdvinxf903a71f', input: { transcript_path: done, stop_hook_active: false }, send }), null, 'negative: a sent card is never sent again')
  assert.equal(sent.length, 1)
})

test('stop: the words after the node\'s hold are the model\'s talk to the hook — the card carries the answer written before it', () => {
  const t = transcript([said('Сверло по дереву 3 мм под саморез 3,5 мм.'), { type: 'user', message: { content: 'Stop hook feedback:\n⟦node · matter-answer⟧ Your answer has not reached the person' } }, said('I\'m not sending this through the command.')])
  const sent = []
  m.answer({ event: 'stop', tg: '9296863226', file: 'mxpdvinxf903a71f', input: { transcript_path: t, stop_hook_active: true }, send: (text, gist) => { sent.push({ text, gist }); return { ok: true } } })
  assert.deepEqual(sent, [{ text: 'Сверло по дереву 3 мм под саморез 3,5 мм.', gist: 'Сверло по дереву 3 мм под саморез 3,5 мм.' }], 'negative: never «I\'m not sending this»')
})

// ✗ 2026-12-20 23:59 (Roma 3353: the same card three times): the reply piped into `tail -1` — no marker in its output, the card WAS sent
test('a card whose output lost the marker (a pipe) is still sent — never held, never sent again; a refusal is not', () => {
  const piped = transcript([call('p', `${REPLY} 2>&1 | tail -1`), result('p', 'Сделать из этого пошаговую инструкцию?'), said('Понял.')])
  assert.equal(m.runOf(piped).sent, true)
  const sentByCode = []
  assert.equal(m.answer({ event: 'stop', tg: '9296863226', file: 'mxpdvinxf903a71f', input: { transcript_path: piped, stop_hook_active: false }, send: () => { sentByCode.push(1); return { ok: true } } }), null)
  assert.equal(sentByCode.length, 0)
  const failed = transcript([call('q', REPLY), { type: 'user', message: { content: [{ type: 'tool_result', tool_use_id: 'q', content: 'not sent — 400', is_error: true }] } }])
  assert.equal(m.runOf(failed).sent, false, 'negative: a refused card is held')
})

// ✗ 2026-12-21 14:06 (Roma 3396/3397): «ремонта:\\n\\n- ПВА» reached the feed and the talk — the element's command gets real line breaks
test('realBreaks: a literal \\n of the element\'s own command becomes a line break, allowed as rewritten; anything else is left as it is', () => {
  const c = 'npm run projects -- reply "Понял:\\n\\n- ПВА" --gist "g" --chat 9296863226 --open mxpdvinxf903a71f'
  assert.equal(m.realBreaks(c), 'npm run projects -- reply "Понял:\n\n- ПВА" --gist "g" --chat 9296863226 --open mxpdvinxf903a71f')
  const a = m.answer({ event: 'pre', tg: '9296863226', file: 'mxpdvinxf903a71f', input: { tool_name: 'Bash', tool_input: { command: c, description: 'd' } } })
  assert.equal(a.hookSpecificOutput.permissionDecision, 'allow')
  assert.equal(a.hookSpecificOutput.updatedInput.command.includes('\\n'), false)
  assert.equal(a.hookSpecificOutput.updatedInput.description, 'd', 'the rest of the input stays')
  assert.equal(m.realBreaks('printf "a\\nb"'), 'printf "a\\nb"', 'negative: not the element\'s command')
  assert.equal(m.answer({ event: 'pre', tg: '9296863226', file: 'mxpdvinxf903a71f', input: { tool_name: 'Bash', tool_input: { command: REPLY } } }), null, 'negative: no \\n — untouched')
})

test('stepOf: the secretary\'s step in the person\'s words', () => {
  assert.equal(m.stepOf('npm run projects -- brief x; npm run chat -- load --chat x --limit 12'), 'читает дело')
  assert.equal(m.stepOf(REPLY), 'пишет ответ')
  assert.equal(m.stepOf('npm run projects -- hand x "сайт" --kind build --chat 1'), 'передаёт строителю')
  assert.equal(m.stepOf('ls'), 'работает')
  assert.equal(m.stepOf('npm run -s projects -- brief x', 'en'), 'reads the matter', 'the person of another language reads English, never Russian')
})

test('993-11-2 stepsOfRun: the status gets the keys of THIS run\'s draft — another conversation, an older run of the same one, a strange key: nothing', async () => {
  const { mkdtempSync, mkdirSync, writeFileSync, readFileSync } = await import('node:fs')
  const root = mkdtempSync(path.join(tmpdir(), 'secretary-steps-'))
  const dir = path.join(root, 'data', 'services', 'kub97', 'channel', 'telegram')
  mkdirSync(dir, { recursive: true })
  writeFileSync(path.join(dir, '.env'), 'TELEGRAM_BOT_TOKEN=T\n')
  writeFileSync(path.join(dir, 'zone.json'), JSON.stringify({ tz: 'Asia/Tokyo' }))
  writeFileSync(path.join(dir, 'person.json'), JSON.stringify({ lang: 'en' }))
  const texts = []
  const call = async (token, method, body) => { texts.push(body.text); return { ok: true } }
  const S = '11111111-1111-4111-8111-111111111111', FILE = 'mxpdvinxf903a71f'
  const at = Date.UTC(2026, 11, 22, 11, 3, 21)
  const step = (command, now) => m.drawStep({ root, element: 'kub97', tg: '42', file: FILE, session: S, command, call, now })
  await step('npm run projects -- brief x', at)
  await step('npm run chat -- load --chat x', at + 1000)
  await step('npm run projects -- artifact x /Users/secret/page.html', at + 6000)
  assert.deepEqual(m.stepsOfRun(root, 'kub97', FILE, S, at), [{ t: at, key: 'read' }, { t: at + 6000, key: 'page' }], 'the same step twice in a row is one line')
  assert.match(texts.at(-1), /thinking 20:03:21 secretary:\s+reads the matter[\s\S]*20:03:27 secretary:\s+prepares a page/, 'the draft: the person\'s language and their wall')
  assert.deepEqual(m.stepsOfRun(root, 'kub97', FILE, '22222222-2222-4222-8222-222222222222', at), [], 'negative: another conversation\'s file is never shown')
  assert.deepEqual(m.stepsOfRun(root, 'kub97', FILE, S, at + 60_000), [], 'negative: the steps of an older run of the same conversation')
  assert.deepEqual(m.stepsOfRun(root, 'kub97', '../../x', S, at), [], 'negative: not a file\'s id')
  const f = path.join(root, 'data', 'node', 'progress', `secretary-kub97-${FILE}.json`)
  assert.doesNotMatch(readFileSync(f, 'utf8'), /secret\/page|artifact x/, 'negative: the file holds words of the set — never the command')
  writeFileSync(f, JSON.stringify({ session: S, lines: [{ t: at, key: 'rm -rf', what: 'x' }, { key: 'read' }, { t: at, key: 'answer' }] }))
  assert.deepEqual(m.stepsOfRun(root, 'kub97', FILE, S, 0), [{ t: at, key: 'answer' }], 'negative: a key outside the set and a line without its time are dropped')
})

test('drawStep and dropHandLines: one draft per run with its lines; the hand line goes once every matter it named answered', async () => {
  const { mkdtempSync, mkdirSync, writeFileSync, readFileSync } = await import('node:fs')
  const root = mkdtempSync(path.join(tmpdir(), 'secretary-draft-'))
  mkdirSync(path.join(root, 'data', 'services', 'kub97', 'channel', 'telegram'), { recursive: true })
  writeFileSync(path.join(root, 'data', 'services', 'kub97', 'channel', 'telegram', '.env'), 'TELEGRAM_BOT_TOKEN=T\n')
  const calls = []
  const call = async (token, method, body) => { calls.push({ token, method, body }); return { ok: true } }
  const S = '11111111-1111-4111-8111-111111111111'
  await m.drawStep({ root, element: 'kub97', tg: '42', file: 'mxpdvinxf903a71f', session: S, command: 'npm run projects -- brief x', call })
  await m.drawStep({ root, element: 'kub97', tg: '42', file: 'mxpdvinxf903a71f', session: S, command: REPLY, call })
  assert.equal(calls.length, 2)
  assert.ok(calls.every((c) => c.method === 'sendMessageDraft' && c.body.chat_id === '42'))
  assert.equal(calls[0].body.draft_id, calls[1].body.draft_id, 'one draft for the run')
  assert.match(calls[1].body.text, /читает дело[\s\S]*пишет ответ/)
  calls.length = 0
  writeFileSync(path.join(root, 'data', 'node', 'progress', 'hand-kub97.json'), JSON.stringify([
    { id: 7, chat: '42', matters: ['mxpdvinxf903a71f'], at: Date.now() },
    { id: 8, chat: '42', matters: ['mxpdvinxf903a71f', 'otherfile1234'], at: Date.now() },
    { id: 9, chat: '42', matters: ['otherfile1234'], at: Date.now() }]))
  assert.equal(await m.dropHandLines({ root, element: 'kub97', file: 'mxpdvinxf903a71f', call }), 1)
  assert.deepEqual(calls.map((c) => [c.method, c.body.message_id]), [['deleteMessage', 7]])
  const left = JSON.parse(readFileSync(path.join(root, 'data', 'node', 'progress', 'hand-kub97.json'), 'utf8'))
  assert.deepEqual(left.map((l) => l.id), [8, 9], 'negative: a line naming another matter not yet answered stays')
  assert.equal(await m.dropHandLines({ root, element: 'kub97', file: 'otherfile1234', call }), 2, 'the second matter answered — both lines naming it go')
})

test('gistOf: the first sentence, at most 90 characters', () => {
  assert.equal(m.gistOf('Да. Потом ещё.'), 'Да.')
  assert.equal(m.gistOf('**Жирный** ответ без точки'), 'Жирный ответ без точки')
  assert.ok(m.gistOf('а'.repeat(200)).length <= 90)
})
