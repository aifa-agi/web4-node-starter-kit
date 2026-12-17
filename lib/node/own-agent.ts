import type { NextRequest } from "next/server"
import { actsFor, callerElement, callerOf, isNode, refusal } from "@/lib/node/caller"

/** Whose own agent a door starts (968-C1 the executor of a matter, 983-4 the builder): an element's key — itself, the node's key — the element
 *  it names. Code speaks only to its own agent: an element naming another one is refused. */
export function ownElementOf(req: NextRequest, named: unknown, only: string): { element: string } | { status: number; reason: string } {
  const caller = callerOf(req.headers)
  const element = isNode(caller) ? (typeof named === "string" ? named.trim() : "") : callerElement(caller) ?? ""
  if (!caller || !actsFor(caller, element) || (named !== undefined && named !== element)) return refusal(caller, only)
  if (!/^[a-z][a-z0-9-]{0,39}$/.test(element)) return { status: 400, reason: "service must be an element id" }
  return { element }
}
