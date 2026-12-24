// @api one thought for the engine of an element's matters
import { NextRequest, NextResponse } from "next/server"
import { ownElementOf } from "@/lib/node/own-agent"

// THE THOUGHT OF A MATTER'S ENGINE (core step 1011-3). POST `{ pack: "planner" | "reader", input }` with the element's own key (`X-Node-Key`) → `{ ok, decision }` in the pack's form,
// or `{ ok: false, reason, until? }`: `limit` — the account's limit, until when; `busy`, `memory`, `failed` — again a little later; `walled`, `no-account` — this element thinks by a
// run of its executor. The core chooses the model; nothing is executed here (`lib/agent-kit/decide-run.cjs`). 🔒 An element's key thinks only for itself, on its own account.
export const dynamic = "force-dynamic"
export const maxDuration = 120

const HEADERS = { "Cache-Control": "no-store" }
type Answer = Record<string, unknown> & { ok: boolean; reason?: string }
const thinker = () => (globalThis as { __web4AgentDecide?: (element: string, body: unknown) => Promise<Answer> }).__web4AgentDecide
const say = (r: Answer, status: number) => NextResponse.json(r, { status, headers: HEADERS })

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>
  try { body = (await req.json()) as Record<string, unknown> } catch { return say({ ok: false, reason: "invalid JSON" }, 400) }
  const who = ownElementOf(req, body.service, "only its own matters")
  if (!("element" in who)) return say({ ok: false, reason: who.reason }, who.status)
  const think = thinker()
  if (!think) return say({ ok: false, reason: "agent kits are not mounted in this process" }, 503)
  const r = await think(who.element, { pack: body.pack, input: body.input, model: body.model, effort: body.effort })
  return say(r, r.ok ? 200 : r.reason === "pack" || r.reason === "input" ? 400 : 503)
}
