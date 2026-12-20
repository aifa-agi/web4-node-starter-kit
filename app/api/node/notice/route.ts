// @api a scheduled notice of an element into the main chat
import { NextRequest, NextResponse } from "next/server"
import { actsFor, callerOf, refusal } from "@/lib/node/caller"

import { listServices } from "@/lib/microservices/registry"
import { elementName } from "@/lib/web4-items/dashboard-rows"
import { noticeLang, sendNotice, settleNotice, type Own } from "@/lib/main-agent-cron/notice"
import { NOTICE_KINDS, type NoticeKind } from "@/lib/main-agent-cron/notice.i18n"
import noticeOwn from "@/lib/node/notice-own.cjs"

// УВЕДОМЛЕНИЕ ЭЛЕМЕНТА В ГЛАВНЫЙ ЧАТ (узел, шаг 636-8; владелец 2026-11-03 — «Дверь ядра «уведомление» (Рекомендую)»). POST
// `{ from, kind?, text }` с ключом узла: часы элемента в свою минуту — без модели; ядро шлёт ботом главного агента «⏰ Напоминание ·
// <имя агента>» и слова цитатой (`lib/main-agent-cron/notice.ts`). `from` — id элемента реестра (или `build`): шапка называет его.
// Договорённый API всех элементов — закон «Only agents talk to agents» (инструкция ядра, раздел 6).
// 989-9: `own: { text?, files? }` — «deliver my own-chat copy for me»: the core is the ONE sender in the element's chat (it wins over
// `ownBot: false`), the matters ride the notice (`lib/node/notice-own.cjs` checks them); the answer counts those copies in `own`.
// 990-3: `{ from, settle: "<notice id>" }` — the element's person decided about a matter of that reminder in its Mini App: the core asks
// the element's door once (989-12's peek) and rewrites the card in its own chat now → `{ ok, settled }` (404: no such open reminder).
export const dynamic = "force-dynamic"

const HEADERS = { "Cache-Control": "no-store" }

export async function POST(req: NextRequest) {
  const caller = callerOf(req.headers)
  if (!caller) {
    return NextResponse.json({ ok: false, reason: refusal(null).reason }, { status: 401, headers: HEADERS })
  }
  let body: { from?: unknown; kind?: unknown; text?: unknown; ownBot?: unknown; own?: unknown; settle?: unknown }
  try { body = await req.json() } catch {
    return NextResponse.json({ ok: false, reason: "invalid JSON" }, { status: 400, headers: HEADERS })
  }
  const from = typeof body.from === "string" ? body.from.trim() : ""
  const known = from === "build" || (listServices() as unknown as { id: string }[]).some((s) => s.id === from)
  if (!/^[a-z][a-z0-9-]{0,39}$/.test(from) || !known) {
    return NextResponse.json({ ok: false, reason: "from must be an element of this node" }, { status: 400, headers: HEADERS })
  }
  // 818-7a (817 H6): an element's own key acts only for itself; the node key — for anyone.
  if (!actsFor(caller, from)) {
    const r = refusal(caller)
    return NextResponse.json({ ok: false, reason: r.reason }, { status: r.status, headers: HEADERS })
  }
  if (body.settle !== undefined) {
    const id = typeof body.settle === "string" ? body.settle.trim() : ""
    if (!/^[A-Za-z0-9_-]{1,64}$/.test(id)) return NextResponse.json({ ok: false, reason: "settle is a notice id" }, { status: 400, headers: HEADERS })
    const settled = await settleNotice(process.cwd(), from, id)
    if (settled === null) return NextResponse.json({ ok: false, reason: "no open reminder of matters with that id" }, { status: 404, headers: HEADERS })
    return NextResponse.json({ ok: true, settled }, { headers: HEADERS })
  }
  const kind = (typeof body.kind === "string" ? body.kind : "reminder") as NoticeKind
  if (!NOTICE_KINDS.includes(kind)) return NextResponse.json({ ok: false, reason: `kind is one of: ${NOTICE_KINDS.join(", ")}` }, { status: 400, headers: HEADERS })
  const text = typeof body.text === "string" ? body.text.trim() : ""
  if (!text || text.length > 1500) return NextResponse.json({ ok: false, reason: "text is 1–1500 characters" }, { status: 400, headers: HEADERS })
  const own = (noticeOwn as { ownOf: (raw: unknown) => { ok: true; own: Own | null } | { ok: false; reason: string } }).ownOf(body.own)
  if (!own.ok) return NextResponse.json({ ok: false, reason: own.reason }, { status: 400, headers: HEADERS })
  const root = process.cwd()
  // Roma, 2026-12-17 (Telegram 2109, two reminders of one matter in one second): `ownBot: false` — the element already said it in its own
  // bot (a matter's nudge with its button); the core keeps the main chat and the Pult and sends no second copy there
  const out = await sendNotice(root, { kind, from, who: elementName(from, noticeLang(root)), text, ownBot: body.ownBot !== false, own: own.own })
  console.log(`[node/notice] ${from} ${kind} → ${out.ok ? out.detail : `failed: ${out.detail}`}`)
  return NextResponse.json(out, { status: out.ok ? 200 : 502, headers: HEADERS })
}
