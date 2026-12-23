// @api the Pult's list «Элементы пишут»: the words of every element, and «Прочитано всё» (core step 1002)
// Roma, 2026-12-22, Telegram 3855: «у вас икс уведомления от элементов открыть ведёт в пульт». The list is asked when its window opens, never
// with the Pult's polled state; opening it takes the chat's one line away (`lib/node/notice-digest.cjs`), «Прочитано всё» marks what the list
// showed (`upto`) — a word that came after it stays.
import "server-only"
import noticesStore from "@/lib/node/notices.cjs"
import noticeDigest from "@/lib/node/notice-digest.cjs"
import { writerName } from "@/lib/node/tg-app/state"

type Words = { id: string; at: string; from: string; who: string | null; text: string }
export type TgWordsList = { ok: true; list: { id: string; at: string; from: string; who: string; text: string }[]; upto: string | null }
const ROOT = process.cwd()

export function wordsAction(lang: "en" | "ru"): TgWordsList {
  const list = (noticesStore.quietOpen(ROOT) as Words[]).map(({ id, at, from, who, text }) => ({ id, at, from, who: writerName(from, who, lang), text }))
  void noticeDigest.opened(ROOT).catch(() => null)
  return { ok: true, list, upto: list[0]?.at ?? null }
}

export function wordsSeenAction(upto: unknown): { ok: true; read: number } | { ok: false; reason: string; status: number } {
  if (typeof upto !== "string" || !Number.isFinite(Date.parse(upto))) return { ok: false, reason: "bad-moment", status: 400 }
  const read = noticesStore.seenQuiet(ROOT, upto) as number
  void noticeDigest.poke(ROOT).catch(() => null)
  console.log(`[node/tg-app] the elements' words read: ${read} (up to ${upto})`)
  return { ok: true, read }
}
