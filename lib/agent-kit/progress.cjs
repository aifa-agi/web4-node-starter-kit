// 615-2 — ХОД РАБОТЫ АГЕНТА В TELEGRAM: хук Claude Code (async) на каждое действие сессии с каналом; его ставит мост (`bridge.cjs`).
//
// Владелец 2026-10-30: «можем ли мы в Telegram чат пробрасывать очень сжатые и короткие фрагменты похожие на это буквально потри слова на
// каждое событие с временем?»; формат — «-thinking 13:37:23 fractera-picture-generator: …»; вид — «varian 2 is best» (блок кода, 🧠).
// ✗ Чем вызвано: 13:22–13:24 главный агент 2,5 минуты работал над ответом, а человек в Telegram не видел ничего.
//
// Как: событие → фраза из словаря по виду действия (мыслей модели в стенограмме нет — секции thinking пустые, замер 615) → строка в
// состоянии чата → черновик `sendMessageDraft` (Bot API: личный чат, тот же draft_id перерисовывается, «temporary 30-second preview»).
// 🔒 Сырые команды, пути и тексты не уходят никогда — только слова словаря, имя навыка или файла, номер элемента.
// 🔒 Ответ агента (`reply` канала) закрывает черновик: следующее действие начинает новый. Черновик старше 30 с — тоже новый.
// 🔒 Не чаще раза в секунду на чат: отправляет последняя записанная строка. Ошибки молчат — ход не вправе мешать агенту.
// Запуск (мост, exec-вид): node progress.cjs <корень узла> <элемент> [build|work|messenger] ; JSON события — stdin. Ноль токенов модели.
// 989-2: третий аргумент — вид сессии: голос черновика (`voices.cjs`) и `work` — рабочий процесс, ему только черновик, без чистки 639.

const fs = require('node:fs')
const path = require('node:path')
const voicesLib = require('./voices.cjs')
const reminderFollow = require('./reminder-follow.cjs')

const PLUGIN_TOOL = 'mcp__plugin_telegram_telegram__'
const KEEP = 6
const DRAFT_LIFE_MS = 30_000
const GAP_MS = 1000

