// @api give an element the public key of the owner's signed entry
import { NextRequest, NextResponse } from "next/server"

import { callerOf, refusal } from "@/lib/node/caller"
import press from "@/lib/node/owner-press.cjs"

// 1012-1: an element whose page holds the person's own switch checks the entry the Pult signed (lib/node/owner-press.cjs). Only the public
// half leaves the core, and only to an element or a native of this node.
export const dynamic = "force-dynamic"
const HEADERS = { "Cache-Control": "no-store" }

export async function GET(req: NextRequest) {
  const caller = callerOf(req.headers)
  if (!caller) {
    const r = refusal(caller)
    return NextResponse.json({ ok: false, reason: r.reason }, { status: r.status, headers: HEADERS })
  }
  return NextResponse.json({ ok: true, alg: "Ed25519", publicKey: press.publicKey(process.cwd()) }, { headers: HEADERS })
}
