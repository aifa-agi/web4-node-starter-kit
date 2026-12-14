// @api the Pult's reminder card: «Отложить» puts it off for a chosen time (core step 967-1)
// Roma, 2026-12-14, Telegram 1064: «Кнопка отложить: раскрывает список: отложить на 30 минут, на 01:00, на 04:00, на один день, на одну
// неделю, на один месяц». The card closes and the same words come back at that minute as a new reminder — the core's own calendar
// (`lib/main-agent-cron/reminders.mjs`, the one place of the person's reminders, seen in «Крон события»), under the element's name, with
// the push and the card again. The element's own calendar is never written here: moving its matter's entry is the element's act (967, stage 2).
import "server-only"
import noticesStore from "@/lib/node/notices.cjs"
import { addReminder } from "@/lib/main-agent-cron/reminders.mjs"

type Out = { ok: true; minutes: number } | { ok: false; reason: string; status: number }
type Notice = { id: string; kind: string; from: string; who: string | null; text: string }
const ROOT = process.cwd()

export function snoozeAction(id: string, minutes: unknown, lang: string): Out {
  const m = Number(minutes)
  const at = (noticesStore as { snoozeAt: (m: number) => string | null }).snoozeAt(m)
  if (!at) return { ok: false, reason: "bad-minutes", status: 400 }
  const n = (noticesStore as { find: (r: string, id: string) => Notice | null }).find(ROOT, id)
  if (!n) return { ok: false, reason: "gone", status: 410 }
  if (n.kind !== "reminder") return { ok: false, reason: "not-a-reminder", status: 409 }
  // the reminder first: a failed write keeps the card where it is
  // the .mjs carries no types of its own: its JSDoc reads `notice = null` as «always null»
  const add = addReminder as unknown as (r: string, o: Record<string, unknown>) => { ok: boolean; why?: string; id?: string }
  const r = add(ROOT, { at, text: n.text, repeat: "once", lang, notice: { from: n.from, who: n.who } })
  if (!r.ok) {
    console.log(`[node/tg-app] notice ${id}: not put off — ${r.why}`)
    return { ok: false, reason: "calendar", status: 500 }
  }
  ;(noticesStore as { seen: (r: string, id: string) => unknown }).seen(ROOT, id)
  console.log(`[node/tg-app] notice ${id} put off ${m} min → ${at} (${r.id})`)
  return { ok: true, minutes: m }
}