const readJson = (f, fb) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')) } catch { return fb } }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const base = (p) => String(p ?? '').replace(/\\/g, '/').replace(/\/+$/, '').split('/').pop()
const short = (s, n = 40) => { const t = String(s ?? '').replace(/["'`$<>{}|\\]/g, '').replace(/\s+/g, ' ').trim(); return t.length > n ? `${t.slice(0, n - 1)}…` : t }

// Словарь: функции от аргумента (что именно), en и ru; прочие языки — переводом таблицы (411-2), иначе en.
const PHRASES = {
  en: {
    find: (a) => `looking for an element «${a}»`, contacts: () => 'looking at the node', card: (a) => `reading the card of ${a}`,
    task: (a) => `passing a task to ${a}`, state: () => 'checking the elements', create: () => 'creating an element', supervise: (a) => `leading ${a}`,
    person: () => 'checking the channel', close: (a) => `turning off ${a}`, done: () => 'finishing', remember: () => 'remembering', remind: () => 'recalling',
    lagrix: () => 'looking at Lagrix', needs: () => 'reading requests', skillsBase: () => 'searching the skills base', trust: (a) => `trusting the folder of ${a}`,
    passport: () => 'reading my passport', neighbour: () => 'looking for a neighbour', history: () => 'reading the history',
    npm: (a) => `running ${a}`, git: (a) => `git ${a}`, push: () => 'sending to GitHub', script: (a) => `running ${a}`, door: () => 'calling a node door',
    list: () => 'looking at files', readFile: (a) => `reading ${a}`, readSkill: (a) => `reading the skill ${a}`, search: () => 'searching the files',
    edit: (a) => `editing ${a}`, skill: (a) => `skill ${a}`, web: (a) => `reading ${a}`, webSearch: () => 'searching the web', tool: () => 'loading a tool',
    reply: () => 'writing the answer', react: () => 'reacting', attachment: () => 'opening the attachment', editMessage: () => 'editing the message',
    command: () => 'running a command', work: () => 'working', replyCore: () => 'answering the main agent', mainAgent: 'main agent',
    workflow: () => 'running a workflow of agents', subagent: () => 'handing a part to a subagent',
    siteOpen: (a) => `opening ${a}`, screenLook: () => 'looking at the screen', typing: () => 'typing', scrolling: () => 'scrolling',
    clicking: () => 'clicking', browser: () => 'working in the browser', tabOpen: () => 'opening a tab', tabClose: () => 'closing a tab',
    pageRead: () => 'reading the page', formFill: () => 'filling in the form', batch: () => 'doing several steps', upload: () => 'uploading a file',
    recording: () => 'recording the screen', pageScript: () => 'running a page script', console: () => 'reading the console',
    hint: () => 'You can manage me with commands:\n– off (end the session)\n– review (we will improve my skills)\n– commands (learn how to manage me)',
    relayBot: (a, b) => `This is the fourth time you talk to agent ${a} through me. If the questions are for it, write to it directly: @${b}. It is faster and cheaper: no retelling by me. If you lead several agents at once, stay here — I keep them together.`,
    relayLink: (a, l) => `This is the fourth time you talk to agent ${a} through me. It has no bot of its own yet — connect one here: ${l}. Then you can write to it directly: faster and cheaper, no retelling by me. If you lead several agents at once, stay here — I keep them together.`,
  },
  ru: {
    find: (a) => `ищу элемент «${a}»`, contacts: () => 'смотрю узел', card: (a) => `смотрю карточку ${a}`,
    task: (a) => `передаю задачу ${a}`, state: () => 'смотрю элементы', create: () => 'создаю элемент', supervise: (a) => `веду ${a}`,
    person: () => 'проверяю канал', close: (a) => `выключаю ${a}`, done: () => 'заканчиваю', remember: () => 'запоминаю', remind: () => 'вспоминаю',
    lagrix: () => 'смотрю сеть Lagrix', needs: () => 'читаю запросы', skillsBase: () => 'ищу в базе навыков', trust: (a) => `подтверждаю папку ${a}`,
    passport: () => 'узнаю себя', neighbour: () => 'ищу соседа', history: () => 'читаю историю',
    npm: (a) => `запускаю ${a}`, git: (a) => `git ${a}`, push: () => 'отправляю в GitHub', script: (a) => `запускаю ${a}`, door: () => 'обращаюсь к двери узла',
    list: () => 'смотрю файлы', readFile: (a) => `читаю ${a}`, readSkill: (a) => `читаю навык ${a}`, search: () => 'ищу в файлах',
    edit: (a) => `правлю ${a}`, skill: (a) => `навык ${a}`, web: (a) => `читаю ${a}`, webSearch: () => 'ищу в интернете', tool: () => 'подключаю инструмент',
    reply: () => 'пишу ответ', react: () => 'ставлю реакцию', attachment: () => 'открываю вложение', editMessage: () => 'правлю сообщение',
    command: () => 'выполняю команду', work: () => 'работаю', replyCore: () => 'отвечаю главному агенту', mainAgent: 'главный агент',
    workflow: () => 'запускаю рабочий процесс агентов', subagent: () => 'передаю часть субагенту',
    siteOpen: (a) => `открываю ${a}`, screenLook: () => 'смотрю на экран', typing: () => 'ввожу текст', scrolling: () => 'листаю',
    clicking: () => 'нажимаю', browser: () => 'работаю в браузере', tabOpen: () => 'открываю вкладку', tabClose: () => 'закрываю вкладку',
    pageRead: () => 'читаю страницу', formFill: () => 'заполняю форму', batch: () => 'делаю несколько действий', upload: () => 'загружаю файл',
    recording: () => 'записываю экран', pageScript: () => 'выполняю скрипт на странице', console: () => 'смотрю консоль',
    // 615-4: текст владельца (2026-10-30 15:18, «need update tiis texts»)
    hint: () => 'Вы можете управлять мной при помощи команд:\n– выключить (завершить сессию)\n– разбор (мы будем улучшать мои навыки)\n– команды (узнайте как мною управлять)',
    // 615-5: текст одобрен владельцем («да, добавь 615-5 с этим текстом»); ссылка — с доменом узла («поставь нормальную ссылку», 15:18)
    relayBot: (a, b) => `Вы уже четвёртый раз говорите с агентом ${a} через меня. Если вопросы к нему — пишите ему напрямую: @${b}. Так быстрее и дешевле: без моих пересказов. Если ведёте сразу несколько агентов, оставайтесь здесь — я держу их вместе.`,
    relayLink: (a, l) => `Вы уже четвёртый раз говорите с агентом ${a} через меня. Своего бота у него пока нет — подключите его здесь: ${l}. Тогда сможете писать ему напрямую: так быстрее и дешевле, без моих пересказов. Если ведёте сразу несколько агентов, оставайтесь здесь — я держу их вместе.`,
  },
}

const NPM = { find: 'find', contacts: 'contacts', card: 'card', task: 'task', state: 'state', create: 'create', supervise: 'supervise', person: 'person',
  close: 'close', done: 'done', remember: 'remember', remind: 'remind', lagrix: 'lagrix', needs: 'needs', need: 'needs', 'skills-base': 'skillsBase',
  skills: 'skillsBase', trust: 'trust', passport: 'passport', a2a: 'neighbour', evolution: 'history', 'reply-core': 'replyCore' }
const WITH_ID = new Set(['card', 'task', 'supervise', 'close', 'trust'])

/** Событие → [ключ словаря, аргумент]. Только слова словаря и короткие имена — ни команд, ни путей целиком. */
function phraseOf(tool, input) {
  // 616-1: действия браузера (Claude in Chrome) — словами, а не «работаю»; сайт — только имя хоста
  if (tool.startsWith('mcp__claude-in-chrome__')) {
    const t = tool.slice('mcp__claude-in-chrome__'.length)
    if (t === 'navigate') { try { return ['siteOpen', new URL(String(input?.url)).hostname] } catch { return ['siteOpen', 'site'] } }
    if (t === 'computer') {
      const a = String(input?.action ?? '')
      return [a === 'screenshot' ? 'screenLook' : a === 'type' ? 'typing' : /scroll/.test(a) ? 'scrolling' : /click|key/.test(a) ? 'clicking' : 'browser']
    }
    return [{ tabs_context_mcp: 'tabOpen', tabs_create_mcp: 'tabOpen', tabs_close_mcp: 'tabClose', read_page: 'pageRead', get_page_text: 'pageRead',
      find: 'pageRead', form_input: 'formFill', browser_batch: 'batch', file_upload: 'upload', upload_image: 'upload', gif_creator: 'recording',
      javascript_tool: 'pageScript', read_console_messages: 'console', read_network_requests: 'console' }[t] ?? 'browser']
  }
  if (tool.startsWith(PLUGIN_TOOL)) {
    const t = tool.slice(PLUGIN_TOOL.length)
    return [{ reply: 'reply', react: 'react', download_attachment: 'attachment', edit_message: 'editMessage' }[t] ?? 'work']
  }
  if (tool === 'Bash' || tool === 'PowerShell') {
    const cmd = String(input?.command ?? '')
    const npm = /\bnpm\s+run\s+(?:(?:--silent|-s|-q|--quiet)\s+)*([a-z0-9:][a-z0-9:_-]*)(?:\s+--)?\s*([^\n;&|]*)/i.exec(cmd)
    if (npm) {
      const key = NPM[npm[1].toLowerCase()]
      const rest = npm[2].replace(/\s*\d*>.*$/, '').trim()
      if (key === 'find') return ['find', short(rest, 30)]
      if (key && WITH_ID.has(key)) return [key, short(rest.split(/\s+/)[0], 24)]
      return key ? [key] : ['npm', short(npm[1], 24)]
    }
    const git = /\bgit\s+([a-z-]+)/.exec(cmd)
    if (git) return git[1] === 'push' ? ['push'] : ['git', short(git[1], 12)]
    // ✗ живой прогон 615-3: `node -e "…"` показался «запускаю -e» — флаг node не имя скрипта
    const node = /\bnode\s+(?:"([^"]+)"|(\S+))/.exec(cmd)
    if (node && !(node[2] ?? '').startsWith('-')) return ['script', short(base(node[1] ?? node[2]), 30)]
    if (node) return ['command']
    if (/\bcurl\b|Invoke-(RestMethod|WebRequest)/i.test(cmd)) return ['door']
    if (/^\s*(ls|dir|Get-ChildItem)\b/i.test(cmd)) return ['list']
    if (/\b(grep|rg|findstr|Select-String|find)\b/i.test(cmd)) return ['search']
    return ['command']
  }
  if (tool === 'Read') {
    const p = String(input?.file_path ?? '').replace(/\\/g, '/')
    const skill = /\/skills\/([^/]+)\/SKILL\.md$/i.exec(p)
    return skill ? ['readSkill', short(skill[1], 30)] : ['readFile', short(base(p), 30)]
  }
  if (tool === 'Write' || tool === 'Edit' || tool === 'NotebookEdit') return ['edit', short(base(input?.file_path), 30)]
  if (tool === 'Glob' || tool === 'Grep') return ['search']
  if (tool === 'Skill') return ['skill', short(input?.skill ?? input?.name, 30)]
  if (tool === 'WebFetch') { try { return ['web', new URL(input?.url).hostname] } catch { return ['web', 'web'] } }
  if (tool === 'WebSearch') return ['webSearch']
  if (tool === 'ToolSearch') return ['tool']
  // 666: в сессии подтверждённого ultracode — рабочие процессы и субагенты; их описание — текст модели, поэтому только слово словаря.
  if (tool === 'Workflow') return ['workflow']
  if (tool === 'Agent' || tool === 'Task') return ['subagent']
  if (/skills_find/.test(tool)) return ['skillsBase']
  return ['work']
}

async function tableFor(root, lang) {
  const l = String(lang || 'en').split('-')[0]
  if (PHRASES[l]) return PHRASES[l]
  try {
    const translate = require(path.join(root, 'app', '[lang]', '(architectLayer)', 'architect', 'build', '_agent-kit', 'server', 'translate.cjs'))
    const t = await translate.tableFor('telegram-progress', PHRASES.en, lang)
    return { ...PHRASES.en, ...t }
  } catch { return PHRASES.en }
}

/** Бот элемента: токен, допущенные чаты, язык человека — или null. */
function botOf(root, element) {
  const dir = path.join(root, 'data', 'services', element, 'channel', 'telegram')
  // 839-8: the node's own copy first — a walled session's plugin owns `.env` and closes it to the node
  const line = (() => { for (const f of ['.token.node', '.env']) { try { const l = fs.readFileSync(path.join(dir, f), 'utf8').split(/\r?\n/).find((x) => x.startsWith('TELEGRAM_BOT_TOKEN=')); if (l) return l } catch { /* next */ } } return '' })()
  const token = line ? line.slice('TELEGRAM_BOT_TOKEN='.length).trim() : ''
  const chats = (readJson(path.join(dir, 'access.json'), {}).allowFrom ?? []).map(String)
  if (!token || !chats.length) return null
  const lang = readJson(path.join(dir, 'person.json'), {}).lang
  // 989-2: `voiceLang` — the voice's language by the reply hook's rule (no person.json → Russian, like `voice.cjs`)
  return { bot: element, token, chats, lang: lang || 'en', voiceLang: voicesLib.voiceLang(lang) }
}

/**
 * 615-3 (владелец: «главное агент может работать одновременно с несколькими другими агентами поэтому промежуточные ответы … других
 * элементов должны начинаться … -thinking 13:37:23 fractera-picture-generator:»): элемент, которого включил главный агент
 * (`data/node/woken-by-main.json`, `npm run task`) или ведёт надзором (`supervision.cjs` `byMain`), пишет ход в чат главного агента;
 * остальные — в чат своего бота; нет бота — никуда.
 */
function ledByMain(root, element) {
  if (element === 'build') return false
  if (Object.prototype.hasOwnProperty.call(readJson(path.join(root, 'data', 'node', 'woken-by-main.json'), {}), element)) return true
  try { return require(path.join(root, 'lib', 'web4-items', 'supervision.cjs')).byMain(element, root) } catch { return false }
}

function route(root, element) {
  return botOf(root, ledByMain(root, element) ? 'build' : element)
}

/**
 * 781-2 (the owner, 2026-11-18: «Telegram начинает писать сообщения какие-то размышления … и тем не менее до сих пор Telegram не включён»):
 * drafts go through a bot only while that bot's plugin is alive — a deaf agent never looks alive in the chat it cannot hear.
 */
function hears(root, bot) {
  try {
    const pid = Number(fs.readFileSync(path.join(root, 'data', 'services', bot, 'channel', 'telegram', 'bot.pid'), 'utf8'))
    if (!(pid > 1)) return false
    // 839-9: EPERM is a live process of another user (a walled element's plugin) — only ESRCH is dead
    try { process.kill(pid, 0) } catch (e) { return Boolean(e && e.code === 'EPERM') }
    return true
  } catch { return false }
}

function agentName(root, element, t) {
  if (element === 'build') return t.mainAgent
  const a = readJson(path.join(root, 'data', 'services', element, 'address.json'), {}).address
  return typeof a === 'string' && /^[a-z0-9-]{1,40}$/.test(a) ? a : element
}

// ── состояние чата: последние строки и номер черновика; запись под замком (хуки разных действий идут параллельно) ──
const stateFile = (root, bot, chat) => path.join(root, 'data', 'node', 'progress', `${bot}-${chat}.json`)

async function withLock(file, fn) {
  const lock = `${file}.lock`
  fs.mkdirSync(path.dirname(file), { recursive: true })
  for (let i = 0; i < 100; i++) {
    try {
      const fd = fs.openSync(lock, 'wx')
      try { return await fn() } finally { fs.closeSync(fd); try { fs.unlinkSync(lock) } catch {} }
    } catch (err) {
      if (err.code !== 'EEXIST') throw err
      try { if (Date.now() - fs.statSync(lock).mtimeMs > 5000) fs.unlinkSync(lock) } catch {}
      await sleep(30)
    }
  }
  return null
}

function render(lines) {
  return `<pre>${lines.map((l) => `🧠 thinking ${esc(l.at)} ${esc(l.who)}:\n   ${esc(l.what)}`).join('\n')}</pre>`
}

async function tg(token, method, body) {
  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/${method}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(10_000) })
    return await r.json()
  } catch { return { ok: false } }
}

