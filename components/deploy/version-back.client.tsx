"use client"
// @local — the question under a row of the deployments board before an earlier version comes back; nothing else asks it this way
// «ВЕРНУТЬ» НА ДОСКЕ РАЗВЁРТЫВАНИЙ — ВОПРОС ПЕРЕД НАЖАТИЕМ (узел, шаг 1008-2). До этого шага кнопка срабатывала с первого касания и рождённому
// элементу ничего не возвращала; теперь она вправду меняет сайт — поэтому сначала называет, что вернётся и что останется как сейчас.
// Design: Intent — the architect at the desk, the site broke after a deployment: which version, is anything lost. Focal — the version by its own
// words; the rest is quiet text. Borders only, the board's own rhythm; no red: nothing is destroyed, the way forward stays.
import { useState } from "react"
import { Button } from "@/components/ui/button"

export type PreviousVersion = { version: string; at: string | null; source: "live" | "history" | "git"; commit: string | null; subject: string | null; loose?: number }
export type VersionBackWords = {
  /** кнопка у элемента, который собирается из своих коммитов */
  button: string
  ask: string
  /** `{when}` — когда та версия встала на сайт */
  was: string
  stays: string
  /** `{n}` — несохранённые файлы агента: уйдут отдельным коммитом */
  dirty: string
  /** `{n}` — что стояло на сайте вместе с той версией, но не вошло в её коммит */
  loose: string
  yes: string
  no: string
  refusals: Record<string, string>
}

const DOOR = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/api/node/deploy`

export function VersionBack({ id, to, dirty, note, words, lang, onStarted, onClose }: {
  id: string; to: PreviousVersion; dirty: number; note?: string; words: VersionBackWords; lang: string; onStarted: () => void; onClose: () => void
}) {
  const [busy, setBusy] = useState(false)
  const [refused, setRefused] = useState<string | null>(null)
  async function go() {
    setBusy(true)
    setRefused(null)
    const r = await fetch(DOOR, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ rollback: id }) }).catch(() => null)
    const d = (await r?.json().catch(() => null)) as { ok?: boolean; reason?: string } | null
    setBusy(false)
    if (d?.ok) onStarted()
    else setRefused(words.refusals[d?.reason ?? ""] ?? words.refusals.unknown)
  }
  return (
    <div data-block="k4vbq" className="flex flex-col gap-2 rounded-md border border-border p-3 text-sm" role="group" aria-labelledby={`back-${id}`} data-version-back={id}>
      <p data-block="v2rme" id={`back-${id}`} className="text-foreground">{words.ask} <span className="block font-medium text-pretty">{to.subject || to.version}</span></p>
      <p data-block="c8wyt" className="max-w-prose text-muted-foreground text-pretty">
        {to.at ? `${words.was.replace("{when}", new Date(to.at).toLocaleString(lang, { dateStyle: "medium", timeStyle: "short" }))} ` : ""}{to.commit ? words.stays : note}
      </p>
      {to.commit && dirty > 0 && <p data-block="n5tsa" className="max-w-prose text-muted-foreground text-pretty">{words.dirty.replace("{n}", String(dirty))}</p>}
      {to.loose ? <p data-block="x7hdf" className="max-w-prose text-muted-foreground text-pretty">{words.loose.replace("{n}", String(to.loose))}</p> : null}
      <div data-block="p3kzu" className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => void go()} disabled={busy} data-version-back-yes>{words.yes}</Button>
        <Button size="sm" variant="outline" onClick={onClose} disabled={busy}>{words.no}</Button>
      </div>
      {refused && <p data-block="q9jge" className="text-destructive" role="alert" data-version-back-refused>{refused}</p>}
    </div>
  )
}
