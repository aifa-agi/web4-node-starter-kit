// @api an element's builder: order, words, stop, check and merge
import { NextRequest, NextResponse } from "next/server"
import { ownElementOf } from "@/lib/node/own-agent"

// THE BUILDER BESIDE THE CHAT (983-4; Roma, 2026-12-17, Telegram 2004-2006: the talk, ONE build and ONE matter at the same time, each with its
// own memory). POST with the element's own key (`X-Node-Key`):
//   { chat, session, text, why: order|words|go, title?, pass?, by?, force? } — a build of that file starts in the element's copy of its code, or
//     waits: one build per element; `force` — the person's «build it anyway» past the limit's line → { ok, started } | { ok, queued } |
//     { ok, waits: { why, until } } | { ok: false, reason } (`no-builder` — the element's template does not know it);
//   { action: "stop", chat? } — the run and its processes end, its conversation and its branch stay;
//   { action: "merge" } — the node checks the copy of the build that runs now (the whole prebuild, a real build) and puts it into the main
//     folder's code, or answers with the red lines. Minutes: ask GET for its end.
// GET → what runs, what waits and until when, the check's stage or its last answer. Merged is not live: a deploy is the person's word.
export const dynamic = "force-dynamic"

const HEADERS = { "Cache-Control": "no-store" }
type Answer = Record<string, unknown> & { ok: boolean; reason?: string }
type Builder = {
  submit: (element: string, body: unknown) => Answer
  status: (element: string) => Answer
  stop: (element: string, chat: string | null) => Answer | Promise<Answer>
  merge: (element: string) => Answer
}
const ONLY = "only its own builds"
const say = (r: Answer, status = r.ok ? 200 : 400) => NextResponse.json(r, { status, headers: HEADERS })
const builder = () => (globalThis as { __web4AgentBuild?: Builder }).__web4AgentBuild
const NOT_MOUNTED = { ok: false, reason: "agent kits are not mounted in this process" }

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>
  try { body = (await req.json()) as Record<string, unknown> } catch { return say({ ok: false, reason: "invalid JSON" }) }
  const who = ownElementOf(req, body.service, ONLY)
  if (!("element" in who)) return say({ ok: false, reason: who.reason }, who.status)
  const b = builder()
  if (!b) return say(NOT_MOUNTED, 503)
  if (body.action === "stop") return say(await b.stop(who.element, typeof body.chat === "string" ? body.chat : null))
  if (body.action === "merge") return say(b.merge(who.element))
  if (body.action !== undefined && body.action !== "start") return say({ ok: false, reason: "action must be start, stop or merge" })
  return say(b.submit(who.element, body))
}

export async function GET(req: NextRequest) {
  const who = ownElementOf(req, req.nextUrl.searchParams.get("service") ?? undefined, ONLY)
  if (!("element" in who)) return say({ ok: false, reason: who.reason }, who.status)
  const b = builder()
  return b ? say(b.status(who.element)) : say(NOT_MOUNTED, 503)
}
