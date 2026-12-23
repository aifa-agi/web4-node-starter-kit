// @api a Claude login's limit is fresh: whom it stopped goes on
import { NextRequest, NextResponse } from "next/server"
import { callerOf, isNode, refusal } from "@/lib/node/caller"

// THE LIMIT IS FRESH (1007; Roma, 2026-12-23, Telegram 3964: «проверь что Рома два и Геохрон тоже проснулись»). POST `{ login, by? }` with the
// node's key, from the status line that saw another account or a raised plan (`lib/agent-kit/renewed.cjs`). The builds and matters that login's
// limit held back are weighed again, the sessions it cut go on. It names no agent to wake: the core reads who was stopped from its own records.
export const dynamic = "force-dynamic"

const HEADERS = { "Cache-Control": "no-store" }
type Renew = (login: string, opts: { by: string | null }) => Promise<void>
const LOGIN = /^(node|own-[a-z0-9][a-z0-9-]{0,39})$/
const AGENT = /^[a-z][a-z0-9-]{0,39}$/

export async function POST(req: NextRequest) {
  const caller = callerOf(req.headers)
  if (!isNode(caller)) {
    const r = refusal(caller, "only its own affairs — the node's status line calls this door")
    return NextResponse.json({ ok: false, reason: r.reason }, { status: r.status, headers: HEADERS })
  }
  const body = (await req.json().catch(() => null)) as { login?: unknown; by?: unknown } | null
  const login = typeof body?.login === "string" ? body.login : ""
  if (!LOGIN.test(login)) return NextResponse.json({ ok: false, reason: "login is node or own-<element>" }, { status: 400, headers: HEADERS })
  const by = typeof body?.by === "string" && AGENT.test(body.by) ? body.by : null
  const renew = (globalThis as { __web4LimitRenewed?: Renew }).__web4LimitRenewed
  if (!renew) return NextResponse.json({ ok: false, reason: "agent kits are not mounted in this process" }, { status: 503, headers: HEADERS })
  console.log(`[node/limit-renewed] ${login}${by ? `, seen by ${by}` : ""}`)
  // the sessions wait for their turns to end — the status line does not
  void renew(login, { by }).catch((e: unknown) => console.log(`[node/limit-renewed] ${login}: ${e instanceof Error ? e.message : String(e)}`))
  return NextResponse.json({ ok: true }, { headers: HEADERS })
}