const hhmmss = () => new Date().toTimeString().slice(0, 8)

// ── 639: ПРОМЕЖУТОЧНОЕ ИСЧЕЗАЕТ, ИТОГ ОСТАЁТСЯ ────────────────────────────────────────────────────────────────────────────────────────
// Владелец 2026-11-03: «сообщения которые несут промежуточные результаты могут автоматически исчезать … тебе нет смысла наверно самому в
// ходе размышлений решить какие промежуточные решения и они должны быть через 30 секунд удалены, а какие решения итоговые и должны
// остаться»; «Я расчитывал на то что ты сможешь отделить все промежуточные ответы которые уже существуют и будут создаваться позже от
// саммари который всегда должна оставаться»; «да, делай 639».
// Правило, а не список: в одном ходе агента (от сообщения человека или узла до конца ответа) в каждом чате остаётся ПОСЛЕДНИЙ его ответ в
// Telegram — итог; каждый более ранний ответ того же хода исчезает через 30 с. Ответ с файлами остаётся всегда. Последний — по номеру
// сообщения Telegram (номера в чате растут), а не по порядку хуков: фоновые хуки могут прийти не по очереди.
// Граница хода — UserPromptSubmit (новое сообщение) и Stop (агент закончил ответ; ход, начатый самим Claude Code, UserPromptSubmit не даёт).
// Stop закрывает ход через 2 с: хук последнего ответа идёт в фоне и мог ещё не записаться.
// Хук живёт миг, поэтому удаление ждёт в отдельном процессе на 30 с (`vanishLater`); ключ бота — в его окружении, не в командной строке.
const VANISH_MS = Number(process.env.TELEGRAM_VANISH_MS) || 30_000
const STOP_GRACE_MS = 2000
const turnFile = (root, element) => path.join(root, 'data', 'node', 'progress', `turn-${element}.json`)

