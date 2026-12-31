// @api sign one press of the owner made in the headquarters
import { NextRequest, NextResponse } from "next/server"

import { callerElement, callerOf, refusal } from "@/lib/node/caller"
import press from "@/lib/node/owner-press.cjs"

// 1012-2: POST { initData, what? } with the HQ's own key → { ok, token }: Telegram's launch data of the HQ's bot, checked by the core, becomes one signed
// press for «Браузер» (lib/node/owner-press.cjs, `pressFrom`). The node's own key opens nothing here: a command has no launch data of a person.
export const dynamic = "force-dynamic"
const HEADERS = { "Cache-Control": "no-store" }
const no = (reason: string, status: number) => NextResponse.json({ ok: false, reason }, { status, headers: HEADERS })

export async function POST(req: NextRequest) {
  const caller = callerOf(req.headers), via = callerElement(caller)
  if (!via) {
    const r = refusal(caller)
    return no(r.reason, r.status)
  }
  const body = (await req.json().catch(() => null)) as { initData?: unknown; what?: unknown } | null
  const out = press.pressFrom(process.cwd(), via, typeof body?.initData === "string" ? body.initData : "", Date.now(), body?.what) as { ok: boolean; token?: string; reason?: string; status?: number }
  console.log(`[node/press] ${via} → ${out.ok ? "signed" : out.reason}`)
  return out.ok ? NextResponse.json({ ok: true, token: out.token }, { headers: HEADERS }) : no(out.reason ?? "refused", out.status ?? 401)
}
