// @api let an element bring a page of the person's browser forward
import { NextRequest, NextResponse } from "next/server"
import { actsFor, callerOf, refusal } from "@/lib/node/caller"

import { listServices } from "@/lib/microservices/registry"
import browser from "@/lib/node/browser.cjs"
import lock from "@/lib/agent-kit/chrome-lock.cjs"

// БРАУЗЕР ЧЕЛОВЕКА ИЗ TELEGRAM — ДВЕРЬ ЭЛЕМЕНТОВ (узел, шаг 767). Владелец 2026-11-16: «если пользуйтесь с ним разговаривать на предмет
// управления браузером то соотносится ли это с возможностями его элемента». Агент элемента делает работу своего поля в браузере сам
// (расширение Claude), а вывести вкладку человеку на экран умеет только macOS — эту часть ядро отдаёт всем элементам без модели:
// POST `{ from, focus: <адрес или хост> }` — вкладка выходит вперёд; `{ from, open: <https://…>, profile?: <имя профиля Chrome> }` —
// страница открывается перед глазами. С ключом узла (`X-Node-Key`), как `tell-core`.
// 1012-1: на узле, где «Браузер» держит переключатель человека (`browser-gate`), адрес называет не просящий, а «Браузер» — по номеру своей
// остановки: `{ from, do: 'front' | 'open' | 'where', stop }`; `where` — где вкладка стоит сейчас, без параметров адреса. `focus` и `open`
// с произвольным адресом там отказаны: страницу по слову человека показывает `npm run browser` главного агента.
// 🔒 Элементу не отдаётся список вкладок, ни заголовок, ни адрес: ответ — только «нашлась / открыта» или причина. Поиск — по адресу или
// хосту, не по словам: слова заголовков чужих вкладок — данные человека.
// 🔒 Браузер этого компьютера — архитектора: элемент на подписке своего человека (689) и самостоятельное приложение (804-3) —
// отказ с причиной (`elementMay`).
export const dynamic = "force-dynamic"

const ROOT = process.cwd()
const HEADERS = { "Cache-Control": "no-store" }

type Result = { ok: boolean; reason?: string; host?: string; profile?: string; front?: string }

/** Does «Браузер» keep the person's switch here? An unreadable registry — yes: a doubt never opens an address. */
const gated = () => { try { return lock.keeper(ROOT) !== null } catch { return true } }

export async function POST(req: NextRequest) {
  const caller = callerOf(req.headers)
  if (!caller) {
    return NextResponse.json({ ok: false, reason: refusal(null).reason }, { status: 401, headers: HEADERS })
  }
  let body: { from?: unknown; focus?: unknown; open?: unknown; profile?: unknown; do?: unknown; stop?: unknown }
  try { body = await req.json() } catch {
    return NextResponse.json({ ok: false, reason: "invalid JSON" }, { status: 400, headers: HEADERS })
  }
  const from = typeof body.from === "string" ? body.from.trim() : ""
  const known = (listServices() as unknown as { id: string }[]).some((s) => s.id === from)
  if (from === "build" || !/^[a-z][a-z0-9-]{0,39}$/.test(from) || !known) {
    return NextResponse.json({ ok: false, reason: "from must be an element of this node" }, { status: 400, headers: HEADERS })
  }
  // 818-7a (817 H6): an element's own key acts only for itself; the node key — for anyone.
  if (!actsFor(caller, from)) {
    const r = refusal(caller)
    return NextResponse.json({ ok: false, reason: r.reason }, { status: r.status, headers: HEADERS })
  }
  const denied = browser.elementMay(ROOT, from) as string | null
  if (denied) {
    console.log(`[node/browser] ${from} refused: ${denied}`)
    return NextResponse.json({ ok: false, reason: denied }, { status: 403, headers: HEADERS })
  }
  if (body.do !== undefined) {
    const act = body.do
    if (act !== "front" && act !== "open" && act !== "where") return NextResponse.json({ ok: false, reason: "do: front, open or where" }, { status: 400, headers: HEADERS })
    const stop = String(body.stop ?? "")
    const found = await lock.stopPage(stop, { root: ROOT }) as { ok: boolean; status: number; reason?: string; page?: string }
    if (!found.ok) return NextResponse.json({ ok: false, reason: found.reason }, { status: found.status, headers: HEADERS })
    const r = (await browser.forStop(act, stop, found.page ?? "")) as Result & { url?: string | null }
    console.log(`[node/browser] ${from} ${act} of stop ${stop} → ${r.ok ? "ok" : r.reason}`)
    return NextResponse.json(r.ok ? { ok: true, ...(r.host ? { host: r.host } : {}), ...(r.url ? { url: r.url } : {}) } : { ok: false, reason: r.reason }, { status: r.ok ? 200 : r.reason === "not-found" ? 404 : 409, headers: HEADERS })
  }
  // 1043-R5: the element that opens pages in the person's Chrome (`chrome-open`) brings its own tab forward: `focus` with a whole address, no host.
  const ownTab = typeof body.focus === "string" && /^https:\/\//.test(body.focus.trim()) && body.open === undefined && lock.opensChrome(from, ROOT)
  if (!ownTab && gated()) return NextResponse.json({ ok: false, reason: "ask-browser" }, { status: 403, headers: HEADERS })
  let out: Result
  if (typeof body.focus === "string") {
    const target = body.focus.trim()
    const address = browser.cleanUrl(target) as string | null
    const host = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(target) ? target : null
    if (!address && !host) return NextResponse.json({ ok: false, reason: "focus takes an address (https://…) or a host" }, { status: 400, headers: HEADERS })
    const r = (await browser.focus(address ?? host)) as Result & { tab?: unknown }
    out = r.ok ? { ok: true } : { ok: false, reason: r.reason }
  } else if (typeof body.open === "string") {
    const profile = typeof body.profile === "string" && body.profile.trim() ? body.profile.trim().slice(0, 80) : null
    const r = (await browser.open(body.open, { profile })) as Result
    out = r.ok ? { ok: true, host: r.host, ...(r.profile ? { profile: r.profile } : {}), ...(r.front ? { front: r.front } : {}) } : { ok: false, reason: r.reason }
  } else {
    return NextResponse.json({ ok: false, reason: "focus or open is required" }, { status: 400, headers: HEADERS })
  }
  console.log(`[node/browser] ${from} ${typeof body.focus === "string" ? "focus" : "open"} → ${out.ok ? "ok" : out.reason}`)
  return NextResponse.json(out, { status: out.ok ? 200 : out.reason === "not-found" ? 404 : 409, headers: HEADERS })
}