function vanishLater(token, items, ms = VANISH_MS) {
  if (!token || !items.length) return
  const code = 'setTimeout(async () => { for (const [c, m] of JSON.parse(process.argv[1])) { try { await fetch("https://api.telegram.org/bot" + process.env.TG_VANISH_TOKEN + "/deleteMessage", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ chat_id: c, message_id: m }), signal: AbortSignal.timeout(10000) }) } catch {} } }, ' + Number(ms) + ')'
  try {
    const child = require('node:child_process').spawn(process.execPath, ['-e', code, JSON.stringify(items)], { detached: true, stdio: 'ignore', windowsHide: true, env: { ...process.env, TG_VANISH_TOKEN: token } })
    child.unref()
  } catch { /* не удалилось — сообщение просто останется */ }
}

// 989-2: the seam a test replaces with a spy — the 30-second deletion is the cleaning of 639
const impl = { vanishLater }

/** Номера сообщений ответа: «sent (id: 42)» или «sent 2 parts (ids: 42, 43)». */
function sentIds(response) {
  const text = typeof response === 'string' ? response : JSON.stringify(response ?? '')
  const m = text.match(/ids?: ([\d, ]+)\)/)
  return m ? m[1].split(',').map((x) => Number(x.trim())).filter((n) => Number.isInteger(n) && n > 0) : []
}

/** Новый ход: прежний итог уже не трогается. */
async function onPrompt(root, element) {
  const file = turnFile(root, element)
  await withLock(file, async () => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, JSON.stringify({ at: Date.now(), replies: [] })) })
}

/** 1011-14 (Roma 4472: «когда размышления закончатся эту фразу надо убирать»): a word the node said for the agent at the start of its turn — the quick router's line before a build — is an earlier reply of that turn
 *  and goes as they go, once the agent's own answer is there. */
async function rememberReply(root, element, chat, id) {
  if (!Number.isInteger(id) || id <= 0) return
  const file = turnFile(root, element)
  await withLock(file, async () => {
    const was = readJson(file, null)
    const st = !was || was.closed ? { at: Date.now(), replies: [] } : was
    st.replies.push({ chat: String(chat), ids: [id], files: false, asks: false })
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, JSON.stringify(st))
  })
}

/** Агент закончил ответ: через 2 с ход закрыт — следующий ответ начнёт новый, итог этого хода уже не тронет. */
async function onStop(root, element) {
  await sleep(STOP_GRACE_MS)
  const file = turnFile(root, element)
  await withLock(file, async () => {
    const st = readJson(file, null)
    if (st && !st.closed) fs.writeFileSync(file, JSON.stringify({ ...st, closed: Date.now() }))
  })
}

