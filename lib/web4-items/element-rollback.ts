import "server-only"
import { spawnSync } from "node:child_process"
import { join } from "node:path"
import { elementDir } from "@/lib/web4-items/element-github"
import { versionBack } from "@/lib/web4-items/version-back.mjs"
import deployLock from "@/lib/deploy/deploy-lock.cjs"
import previewLock from "@/lib/deploy/preview-lock.cjs"

// ОТКАТ РОЖДЁННОГО ЭЛЕМЕНТА К ВЕРСИИ — НОВЫМ КОММИТОМ И СБОРКОЙ (шаг 322). Владелец 2026-09-27: «я у тебя не увидел кнопку
// откатить изменения?»; 2026-10-04: «да, начинаем 322, откат новым коммитом» и «Сохранить и откатить» для несохранённых правок.
// Коммит — `version-back.mjs` (1008-2: одно место для пульта, доски, Mini App, «откати» элемента и команды с машины; что возвращается, а что
// остаётся как сейчас — там). Здесь — запреты и сборка тем же путём, что «Развернуть» (`scripts/deploy-elements.mjs` вне дерева ядра:
// соседняя папка, без простоя; неудача — работает прежняя). Идёт развёртывание или ждёт предпросмотр — отказ словами, ничего не меняется.

export type RollbackResult =
  | { ok: true; commit: string; saved: string | null; target: string }
  | { ok: false; error: "not-born" | "bad-commit" | "not-in-history" | "deploy-running" | "preview-pending" | "folder-busy" | "same-version" | "git-failed"; detail?: string }

/** `env` — whom the deployment's end wakes (`FRACTERA_DEPLOY_BY`), the card it belongs to (`FRACTERA_DEPLOY_CARD`). */
export function rollbackElement(id: string, commit: string, env: Record<string, string> = {}): RollbackResult {
  const dir = elementDir(id)
  if (!dir) return { ok: false, error: "not-born" }
  if (deployLock.isRunning()) return { ok: false, error: "deploy-running" }
  if (previewLock.pendingPreview(process.cwd(), id)) return { ok: false, error: "preview-pending" }
  const r = versionBack(dir, commit) as { ok: true; commit: string; target: string; saved: string | null } | Extract<RollbackResult, { ok: false }>
  if (!r.ok) return r
  // вне дерева процессов ядра: пересборка ядра её не убьёт
  spawnSync(process.execPath, [join(process.cwd(), "scripts", "spawn-free.mjs"), join(process.cwd(), "scripts", "deploy-elements.mjs"), id], {
    cwd: process.cwd(), env: { ...process.env, ...env }, windowsHide: true, stdio: "ignore", timeout: 10_000,
  })
  return { ok: true, commit: r.commit.slice(0, 7), saved: r.saved?.slice(0, 7) ?? null, target: r.target }
}
