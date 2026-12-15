// @api print an element's own page as an A4 PDF
import { NextRequest, NextResponse } from "next/server"
import { spawn } from "node:child_process"
import { mkdir, readFile, rm } from "node:fs/promises"
import { join } from "node:path"
import { actsFor, callerOf, refusal } from "@/lib/node/caller"
import { listServices, serviceUrl } from "@/lib/microservices/registry"
import { childEnv } from "@/lib/deploy/update-state"
import eyesDoor from "@/lib/node/eyes-door.cjs"

// THE NODE'S PRINTER FOR EVERY ELEMENT (core step 976). Roma, 2026-12-15, Telegram 1538: «напротив хлебных крошек справа должна быть
// надпись скачать PDF, PDF должен возвращать PDF страницу с дизайном»; 1551: «в формате A4 то есть по сути копия широкой версии». An
// element has no browser of its own (behind a server's wall above all), the node keeps one — its eyes' (`app/api/node/eyes`, 963-1) —
// so the node prints for every element: A4 sheets with the page's wide version and its design (`scripts/print.mjs`), one print at a
// time (a queue here), and the PDF goes back as bytes; the element keeps and serves it. This door is a tool, never a model.
// POST `{ from, path }` with the element's own key (X-Node-Key): `path` is a path of ITS OWN server — the door builds the address from
// the element's own port (the eyes' rule, `eyesDoor.ownPath`), so a neighbour or the outside world can never be printed through it.
export const dynamic = "force-dynamic"

const ROOT = process.cwd()
const HEADERS = { "Cache-Control": "no-store" }
let queue: Promise<unknown> = Promise.resolve()
function print(url: string, out: string, locale: string): Promise<{ code: number | null; text: string }> {
  const run = () => new Promise<{ code: number | null; text: string }>((resolve) => {
    let text = ""
    const child = spawn(process.execPath, [join(ROOT, "scripts", "print.mjs"), url, "--out", out, "--locale", locale], { cwd: ROOT, env: childEnv(), windowsHide: true })
    const timer = setTimeout(() => child.kill("SIGKILL"), 120_000)
    child.stdout.on("data", (d) => { text += String(d) })
    child.stderr.on("data", (d) => { text += String(d) })
    child.on("close", (code) => { clearTimeout(timer); resolve({ code, text }) })
    child.on("error", (e) => { clearTimeout(timer); resolve({ code: 1, text: String(e.message) }) })
  })
  const next = queue.then(run, run)
  queue = next.catch(() => null)
  return next
}

export async function POST(req: NextRequest) {
  const caller = callerOf(req.headers)
  if (!caller) return NextResponse.json({ ok: false, reason: refusal(null).reason }, { status: 401, headers: HEADERS })
  let body: { from?: unknown; path?: unknown }
  try { body = await req.json() } catch { return NextResponse.json({ ok: false, reason: "invalid JSON" }, { status: 400, headers: HEADERS }) }
  const from = typeof body.from === "string" ? body.from.trim() : ""
  const known = (listServices() as unknown as { id: string }[]).some((s) => s.id === from)
  if (!/^[a-z][a-z0-9-]{0,39}$/.test(from) || !known) return NextResponse.json({ ok: false, reason: "from must be an element of this node" }, { status: 400, headers: HEADERS })
  if (!actsFor(caller, from)) { const r = refusal(caller, "its own pages only"); return NextResponse.json({ ok: false, reason: r.reason }, { status: r.status, headers: HEADERS }) }
  const path = eyesDoor.ownPath(body.path) as string | null
  if (!path) return NextResponse.json({ ok: false, reason: "path must be a path of your own server, like /ru/artifacts/<id> — never another address" }, { status: 400, headers: HEADERS })
  const base = serviceUrl(from)
  if (!base) return NextResponse.json({ ok: false, reason: "your server has no port on this node" }, { status: 409, headers: HEADERS })
  const dir = join(ROOT, "data", "node", "print")
  await mkdir(dir, { recursive: true })
  const out = join(dir, `${from}-${Date.now()}.pdf`)
  // the sheet speaks the page's language: its first segment, when it is one
  const lang = /^\/([a-z]{2})(?:\/|$)/.exec(path)?.[1] ?? "en"
  const r = await print(`${base}${path}`, out, lang)
  const pdf = await readFile(out).catch(() => null)
  await rm(out, { force: true })
  if (!pdf || pdf.subarray(0, 5).toString("latin1") !== "%PDF-") {
    const why = r.text.split("\n").find((l) => l.startsWith("===PRINT_FAILED==="))?.replace("===PRINT_FAILED===", "").trim() || `the printer ended with ${r.code}`
    console.log(`[node/print] ${from} ${path}: not printed — ${why}`)
    return NextResponse.json({ ok: false, reason: why }, { status: 502, headers: HEADERS })
  }
  console.log(`[node/print] ${from} ${path}: ${pdf.length} bytes`)
  return new NextResponse(new Uint8Array(pdf), { headers: { ...HEADERS, "Content-Type": "application/pdf" } })
}
