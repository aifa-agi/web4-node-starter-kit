// ПРИЧИНА УПАВШЕЙ СБОРКИ — ПРОСТЫМИ СЛОВАМИ (узел, шаг 642-4). Владелец 2026-11-04: «если процессе этого какая-то ошибка что должно
// произойти в идеальном сценарии так чтобы пользователю было понятно что прямо сейчас процесс в режиме отладки будет перезапущен?».
// По хвосту журнала — одна из известных причин. `passing: true` — причина проходящая (память, сеть): сборка повторяется ОДИН раз и
// говорит об этом до повтора; иначе повтора нет — ошибку разбирает агент (кнопка доски передаёт её главному агенту).
// Образцы — настоящие строки: память — 553-6 («memory allocation of 2147483648 bytes failed»), типы — `tsc`/`next build`, сторож —
// `===<ИМЯ>_FAILED===` или `===<ИМЯ>_FAIL===` скриптов `prebuild`, сеть — npm без сети (`npm error network`, `ENOTFOUND`).

const CAUSES = [
  { kind: 'memory', passing: true, re: /memory allocation of \d+ bytes failed|JavaScript heap out of memory|FATAL ERROR: .*Allocation failed|\bENOMEM\b|Killed: 9|exit code 137/i },
  // 836-6 (✗ 2026-11-22, the server: Turbopack listed `data/services/bugjs/claude/projects` — an element's 0700 folder — «Permission
  // denied (os error 13)»; the updater read a harmless seed line «посев пропущен: … (fetch failed)» as the network and retried): a
  // folder the build may not read is not a passing cause — it comes back on every try until its owner or the code changes.
  { kind: 'access', passing: false, re: /Permission denied \(os error 13\)|\bEACCES\b|operation not permitted/i },
  { kind: 'network', passing: true, re: /npm (?:ERR!|error) network|\b(?:ETIMEDOUT|ECONNRESET|ENOTFOUND|EAI_AGAIN|ECONNREFUSED)\b|fetch failed|getaddrinfo/ },
  { kind: 'types', passing: false, re: /\berror TS\d+:|^Type error:|Failed to compile/m },
  { kind: 'seo', passing: false, re: /языковые сигналы в ней противоречат/ },
]

// 1.3.46 (✗ fractera.ai, 2026-12-22 21:16: the registry's guard stopped the update and the person read «unknown»): nearly every guard ends with
// `===NAME_FAILED===`, only a few with `_FAIL`, and only `_FAIL` was known. The node's own runners end the same way — their stage is said
// already, they are no guards. A guard is named with the first line of its own words, so a person reads the reason, not only a name.
const GUARD = /===(?!(?:SERVICES_INSTALL|NODE_UPDATE|MIGRATE|POWER|ELEMENT_RETIRE|BIRTH|SKILLS_[A-Z_]+|LAUNCH|MEMORY)_FAIL)([A-Z][A-Z0-9_]*?)_FAIL(?:ED)?===/g
const WORDS = /^[\s|│]*(?:ОШИБКА|✗|✖|❌|ERROR\b|not ok\b)\s*(?:\[[^\]]*\])?\s*[:—-]?\s*(\S.*)$/

/** The guard that stopped the build — the last failing mark: { name, own } | null; `own` — its output alone, from the check before it. */
function guardOf(text) {
  const m = [...text.matchAll(GUARD)].pop()
  if (!m) return null
  const before = text.slice(0, m.index).split('\n')
  let from = before.length - 1
  while (from > 0 && !/^[\s|│]*(?:===[A-Z]|> )/.test(before[from - 1])) from -= 1
  return { name: m[1].toLowerCase().replace(/_/g, '-'), own: before.slice(from).join('\n') }
}
const noPath = (line) => line.replace(/\/(?:Users|home|private)\/[^\s:)]+\//g, '…/').trim()

/** Строки журнала → { kind, passing, detail } | null (успешная сборка или незнакомая причина — `unknown`). */
function causeOf(lines, { failed = true } = {}) {
  if (!failed) return null
  // 836-6: «… пропущен(а): … (fetch failed)» — the prebuild's seeding said it skipped a picture (the data store asleep); never a cause
  const text = (Array.isArray(lines) ? lines : String(lines ?? '').split('\n')).slice(-400).filter((l) => !/пропущен[аоы]?:/.test(l)).join('\n')
  // A guard's mark is the plainest evidence: the other causes are then looked for in ITS output only (a guard may fall for want of memory or
  // of the network) — a green test before it that prints «fetch failed» of its own is no cause (two of them do).
  const guard = guardOf(text)
  const where = guard ? guard.own : text
  for (const c of CAUSES) {
    const m = where.match(c.re)
    // Строка, где найдено, — без пути машины.
    if (m) return { kind: c.kind, passing: c.passing, detail: noPath(where.split('\n').find((l) => c.re.test(l)) ?? m[0]).slice(0, 200) }
  }
  if (guard) {
    const words = where.split('\n').map((l) => WORDS.exec(l)?.[1]).find(Boolean)
    return { kind: 'guard', passing: false, detail: [guard.name, words && noPath(words)].filter(Boolean).join(' — ').slice(0, 200) }
  }
  return { kind: 'unknown', passing: false, detail: '' }
}

module.exports = { causeOf }
