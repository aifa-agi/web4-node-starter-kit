// ОТКАТ ЭЛЕМЕНТА УЗЛА ДО ПРЕДЫДУЩЕЙ РАБОЧЕЙ ВЕРСИИ (шаг 287) — `npm run deploy:rollback -- <элемент>`.
//
// 🔒 РАБОТАЕТ С МАШИНЫ, КОГДА ВХОД СЛОМАН. Повод — слово владельца: повреждённая авторизация закрывает защищённые
// маршруты, «в том числе архитекторам», то есть до «Дашборда развёртываний» тогда не дойти. Команда не спрашивает
// никакой сессии: она работает там, где лежит узел. Кнопка дашборда зовёт ту же команду.
//
// Что делает: берёт предыдущую рабочую версию (`lib/deploy/previous-version.cjs`) и развёртывает элемент тем же установщиком
// (`deploy-elements.mjs`) — сборка в соседнюю папку без остановки. Элемент, собранный из СВОИХ коммитов (1008-2: рождённый на узле или
// нативный со своей работой поверх тега), получает файлы той версии новым коммитом (`version-back.mjs`); стоящий на теге Fractera —
// прежний тег в реестре `WEB4-ITEMS-REGISTRY/web4-items.json`. 🛑 База данных элемента (`data/services/<id>`) откатом кода НЕ откатывается.
//
// 🔒 1008-2: «ГОТОВО» — ТОЛЬКО ПО ДЕЛУ: ✗ до этого шага рождённому элементу менялся номер шаблона в реестре, собирался тот же код и
// печаталось ===ROLLBACK_OK===. Теперь конец сверяется с тем, что работает: отметка установки обязана назвать возвращённую версию.
import { readFileSync, writeFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
process.chdir(ROOT)
const req = createRequire(import.meta.url)
const { previousOf, currentVersion, REGISTRY_REL } = req('../lib/deploy/previous-version.cjs')
const code = req('../lib/deploy/element-code.cjs')
const paths = req('../lib/web4-items/paths.cjs')
const fail = (say) => { console.error(`deploy:rollback: ${say}`); process.exit(1) }

const id = process.argv[2]
if (!id || !/^[a-z][a-z0-9-]{0,31}$/.test(id)) fail('укажите элемент — npm run deploy:rollback -- auth')
// 353-1: предпросмотр ждёт решения — откат (это развёртывание) не начинается ДО смены версии.
if (req('../lib/deploy/preview-lock.cjs').pendingPreview(ROOT, id)) fail(`у «${id}» предпросмотр ждёт «Принять» или «Отклонить» — сначала решите его`)
if (req('../lib/deploy/deploy-lock.cjs').isRunning()) fail('сейчас идёт другое развёртывание — повторите, когда оно закончится')

const path = join(ROOT, REGISTRY_REL)
const entryOf = (reg) => reg.services.find((s) => s.id === id)
const entry = entryOf(JSON.parse(readFileSync(path, 'utf8')))
if (!entry) fail(`на узле нет элемента «${id}»`)
const dir = paths.itemDirAt(ROOT, id, entry.kind)
const prev = await previousOf(ROOT, id, dir)
if (!prev) fail(`для «${id}» нет предыдущей версии (работает ${code.stampOf(dir)?.version ?? currentVersion(id) ?? '—'}); любую другую выбирают на странице «Развёртывания» элемента`)

/** The registry's version of this element, written alone: the installer keeps the rest of the file. */
const setVersion = (version) => { const reg = JSON.parse(readFileSync(path, 'utf8')); entryOf(reg).version = version; writeFileSync(path, JSON.stringify(reg, null, 2) + '\n') }
let wanted = prev.version
if (prev.source === 'live') {
  const { versionBack } = await import('../lib/web4-items/version-back.mjs')
  console.log(`deploy:rollback: ${id} ${code.runningOf(dir)?.slice(0, 7) ?? '—'} → ${prev.version} «${prev.subject}» (последняя рабочая до нынешней, ${prev.at ?? 'время неизвестно'})`)
  const back = versionBack(dir, prev.commit)
  if (!back.ok) fail(`версия ${prev.version} не вернулась — ${back.error}${back.detail ? `: ${back.detail}` : ''}`)
  if (back.saved) console.log(`deploy:rollback: несохранённые правки сохранены коммитом ${back.saved.slice(0, 7)}`)
  wanted = back.commit
} else {
  console.log(`deploy:rollback: ${id} ${currentVersion(id)} → ${prev.version} (${prev.source === 'history' ? 'последняя успешная по журналу' : 'предыдущая по истории реестра, успех не записан'})`)
  setVersion(prev.version)
}

const r = spawnSync(process.execPath, [join(ROOT, 'scripts', 'deploy-elements.mjs'), id], { cwd: ROOT, stdio: 'inherit', windowsHide: true })
const state = JSON.parse(readFileSync(join(ROOT, 'logs', 'deploy-state.json'), 'utf8'))
const res = (state.results || []).find((x) => x.id === id)
// the effect, not the exit code: what the installer's stamp names is what serves the site now
const runs = prev.source === 'live' ? code.runningOf(dir) === wanted : code.stampOf(dir)?.version === wanted
if (r.status !== 0 || !res?.ok || !runs) {
  // a tag that did not come live must not stay in the registry: the next installation would move the element to it silently
  if (prev.source !== 'live') setVersion(entry.version)
  fail(`развёртывание ${prev.version} не удалось — ${res?.ok && !runs ? `работает ${code.stampOf(dir)?.version ?? '—'}` : res?.note ?? 'см. logs/deploy.log'}`)
}
console.log(`===ROLLBACK_OK=== ${id} ${prev.version}`)
