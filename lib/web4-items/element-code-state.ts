import "server-only"
import { spawn, spawnSync } from "node:child_process"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import nodeWrites from "@/lib/web4-items/node-writes.cjs"
import code from "@/lib/deploy/element-code.cjs"

// ЧТО В ЭЛЕМЕНТЕ ЕЩЁ НЕ РАЗВЁРНУТО — ПО ФАКТАМ GIT (узел, шаг 337-2). ✗ 2026-09-29: агент roman переписал лендинг и не
// закоммитил, а «Развёртывания» ядра писали «актуален» — ожидание мерилось только временем файлов настроек.
//
// 🔒 ТРИ ФАКТА, ВСЕ ИЗМЕРЯЮТСЯ ПРИ ЗАПРОСЕ: последний коммит (`HEAD`), работающий коммит (хвост `+<hash>` версии в
// `.install-stamp.json`, его пишет установщик после сборки) и правки рабочего дерева, которые сделал человек или агент.
// 🔒 1008-2: ЖДЁТ РАЗВЁРТЫВАНИЯ — ТОЛЬКО КОД. Записи агента, квиз и пункты, которые человек добавил в Mini App, пишутся, пока элемент работает,
// и видны без сборки: ни их правки, ни коммит из одних таких файлов доску «ждать» не заставляют (`node-writes.cjs` RECORDS).
// 🔒 ФАЙЛЫ, КОТОРЫЕ ПИШЕТ САМ УЗЕЛ, — НЕ ПРАВКИ: конфиги, приходящие из CONFIG, `tsconfig.json` и `next-env.d.ts`
// (их переписывает `next build`), отпечаток установки. Иначе каждый элемент вечно «ждал бы развёртывания».

export type ElementCodeState = {
  head: string | null
  running: string | null
  /** Пути правок рабочего дерева (до 20), без файлов, которые пишет сам узел. */
  changes: string[]
  changed: number
  /** Есть что развернуть: правки или последний коммит не тот, что работает. */
  pending: boolean
}

/** Файлы, которые пишет сам узел, и поля паспорта, которые пишет он же, — один список ядра, `node-writes.cjs` (377, 837-1, 983-2). */
export const NODE_WRITES: RegExp[] = nodeWrites.NODE_WRITES
export const NODE_PASSPORT_FIELDS: Set<string> = nodeWrites.NODE_PASSPORT_FIELDS
export const PASSPORT_PATHS: Set<string> = nodeWrites.PASSPORT_PATHS
export const onlyNodePassportFields: (committed: string | null, now: string | null) => boolean = nodeWrites.onlyNodePassportFields

function readText(file: string): string | null {
  try { return readFileSync(file, "utf8") } catch { return null }
}

function git(dir: string, args: string[]): string | null {
  const r = spawnSync("git", ["-C", dir, ...args], { encoding: "utf8", windowsHide: true, timeout: 10_000 })
  return r.status === 0 ? r.stdout : null
}

/** 815-8 (the owner, 2026-11-20, Telegram 239: «Первые три раза кнопка не нажалась спустя 1 минуту»): measured on the server — the
 *  deployments door read 11 elements with two SYNCHRONOUS git calls each, 9–11 s with the core process frozen: every click of every page
 *  waited behind it. The door reads them with this one, all at once and without blocking. */
function gitAsync(dir: string, args: string[]): Promise<string | null> {
  return new Promise((resolve) => {
    let out = ""
    const child = spawn("git", ["-C", dir, ...args], { windowsHide: true })
    const timer = setTimeout(() => child.kill(), 10_000)
    child.stdout.on("data", (b: Buffer) => { out += b.toString("utf8") })
    child.on("error", () => { clearTimeout(timer); resolve(null) })
    child.on("close", (code) => { clearTimeout(timer); resolve(code === 0 ? out : null) })
  })
}

/** The commit that runs (7 characters), or null: not installed, or built from a tag. */
function runningCommit(dir: string): string | null {
  try {
    const v = String((JSON.parse(readFileSync(join(dir, ".install-stamp.json"), "utf8")) as { version?: string }).version ?? "")
    return v.includes("+") ? v.split("+").pop()?.slice(0, 7) ?? null : null
  } catch { return null }
}
const newer = (head: string | null, running: string | null) => running !== null && head !== null && !head.startsWith(running) && !running.startsWith(head)

/** `same` — the last commit holds the code that runs: only records or items were committed since. */
function codeState(dir: string, head: string | null, status: string | null, nodeOnlyPassport: Set<string>, same: boolean): ElementCodeState | null {
  if (!head) return null
  const running = runningCommit(dir)
  const all = (status ?? "").split(/\r?\n/).filter(Boolean).map((l) => l.slice(3).replace(/^"|"$/g, "").split(" -> ").pop() ?? "")
  const changes = all.filter((p) => p && !NODE_WRITES.some((re) => re.test(p)) && !nodeWrites.RECORDS.some((re: RegExp) => re.test(p)) && !nodeOnlyPassport.has(p))
  return {
    head,
    running,
    changes: changes.slice(0, 20),
    changed: changes.length,
    pending: changes.length > 0 || (newer(head, running) && !same),
  }
}

/** The passport paths among the edits that differ from their commit only in the node's own fields (837-1). */
const changedPassports = (status: string | null): string[] =>
  (status ?? "").split(/\r?\n/).filter((l) => l.startsWith(" M ") || l.startsWith("M ") || l.startsWith("MM")).map((l) => l.slice(3).replace(/^"|"$/g, "")).filter((p) => PASSPORT_PATHS.has(p))

export function elementCodeState(dir: string): ElementCodeState | null {
  const head = git(dir, ["rev-parse", "--short=7", "HEAD"])?.trim() || null
  if (!head) return null
  const status = git(dir, ["status", "--porcelain", "--untracked-files=all"])
  const nodeOnly = new Set(changedPassports(status).filter((p) => onlyNodePassportFields(git(dir, ["show", `HEAD:${p}`]), readText(join(dir, p)))))
  const running = runningCommit(dir)
  return codeState(dir, head, status, nodeOnly, newer(head, running) && !code.differs(dir, running, "HEAD"))
}

export async function elementCodeStateAsync(dir: string): Promise<ElementCodeState | null> {
  const [head, status] = await Promise.all([gitAsync(dir, ["rev-parse", "--short=7", "HEAD"]), gitAsync(dir, ["status", "--porcelain", "--untracked-files=all"])])
  const nodeOnly = new Set<string>()
  for (const p of changedPassports(status)) if (onlyNodePassportFields(await gitAsync(dir, ["show", `HEAD:${p}`]), readText(join(dir, p)))) nodeOnly.add(p)
  const last = head?.trim() || null, running = runningCommit(dir)
  return codeState(dir, last, status, nodeOnly, newer(last, running) && (await gitAsync(dir, ["diff", "--quiet", running as string, "HEAD", ...code.COMPARED])) !== null)
}