// 911 (Roma 2026-12-04, Telegram 3493: «те вещи когда ты обращаешься ко мне с вопросом или хочешь получить подтверждение … не должны
// исчезать из ленты»): ✗ 3489 — a summary with a question vanished, pushed out by a later line of the same turn. The law sends a question
// as a card (`chat.md`); this is the net for an agent that forgot it: a reply whose last paragraph asks (a question mark outside a link)
// stays like a reply with files.
function asksPerson(text) {
  const paras = String(text ?? '').replace(/https?:\/\/\S+/g, '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
  return paras.length > 0 && /[?？]/.test(paras[paras.length - 1])
}

// 915-10 (Roma 2026-12-07, Telegram 4290: «во что бы ты не стала ответ который содержит кнопку должен приходить самый последним он не
// должен застревать посредине ленты»): a card the node sent in this turn (`ask-person`, its «📲 Открыть») stays the LAST message of its
// chat — a reply that lands below it re-sends the card under that reply and deletes the old one at once. Only the cards of the open
// turn move: a card of an earlier turn stays where it was.
async function rememberCard(root, element, chat, id, body, ask = null) {
  if (!Number.isInteger(id) || id <= 0) return
  const file = turnFile(root, element)
  await withLock(file, async () => {
    const was = readJson(file, null)
    const st = !was || was.closed ? { at: Date.now(), replies: [] } : was
    ;(st.cards ??= []).push({ chat: String(chat), id, body, ...(ask ? { ask } : {}) })
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, JSON.stringify(st))
  })
}

/** The cards of this turn that a reply (its top message number) left above itself go down: sent again, the old one deleted. Network
 *  outside the lock — the lock is broken as stale after 5 s. Without a token nothing is sent; the list says what would move. */
async function cardsDown(root, element, token, chat, top) {
  const file = turnFile(root, element)
  const move = await withLock(file, async () => {
    const st = readJson(file, null)
    // 947: a card already closed is never sent again with its button
    let open = null
    // 993-7 (Roma 3403): a claimed card («Проверяю…») left the feed — it is never brought back down under a reply
    try { open = new Set(require('../node/person-asks.cjs').open(root).filter((a) => !a.claimedAt).map((a) => a.id)) } catch { /* unknown — as before */ }
    const cards = (st?.cards ?? []).filter((c) => c.chat === chat && !c.moving && c.id < top && !(open && c.ask && !open.has(c.ask)))
    if (!cards.length) return []
    for (const c of cards) c.moving = true
    fs.writeFileSync(file, JSON.stringify(st))
    return cards.map((c) => ({ id: c.id, body: c.body }))
  }) ?? []
  if (!move.length) return []
  const moved = []
  for (const c of token ? move : []) {
    const out = await sendKept(token, c.body) // 639: остаётся — the card waits for the person, last in the chat
    const id = out?.ok ? out.result?.message_id : null
    if (id) { await tg(token, 'deleteMessage', { chat_id: c.body.chat_id, message_id: c.id }); moved.push([c.id, id]); try { require('../node/person-asks.cjs').movedTgMsg(root, chat, c.id, id) } catch { /* the close then sends a line */ } }
  }
  await withLock(file, async () => {
    const st = readJson(file, null)
    if (!st?.cards) return
    for (const c of st.cards) {
      if (c.chat !== chat || !c.moving) continue
      const m = moved.find(([from]) => from === c.id)
      if (m) c.id = m[1]
      delete c.moving
    }
    fs.writeFileSync(file, JSON.stringify(st))
  })
  return token ? moved.map(([from]) => from) : move.map((c) => c.id)
}

/**
 * Ответ ушёл: в его чате остаётся ответ хода с самым большим номером сообщения — итог, — всякий ответ с файлами и всякий ответ с вопросом
 * (911); прочие исчезнут через 30 с. Возвращает [чат, номер] того, что исчезнет (для прибора).
 */
async function keepLastOfTurn(root, element, token, ev) {
  const ids = sentIds(ev.tool_response)
  if (!ids.length) return []
  const chat = String(ev.tool_input?.chat_id ?? '')
  const files = Array.isArray(ev.tool_input?.files) && ev.tool_input.files.length > 0
  const asks = asksPerson(ev.tool_input?.text)
  const file = turnFile(root, element)
  const gone = await withLock(file, async () => {
    const was = readJson(file, null)
    const st = !was || was.closed ? { at: Date.now(), replies: [] } : was
    st.replies.push({ chat, ids, files, asks })
    const inChat = st.replies.filter((x) => x.chat === chat)
    const top = Math.max(...inChat.map((x) => Math.max(...x.ids)))
    const out = []
    for (const x of inChat) if (!x.files && !x.asks && !x.gone && Math.max(...x.ids) < top) { x.gone = true; out.push(...x.ids.map((id) => [chat, id])) }
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, JSON.stringify(st))
    return out
  })
  impl.vanishLater(token, gone ?? [])
  const out = gone ?? []
  out.cardsDown = await cardsDown(root, element, token, chat, Math.max(...ids))
  return out
}

/** 639: итог или совет со ссылкой — остаётся. */
const sendKept = (token, body) => tg(token, 'sendMessage', body) // 639: остаётся
/** 639: служебное — исчезает через 30 с. */
async function sendVanishing(token, body) {
  const out = await tg(token, 'sendMessage', body) // 639: исчезает — через 30 с
  if (out?.ok && out.result?.message_id) impl.vanishLater(token, [[body.chat_id, out.result.message_id]])
  return out
}

