// 989-1 — the voice line on every message of an element's bot. Run: node --test lib/agent-kit/voice.test.mjs
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const require = createRequire(import.meta.url)
const { withVoice, LONG } = require('./voice.cjs')
const HOOK = path.join(path.dirname(fileURLToPath(import.meta.url)), 'voice.cjs')
const unesc = (s) => s.replace(/\\([_*[\]()~`>#+\-=|{}.!\\])/g, '$1')

/** The contract of a voiced reply: it opens with the bold voice, then the agent's own text unchanged. */
function assertVoiced(out, voice, body) {
  assert.ok(out, 'the hook changed nothing')
  assert.equal(out.format, 'markdownv2')
  const [first, ...rest] = out.text.split('\n')
  assert.equal(unesc(first), `*${voice}*`)
  assert.equal(unesc(rest.join('\n')), body)
}

test('a build session without a voice gets the Builder, its text unchanged', () => {
  assertVoiced(withVoice({ chat_id: '1', text: 'Готово: подшаг 3.' }, { mode: 'build' }), '🛠 Строитель', 'Готово: подшаг 3.')
})

test('the HQ keeps the voice it chose (Секретарь)', () => {
  assertVoiced(withVoice({ chat_id: '1', text: '🗂 Секретарь\nВы на 30 минут позже.' }, { mode: 'work' }), '🗂 Секретарь', 'Вы на 30 минут позже.')
})

test('a foreign voice becomes the session default and its line goes', () => {
  assertVoiced(withVoice({ chat_id: '1', text: '🗂 Секретарь\nСборка идёт.' }, { mode: 'build' }), '🛠 Строитель', 'Сборка идёт.')
})

test('every MarkdownV2 special character of the text is escaped', () => {
  const body = 'a_b*c[d]e(f)g~h`i>j#k+l-m=n|o{p}q.r!s\\t'
  const out = withVoice({ chat_id: '1', text: body }, { mode: 'build' })
  const raw = out.text.split('\n').slice(1).join('\n')
  for (const c of '_*[]()~`>#+-=|{}.!\\') assert.ok(raw.includes(`\\${c}`), `«${c}» is not escaped`)
  assert.equal(unesc(raw), body)
})

test('a markdownv2 reply keeps its markup; only the escaped voice goes on top', () => {
  const out = withVoice({ chat_id: '1', format: 'markdownv2', text: '*жирно* и точка\\.' }, { mode: 'work' })
  assert.equal(out.text, '*🗂 Личный Штаб*\n*жирно* и точка\\.')
})

test('a long text stays plain with a plain voice line, whole', () => {
  const body = 'х'.repeat(LONG + 10)
  const out = withVoice({ chat_id: '1', text: body }, { mode: 'build' })
  assert.equal(out.format, undefined)
  assert.equal(out.text, `🛠 Строитель\n${body}`)
})

test('a matter session keeps «📁 <its matter>» and defaults to «📁 Дело»', () => {
  assertVoiced(withVoice({ chat_id: '1', text: '📁 Барселона\nБилеты взяты.' }, { mode: 'work', matter: true }), '📁 Барселона', 'Билеты взяты.')
  assertVoiced(withVoice({ chat_id: '1', text: 'Билеты взяты.' }, { mode: 'work', matter: true }), '📁 Дело', 'Билеты взяты.')
})

test('English and an empty text', () => {
  assertVoiced(withVoice({ chat_id: '1', text: 'Done.' }, { mode: 'build', lang: 'en' }), '🛠 Builder', 'Done.')
  assert.equal(withVoice({ chat_id: '1', text: '   ' }, { mode: 'build' }), null)
})

test('the hook as Claude Code runs it: a reply gets updatedInput; other tools and broken JSON get nothing, exit 0', () => {
  const run = (input) => execFileSync(process.execPath, [HOOK, '/nowhere', 'kub97', 'build'], { input, encoding: 'utf8' })
  const out = JSON.parse(run(JSON.stringify({ tool_name: 'mcp__plugin_telegram_telegram__reply', tool_input: { chat_id: '1', text: 'Привет' } })))
  assert.equal(out.hookSpecificOutput.hookEventName, 'PreToolUse')
  assertVoiced(out.hookSpecificOutput.updatedInput, '🛠 Строитель', 'Привет')
  assert.equal(run(JSON.stringify({ tool_name: 'Bash', tool_input: { command: 'ls' } })), '')
  assert.equal(run('{not json'), '')
})

test('NEGATIVE CONTROL: a hook that changes nothing fails the contract', () => {
  const noop = (input) => input
  assert.throws(() => assertVoiced(noop({ chat_id: '1', text: 'Готово.' }), '🛠 Строитель', 'Готово.'))
})
