// Node step 993-11-5 — the cards an element's own Mini App shows and presses: its own ones and a question of Claude Code standing in ITS terminal.
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const req = createRequire(import.meta.url)
const own = req(join(ROOT, 'lib', 'node', 'own-cards.cjs'))
const asks = req(join(ROOT, 'lib', 'node', 'person-asks.cjs'))
const page = req(join(ROOT, 'lib', 'node', 'tg-app', 'element-page.cjs'))
const root = mkdtempSync(join(tmpdir(), 'own-cards-'))
mkdirSync(join(root, 'data', 'node'), { recursive: true })
let passed = 0
const t = (name, fn) => { try { fn(); passed++; console.log(`  ✓ ${name}`) } catch (e) { process.exitCode = 1; console.log(`  ✗ ${name}\n    ${e.message}`) } }

const q = (key, by) => asks.add(root, { text: `question of ${key}`, by, check: `term:${key}`, options: [{ label: 'Go on', match: 'Continue' }], question: `account:a>b:${key}` })
const mine = asks.add(root, { text: 'its own card', by: 'kub97' })
const nodes = q('kub97', 'build')
const face = q('dqtfc--work', 'build')
const main = q('build', 'build')
const neighbour = asks.add(root, { text: 'a neighbour\'s card', by: 's1f03' })

t('a question of its own terminal asked by the node — found, by the session\'s key of any mode', () => {
  assert.deepEqual(own.questionsOf(root, 'kub97').map((a) => a.id), [nodes.id])
  assert.deepEqual(own.questionsOf(root, 'dqtfc').map((a) => a.id), [face.id])
})
t('negatives: another element, the main agent\'s question, its own card is not «the node\'s»', () => {
  assert.deepEqual(own.questionsOf(root, 's1f03'), [])
  assert.deepEqual(own.questionsOf(root, 'kub9'), [], 'an id that begins the same')
  assert.equal(own.nodeQuestion(mine, 'kub97'), false)
  assert.equal(own.terminalOf(main), 'build')
})
t('what it may press: anything on its own card, only the option on the node\'s question, nothing on a neighbour\'s', () => {
  assert.deepEqual(['done', 'option', 'attach'].map((act) => own.mayAct(mine, 'kub97', act)), [true, true, true])
  const as = { architect: true }
  assert.deepEqual(['option', 'done', 'entry', 'attach'].map((act) => own.mayAct(nodes, 'kub97', act, as)), [true, false, false, false])
  assert.equal(own.mayAct(nodes, 'kub97', 'option'), false, 'negative: a viewer who is not the architect')
  assert.equal(own.mayAct(nodes, 'kub97', 'option', { architect: 'true' }), false, 'negative: a word instead of the element\'s own verdict')
  assert.equal(own.mayAct(neighbour, 'kub97', 'option', as), false)
  assert.equal(own.mayAct(main, 'kub97', 'option', as), false, 'the main agent\'s question is never an element\'s')
  assert.equal(own.mayAct(null, 'kub97', 'option'), false)
})
t('the node\'s accounts are never told to an element: every e-mail of a question is masked, the rest of the words stay', () => {
  assert.equal(own.masked('Разговор начат под roma.b+x@mail.example.com, сейчас вход под a711@gmail.com.'), 'Разговор начат под ro…@mail.example.com, сейчас вход под a7…@gmail.com.')
  assert.equal(own.masked('Продолжить в 10:00 @kub97'), 'Продолжить в 10:00 @kub97')
  assert.equal(own.masked(null), '')
})
t('the sign-in page inside a window: with embed it speaks to its own window, never to Telegram, and its own title goes; without it — as before', () => {
  const html = page.signinHtml('ru', 'kub97')
  const post = html.slice(html.indexOf('function post('), html.indexOf('try{var th='))
  const run = (search, proxy) => {
    const said = []
    const window = { parent: { postMessage: (m) => said.push(['window', JSON.parse(m).eventType]) }, ...(proxy ? { TelegramWebviewProxy: { postEvent: (e) => said.push(['telegram', e]) } } : {}) }
    const document = { documentElement: { setAttribute: (k) => said.push(['page', k]) } }
    new Function('window', 'location', 'URLSearchParams', 'document', `${html.slice(html.indexOf('var embed='), html.indexOf('function post('))}${post};post('web_app_close')`)(window, { search }, URLSearchParams, document)
    return said
  }
  assert.deepEqual(run('?el=kub97&view=claude&embed=1', true), [['page', 'data-embed'], ['window', 'web_app_close']])
  assert.deepEqual(run('?el=kub97&view=claude', true), [['telegram', 'web_app_close']], 'negative: opened by Telegram itself')
  assert.match(html, /\[data-embed\] h1\{display:none\}/)
})
t('a stopped account in a matter\'s chat: the very words of Telegram — for the architect and for an invited person; an unknown stop says nothing', () => {
  const now = Date.parse('2026-12-22T11:58:00Z')
  const five = { kind: 'five', until: '2026-12-22T14:40:00Z', login: 'node', plan: 'max', together: 14, mainBot: null }
  const said = own.stopWords(root, 'kub97', five, { lang: 'ru', architect: true, now })
  assert.match(said, /^⏸ Агент «kub97» сейчас не ответит: исчерпан лимит 5 часов подписки Claude\.\nСброс сегодня в 14:40\.\nПодписка общая с главным агентом узла/)
  assert.match(own.stopWords(root, 'kub97', five, { lang: 'ru', now }), /Архитектор уже знает/, 'an invited person is never sent to renew the node\'s account')
  assert.match(own.stopWords(root, 'kub97', { ...five, login: 'own' }, { lang: 'en', architect: true, now }), /the 5-hour limit of your Claude subscription is used up\.\nIt resets today at 14:40\.\nIn the app/)
  assert.deepEqual([null, { ...five, kind: 'other' }, { ...five, login: 'x' }].map((s) => own.stopWords(root, 'kub97', s, { lang: 'ru' })), [null, null, null], 'negatives: nothing stands; a stop nobody knows')
})
rmSync(root, { recursive: true, force: true })
console.log(`${passed} passed`)
