// @api an element starts the executor of its own matter
import { NextRequest, NextResponse } from "next/server"
import { actsFor, callerElement, callerOf, isNode, refusal } from "@/lib/node/caller"

// THE MATTER'S EXECUTOR (968-C1; Roma 1121, the law of CLAUDE.md §3: «a matter's work runs in that matter's own session»). POST
// `{ service?, chat, session, text, why: clock|words|step, title?, model?, effort? }` with the element's own key (`X-Node-Key`) — the
// core starts a headless run of that element's agent in its folder with the matter's conversation (`--session-id` first, `--resume`
// after), or queues it behind the run in flight: one slot per element. → `{ ok, started }` | `{ ok, queued: n }` | `{ ok:false, reason }`.
// GET `?service=<id>` → what runs and what waits. 🔒 Code speaks only to its own agent: an element's key starts only its own executor
// (`service` is the element itself); the node's key may name any element. The queue and the record — `lib/agent-kit/matter-run.cjs`.
export const dynamic = "force-dynamic"

const HEADERS = { "Cache-Control": "no-store" }
type Matter = {
  submit: (element: string, body: unknown) => Record<string, unknown> & { ok: boolean; reason?: string }
  status: (element: string) => Record<string, unknown> & { ok: boolean }
}
const runner = () => (globalThis as { __web4AgentMatter?: Matter }).__web4AgentMatter

/** Whose executor: an element's key — itself; the node's key — the element it names. */
function elementOf(req: NextRequest, named: unknown): { element: string } | { status: number; reason: string } {
  const caller = callerOf(req.headers)
  const element = isNode(caller) ? (typeof named === "string" ? named.trim() : "") : callerElement(caller) ?? ""
  if (!caller || !actsFor(caller, element) || (named !== undefined && named !== element)) return refusal(caller, "only its own matters")
  if (!/^[a-z][a-z0-9-]{0,39}$/.test(element)) return { status: 400, reason: "service must be an element id" }
  return { element }
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>
  try { body = (await req.json()) as Record<string, unknown> } catch {
    return NextResponse.json({ ok: false, reason: "invalid JSON" }, { status: 400, headers: HEADERS })
  }
  const who = elementOf(req, body.service)
  if (!("element" in who)) return NextResponse.json({ ok: false, reason: who.reason }, { status: who.status, headers: HEADERS })
  const m = runner()
  if (!m) return NextResponse.json({ ok: false, reason: "agent kits are not mounted in this process" }, { status: 503, headers: HEADERS })
  const r = m.submit(who.element, body)
  return NextResponse.json(r, { status: r.ok ? 200 : r.reason === "memory" ? 503 : 400, headers: HEADERS })
}

export async function GET(req: NextRequest) {
  const named = req.nextUrl.searchParams.get("service") ?? undefined
  const who = elementOf(req, named)
  if (!("element" in who)) return NextResponse.json({ ok: false, reason: who.reason }, { status: who.status, headers: HEADERS })
  const m = runner()
  if (!m) return NextResponse.json({ ok: false, reason: "agent kits are not mounted in this process" }, { status: 503, headers: HEADERS })
  return NextResponse.json(m.status(who.element), { headers: HEADERS })
}
