// @api the Pult's deploy window: the person puts an element's new version live inside Telegram (core step 1008-1)
// «РАЗВЕРНУТЬ» FROM THE PHONE. Roma, 2026-12-23 (fractera.ai, 1444): «развёртывание через сайт … требует переход на сайт … недопустимо».
// `status` — what the window draws: the list of what goes live, or the course, or the end; `go` — the person's press, with the fingerprint
// of the list they saw; `say` — their words to the agent instead of a press: nothing goes live; `back` (1008-3) — «Вернуть прежнюю версию»
// after the end, with the version they saw: it goes live as a card of its own, and the window follows that one. No agent calls this door:
// every call is signed by Telegram (route.ts), `go` and `back` need a launch of at most an hour. The rules live in lib/deploy/deploy-card.cjs.
import nodeLine from "@/lib/agent-kit/node-line.cjs"
import deployCard from "@/lib/deploy/deploy-card.cjs"
import asks from "@/lib/node/person-asks.cjs"
import { knownElement } from "@/lib/node/person-secret-save"
import win from "@/lib/node/tg-app/deploy-window.cjs"

type Facts = { ok: boolean; name: string; site: string | null; commit: string; running: string | null; count: number | null; subjects: string[]; lines: string[]; said: boolean; more: number; dirty: number; settings: boolean; seconds: number | null; open: boolean; print: string; nothing: boolean; reason?: string }
type Card = { id: string; by?: string; text: string; at: string; check: string; deploy?: Facts; reply?: string | null; doneAt: string | null }
type Out = { ok: true; [k: string]: unknown } | { ok: false; reason: string; status: number; [k: string]: unknown }
type Wake = (service: string, opts: { text?: string; from?: string; confirmed?: boolean }) => Promise<{ ok: boolean; reason?: string }>

/** Only what the window draws — never a path of this computer. */
const shown = (f: Facts) => ({ name: f.name, site: f.site, lines: f.lines, more: f.more, count: f.count, subjects: f.subjects, dirty: f.dirty, settings: f.settings, seconds: f.seconds, open: f.open, print: f.print, commit: f.commit.slice(0, 7), running: f.running?.slice(0, 7) ?? null, nothing: f.nothing })

type Back = { version: string; subject: string; at: string | null }

export async function deployAction(root: string, id: string, act: unknown, body: { print?: unknown; reply?: unknown; to?: unknown } | null, by: string, lang = "ru"): Promise<Out> {
  const card = deployCard.find(root, id) as Card | null
  if (!card) return { ok: false, reason: "gone", status: 410 }
  const element = card.check.slice("deploy:".length)
  if (act === "status") {
    const run = deployCard.status(root, id) as { state: string }
    if (run.state === "done") return { ok: true, run, back: (await deployCard.backTo(root, element)) as Back | null }
    if (!["ask", "again", "failed"].includes(run.state)) return { ok: true, run }
    // the list is fresh at every opening: a commit that came after the card stands in it before the press, and is said
    const f = deployCard.facts(root, element, { lines: card.deploy?.said ? card.deploy.lines : [] }) as Facts
    if (!f.ok) return { ok: false, reason: f.reason ?? "no-element", status: 404 }
    const changed = f.print !== card.deploy?.print
    if (changed) asks.setDeploy(root, id, { deploy: f })
    return { ok: true, run, sheet: shown(f), changed }
  }
  if (act === "go") {
    const r = deployCard.press(root, id, { print: typeof body?.print === "string" ? body.print : null, by }) as { ok: boolean; reason?: string; already?: boolean; queued?: boolean; sheet?: Facts }
    console.log(`[node/tg-app] deploy ${element} (card ${id}) by ${by} → ${r.ok ? (r.already ? "already going" : r.queued ? "queued behind another" : `started, ${card.deploy?.commit.slice(0, 7)}`) : r.reason}`)
    if (!r.ok) return { ok: false, reason: r.reason ?? "refused", status: r.reason === "gone" ? 410 : 409, ...(r.sheet ? { sheet: shown(r.sheet) } : {}) }
    return { ok: true, run: deployCard.status(root, id) }
  }
  if (act === "back") {
    const words = win.WORDS as Record<string, { dpBackCard: string }>
    const text = (words[lang] ?? words.en).dpBackCard.replace("{name}", card.deploy?.name ?? element)
    const r = (await deployCard.bringBack(root, id, { to: body?.to, by, text })) as { ok: boolean; reason?: string; card?: string; already?: boolean; back?: Back }
    console.log(`[node/tg-app] deploy ${element}: back to ${String(body?.to)} (card ${id}) by ${by} → ${r.ok ? `${r.already ? "already going" : "started"}, card ${r.card}` : r.reason}`)
    if (!r.ok || !r.card) return { ok: false, reason: r.reason ?? "refused", status: r.reason === "gone" ? 410 : 409, ...(r.back ? { back: r.back } : {}) }
    return { ok: true, card: r.card, run: deployCard.status(root, r.card) }
  }
  if (act === "say") {
    if (!asks.reply(root, id, body?.reply)) return { ok: false, reason: "answer-empty", status: 400 }
    const kept = deployCard.find(root, id) as Card
    const who = kept.by && kept.by !== "build" && knownElement(kept.by) ? kept.by : "build"
    const wake = (globalThis as { __web4AgentWake?: Wake }).__web4AgentWake
    if (typeof wake !== "function") return { ok: false, reason: "no-agent-kit", status: 503 }
    const words = `${who === "build" ? "" : "Working process: "}${nodeLine.head("person-done", who)}${asks.sayText(kept, root)}`
    const out = await wake(who, { text: words, from: "node", confirmed: true })
    console.log(`[node/tg-app] deploy card ${id}: the person's words instead of a press → ${who}: ${out.ok ? "woken" : out.reason}`)
    return out.ok ? { ok: true } : { ok: false, reason: String(out.reason ?? "refused"), status: 503 }
  }
  return { ok: false, reason: "bad-do", status: 400 }
}