// ── 989-2: THE VOICE IN THE DRAFT ────────────────────────────────────────────────────────────────────────────────────────────────────
// Roma 2026-12-19, Telegram 2966, on the landing film's line «✨ Секретарь смотрит на день…»: «это надо сделать». In an element's OWN
// chat the draft is one bold line «✨ <who> <what it does>…» (the mock `geochron-landing/secretary.ru.html`, its `.typing` bubble):
// who — the voice of `voices.cjs` without its emoji (a working process: the voice its last reply spoke with, Личный Штаб or Секретарь;
// a build: Строитель); what — third person, no file names (Roma 1262: no «китайский язык» to the person). The first seconds of a
// working-process turn read «смотрит на день». The main agent's chat keeps its 🧠 lines with times and names: several agents write there.
const ACTS = {
  ru: { start: 'смотрит на день', read: 'читает', search: 'ищет', web: 'ищет в интернете', edit: 'вносит правки', run: 'работает',
    push: 'отправляет в GitHub', browse: 'работает в браузере', answer: 'пишет ответ', remember: 'запоминает', remind: 'вспоминает', think: 'думает' },
  en: { start: 'is looking at the day', read: 'is reading', search: 'is searching', web: 'is searching the web', edit: 'is making changes',
    run: 'is working', push: 'is sending to GitHub', browse: 'is working in the browser', answer: 'is writing the answer', remember: 'is remembering',
    remind: 'is recalling', think: 'is thinking' },
}
const ACT_OF = {
  readFile: 'read', readSkill: 'read', list: 'read', pageRead: 'read', history: 'read', passport: 'read', card: 'read', contacts: 'read',
  state: 'read', needs: 'read', console: 'read', attachment: 'read',
  search: 'search', find: 'search', skillsBase: 'search', neighbour: 'search', lagrix: 'search', web: 'web', webSearch: 'web', edit: 'edit',
  npm: 'run', script: 'run', command: 'run', door: 'run', git: 'run', task: 'run', supervise: 'run', create: 'run', trust: 'run', close: 'run',
  done: 'run', person: 'run', push: 'push',
  siteOpen: 'browse', screenLook: 'browse', typing: 'browse', scrolling: 'browse', clicking: 'browse', browser: 'browse', tabOpen: 'browse',
  tabClose: 'browse', formFill: 'browse', batch: 'browse', upload: 'browse', recording: 'browse', pageScript: 'browse',
  reply: 'answer', editMessage: 'answer', react: 'answer', replyCore: 'answer', remember: 'remember', remind: 'remind',
}
const KINDS = new Set(['build', 'work', 'messenger'])
const START_HOLD_MS = 4000

// 993-11-2 (Roma, 2026-12-21, Telegram 3499: «облачка размышлений … Можем ли мы все это вернуть в тот самый чат в Проекты»; the mock
// 3564–3567, his «продолжай» 3571): a matter's or a build's headless run has no Telegram draft — its talk is the matter's chat. What it
// does now is kept for that chat instead: ONE key of the dictionary's closed set (ACTS), never a path, a command or a text; the core's
// run status reads it back (`runAct`), the element's Projects chat says it in its own words, nothing of it is ever kept in the talk.
const RUN_ACT_LIFE_MS = 45_000
const RUN_PROJECTS = { reply: 'answer', brief: 'read', pull: 'read', show: 'read', find: 'search', event: 'edit', next: 'edit', artifact: 'edit', add: 'edit', propose: 'edit' }
const runActFile = (root, element, lane) => path.join(root, 'data', 'node', 'progress', `run-${base(element)}-${lane === 'build' ? 'build' : 'matter'}.json`)

/** The act of one tool call of a run — a key of ACTS. Pure — the tests call it. */
function runActOf(tool, input) {
  if (tool === 'Bash' || tool === 'PowerShell') {
    const p = /\bnpm\s+run\s+(?:(?:--silent|-s)\s+)?projects\s+--\s+([a-z-]+)/i.exec(String(input?.command ?? ''))
    if (p) return RUN_PROJECTS[p[1].toLowerCase()] ?? 'run'
  }
  const [key] = phraseOf(String(tool ?? ''), input)
  return ACT_OF[key] ?? 'think'
}

async function onRunPre(root, element, lane, ev) {
  const file = runActFile(root, element, lane)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, JSON.stringify({ act: runActOf(String(ev.tool_name ?? ''), ev.tool_input), at: Date.now() }))
}

/** What a run that goes on now is doing — a key of ACTS — or null: none kept, older than 45 s, or older than the run's start. */
function runAct(root, element, lane = 'matter', since = 0, now = Date.now()) {
  const m = readJson(runActFile(root, element, lane), null)
  if (!m || typeof m.act !== 'string' || !Object.hasOwn(ACTS.en, m.act) || m.act === 'start') return null
  const at = Number(m.at) || 0
  return at >= since && now - at <= RUN_ACT_LIFE_MS ? m.act : null
}

/** The draft's one line «✨ <who> <what>…». Pure — the tests call it. */
function draftLine(name, key, { start = false, lang = 'ru' } = {}) {
  const t = ACTS[voicesLib.voiceLang(lang)]
  return `✨ ${name} ${start ? t.start : t[ACT_OF[key] ?? 'think']}…`
}

/** Who speaks in this session's draft: the voice of its last reply when the session may use it, else its default — the reply hook's rule. */
function draftVoice(root, element, kind, lang) {
  const last = voicesLib.lastVoice(root, element)
  const allowed = voicesLib.voicesOf({ mode: kind, hq: Boolean(last?.hq) })
  const line = last && !last.matter && allowed.includes(last.kind) ? last.line : voicesLib.label(allowed[0], voicesLib.voiceLang(lang))
  return voicesLib.nameOf(line)
}

// A working-process turn begins with its first action after the last Stop (a turn started by a channel message gives no
// UserPromptSubmit — 639's note above); its first START_HOLD_MS read «смотрит на день».
const startFile = (root, element) => path.join(root, 'data', 'node', 'progress', `start-${element}.json`)

async function turnStart(root, element) {
  const file = startFile(root, element)
  const start = await withLock(file, async () => {
    const m = readJson(file, {})
    const now = Date.now()
    if (!m.shown || (m.end ?? 0) > m.shown) { fs.writeFileSync(file, JSON.stringify({ ...m, shown: now })); return true }
    return now - m.shown < START_HOLD_MS
  })
  return Boolean(start)
}

async function turnEnd(root, element) {
  const file = startFile(root, element)
  await withLock(file, async () => { fs.writeFileSync(file, JSON.stringify({ ...readJson(file, {}), end: Date.now() })) })
}

async function onPre(root, element, ev, kind = 'build') {
  // сам ответ строкой не рисуется: хук идёт в фоне и мог бы показать «пишу ответ» уже после ответа — ответ и так заменяет ход
  if (String(ev.tool_name ?? '') === `${PLUGIN_TOOL}reply`) return
  if (element === 'build') await relayCount(root, ev)
  const r = route(root, element)
  if (!r || !hears(root, r.bot)) return
  const [key, arg] = phraseOf(String(ev.tool_name ?? ''), ev.tool_input)
  // 989-2: the element's own chat — one line with its voice; a chat of the main agent keeps the 🧠 lines
  const voiced = element !== 'build' && r.bot === element
  let row = null
  let line = null
  if (voiced) {
    const start = kind === 'work' && (await turnStart(root, element))
    line = draftLine(draftVoice(root, element, kind, r.voiceLang), key, { start, lang: r.voiceLang })
  } else {
    const t = await tableFor(root, r.lang)
    row = { at: hhmmss(), who: agentName(root, element, t), what: (t[key] ?? PHRASES.en[key] ?? PHRASES.en.work)(arg ?? '') }
  }
  for (const chat of r.chats) {
    const file = stateFile(root, r.bot, chat)
    const mine = await withLock(file, async () => {
      const s = readJson(file, null)
      const fresh = !s || Date.now() - (s.updatedAt ?? 0) > DRAFT_LIFE_MS
      const next = fresh ? { draftId: 1 + Math.floor(Math.random() * 2_000_000_000), lines: [], sentAt: 0, seq: 0 } : s
      if (row) next.lines = [...(next.lines ?? []), row].slice(-KEEP)
      next.line = line
      next.seq += 1
      next.updatedAt = Date.now()
      fs.writeFileSync(file, JSON.stringify(next))
      return { seq: next.seq, wait: Math.max(0, (next.sentAt ?? 0) + GAP_MS - Date.now()) }
    })
    if (!mine) continue
    if (mine.wait) await sleep(mine.wait)
    const send = await withLock(file, async () => {
      const s = readJson(file, null)
      if (!s || s.seq !== mine.seq) return null // строку уже несёт более поздний хук
      s.sentAt = Date.now()
      fs.writeFileSync(file, JSON.stringify(s))
      return s
    })
    if (send) await tg(r.token, 'sendMessageDraft', { chat_id: Number(chat), draft_id: send.draftId, text: send.line ? `<b>${esc(send.line)}</b>` : render(send.lines), parse_mode: 'HTML' })
  }
}

async function onPost(root, element, ev, kind = 'build') {
  if (String(ev.tool_name ?? '') !== `${PLUGIN_TOOL}reply`) return
  // 989-2: a working process gets the draft alone — its replies stay as they were: no cleaning of 639, no hint, no mark of 615-6
  const draftOnly = kind === 'work'
  // 639: ответ ушёл ботом самой сессии — и у элемента, которого ведёт главный агент: промежуточное хода исчезает его же ботом
  const own = botOf(root, element)
  if (own && !draftOnly) await keepLastOfTurn(root, element, own.token, ev)
  // 989-5 (Roma 2942, 2947): an open reminder of the element follows its talk — after the cards of 915-10, so the reminder is the last
  const chat = String(ev.tool_input?.chat_id ?? '')
  if (own && element !== 'build' && chat && sentIds(ev.tool_response).length) {
    try { await reminderFollow.onReply(root, element, chat, own.token, { tg, withLock, lang: own.voiceLang }) } catch { /* the reply is never held */ }
  }
  const r = route(root, element)
  // ответ ушёл — черновик этого хода закрыт: следующее действие начнёт новый. Закрывает только хозяин чата (615-3: ответ элемента в своём
  // боте не закрывает черновик чата главного агента).
  if (!r || r.bot !== element) return
  for (const chat of r.chats) {
    const file = stateFile(root, r.bot, chat)
    await withLock(file, async () => { try { fs.unlinkSync(file) } catch {} })
  }
  if (draftOnly) return
  // 615-6: время ответа человеку — по нему мост не даёт главному агенту закрыться без доклада после вставки узла
  try { fs.writeFileSync(path.join(root, 'data', 'node', 'progress', `replied-${element}.json`), JSON.stringify({ at: Date.now() })) } catch {}
  // 856-1: one hint per session for EVERY agent that answers in its own bot — the main agent (615-4) and every element alike.
  await hintOnce(root, r, String(ev.session_id ?? ''))
}

/**
 * 615-4 (владелец 2026-10-30: «Один раз за сессию … После первого ответа сессии — одно короткое сообщение с тремя словами; дальше молчит.and
 * напоминание — через 60 минут работы»): после первого ответа сессии главного агента — одно сообщение «выключить · разбор · команды»;
 * вопрос после каждого ответа (603-3) не возвращается, напоминание через 60 минут остаётся в мосте. Сессии помнятся сутки.
 */
async function hintOnce(root, r, sessionId) {
  if (!sessionId) return
  const file = path.join(root, 'data', 'node', 'progress', 'hinted.json')
  const first = await withLock(file, async () => {
    const seen = readJson(file, {})
    if (seen[sessionId]) return false
    const now = Date.now()
    for (const [k, at] of Object.entries(seen)) if (now - at > 24 * 3600_000) delete seen[k]
    seen[sessionId] = now
    fs.writeFileSync(file, JSON.stringify(seen))
    return true
  })
  if (!first) return
  const t = await tableFor(root, r.lang)
  // 639: подсказка — не итог, она исчезает через 30 с
  for (const chat of r.chats) await sendVanishing(r.token, { chat_id: Number(chat), text: (t.hint ?? PHRASES.en.hint)(), disable_web_page_preview: true })
}

/**
 * 615-5 (владелец 2026-10-30: «если главный агент больше трёх раз за сессию выступает как агент который пересказывает содержимое чата с
 * агентом элемента то нужно инициировать процедуру которая расскажут пользователю один раз в чате …»; текст — «да, добавь 615-5 с этим
 * текстом»): признак пересказа — `npm run task -- <элемент>` главного агента; на 4-й раз за сессию к одному элементу — одно сообщение ботом
 * главного агента: есть свой бот у элемента — его имя, нет — ссылка на страницу бота элемента на этом компьютере (настройка бота — только
 * на localhost). Один раз на элемент за сессию; сессии помнятся сутки. Ноль токенов.
 */
async function relayCount(root, ev) {
  if (!['Bash', 'PowerShell'].includes(String(ev.tool_name ?? ''))) return
  const m = /\bnpm\s+run\s+(?:--silent\s+)?task\s+(?:--\s+)?["']?([a-z0-9][a-z0-9-]{0,40})/i.exec(String(ev.tool_input?.command ?? ''))
  const sid = String(ev.session_id ?? '')
  if (!m || !sid) return
  const id = m[1]
  const file = path.join(root, 'data', 'node', 'progress', 'relays.json')
  const tell = await withLock(file, async () => {
    const all = readJson(file, {})
    const now = Date.now()
    for (const [k, v] of Object.entries(all)) if (now - (v.at ?? 0) > 24 * 3600_000) delete all[k]
    const s = all[sid] ?? { at: now, counts: {}, told: {} }
    s.at = now
    s.counts[id] = (s.counts[id] ?? 0) + 1
    const due = s.counts[id] >= 4 && !s.told[id]
    if (due) s.told[id] = now
    all[sid] = s
    fs.writeFileSync(file, JSON.stringify(all))
    return due
  })
  if (!tell) return
  const r = botOf(root, 'build')
  if (!r) return
  const t = await tableFor(root, r.lang)
  const name = agentName(root, id, t)
  const username = readJson(path.join(root, 'data', 'services', id, 'channel', 'telegram', 'bot.json'), {}).username
  const text = botOf(root, id) && username ? (t.relayBot ?? PHRASES.en.relayBot)(name, username) : (t.relayLink ?? PHRASES.en.relayLink)(name, botPage(root, id, r.lang))
  // 639: совет со ссылкой ждёт действия человека — остаётся
  for (const chat of r.chats) await sendKept(r.token, { chat_id: Number(chat), text, disable_web_page_preview: true })
}

/**
 * Страница Telegram-бота элемента: у службы ядра — `<id>/telegram`, у рождённого — `<адрес>/telegram` (797). Адрес ядра — как у
 * всех ссылок узла в Telegram (`coreOrigin` в `telegram.cjs`): `https://architect.<зона>`, без своего домена — эта машина (владелец 15:18:
 * «ссылку на страницу где используется вместо домен порт, многие компьютеры этого не поддерживают поставь нормальную ссылку»).
 */
function botPage(root, id, lang) {
  const zone = readJson(path.join(root, 'logs', 'domain.json'), {}).zone
  const port = readJson(path.join(root, 'logs', 'runtime.json'), {}).port || 24680
  const origin = typeof zone === 'string' && zone ? `https://architect.${zone}` : `http://localhost:${port}`
  const l = String(lang || 'en').split('-')[0]
  const service = fs.existsSync(path.join(root, 'app', '[lang]', '(architectLayer)', 'architect', id, 'agent-kit.json'))
  const a = readJson(path.join(root, 'data', 'services', id, 'address.json'), {}).address
  const address = typeof a === 'string' && /^[a-z0-9-]{1,40}$/.test(a) ? a : id
  // прямой адрес: `architect/<id>/telegram` ядро переадресует на `<id>/telegram` (замер 15:2x: 307 → 200)
  return `${origin}/${l}/${service ? id : address}/telegram`
}

module.exports = { phraseOf, render, PHRASES, sentIds, asksPerson, keepLastOfTurn, rememberCard, rememberReply, cardsDown, onPrompt, onStop, onPre, onPost,
  draftLine, draftVoice, turnStart, turnEnd, ACTS, KINDS, impl, runActOf, onRunPre, runAct }

if (require.main === module) {
  const [root, element, kindArg, laneArg] = process.argv.slice(2)
  const kind = KINDS.has(kindArg) ? kindArg : 'build'
  // 993-11-2: a headless run's hook — its act for the Projects chat, nothing else (no draft, no channel)
  if (kindArg === 'run') {
    let raw = ''
    process.stdin.setEncoding('utf8')
    process.stdin.on('data', (d) => { raw += d })
    process.stdin.on('end', async () => {
      try { const ev = JSON.parse(raw); if (ev.hook_event_name === 'PreToolUse') await onRunPre(root, element, laneArg, ev) } catch { /* a run never waits for it */ }
      process.exit(0)
    })
    return
  }
  let raw = ''
  process.stdin.setEncoding('utf8')
  process.stdin.on('data', (d) => { raw += d })
  process.stdin.on('end', async () => {
    try {
      const ev = JSON.parse(raw)
      if (root) process.chdir(root)
      if (ev.hook_event_name === 'PreToolUse') await onPre(root, element, ev, kind)
      else if (ev.hook_event_name === 'PostToolUse') await onPost(root, element, ev, kind)
      else if (ev.hook_event_name === 'UserPromptSubmit') {
        if (kind !== 'work') await onPrompt(root, element)
        // 993-5 5-6 (Roma 3335): the person wrote in the live session — the node's lines that waited for them go (person-back.cjs)
        const back = require('./person-back.cjs')
        const chat = back.chatOfPrompt(ev.prompt)
        if (chat) try { await back.personBack(root, element, chat) } catch { /* a line may stay */ }
      }
      else if (ev.hook_event_name === 'Stop') await (kind === 'work' ? turnEnd(root, element) : onStop(root, element))
    } catch { /* ход не мешает агенту */ }
    process.exit(0)
  })
}
