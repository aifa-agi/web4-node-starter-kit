// THE SAME EARS IN A MATTER'S OWN CHAT (node step 993-10 item 11; Roma, 2026-12-21, Telegram 3497: «Внутри проектов есть Messenger и в этом
// Messenger он же общается без маршрутизатора? Если это так то значит внутри чата с секретарём должны работать те же слушатели?»; 3499:
// «Хорошо это мы утвердили»). In the feed the router reads, beside the words, where the act happened, a time and displeasure, and code acts
// on them (993-10). Words written in the matter's chat of Projects never pass the router — the matter is known — so nobody listened there.
// Here: the element's door hands the person's own words with the run (`said`); the run starts AT ONCE, and beside it one small call fills a
// form (lib/instructions/element-v2/listener.md — the fast model, no tools, benched by scripts/listener-bench.mjs) and gives them to the
// element's own command `projects note <chat> "<words>" --attrs=<json>`. The note waits for the matter's one answer, where code — never the
// executor — asks the place, sets the time, says sorry. Late, silent or wrong-shaped — the answer goes as before.
// 🔒 The core never writes the element's data: its own command does, as the element. 🔒 On only where the router is on (router.json).
const routerRun = require('./router-run.cjs')
const hook = require('./route-hook.cjs')

const CHAT = /^[a-z0-9]{8,40}$/
const SAID_MAX = 2000
const MODEL = 'haiku'
const EFFORT = 'medium'

/** What the listener reads: the message, the person's clock, the last lines — for the third field only. */
function inputOf({ said, now, recent = [] }) {
  return [`Message: «${said}»`, `Time now: ${now}`, 'Last lines of this chat:', ...(recent.length ? recent.map((l) => `- ${l}`) : ['- (none)'])].join('\n')
}

/** The form → the attributes the element's code acts on (the router's own shape and clock rule), or null — nothing was told. */
const attrsOf = (d, clock) => (d && typeof d === 'object' ? hook.attrsOf({ place: d.place, when: d.when, spot: d.spot, minutes: d.minutes, what: d.what, wait: d.wait }, { displeased: d.displeased === true }, clock) : null)

/** The last lines of the matter's talk the element gave with its words («person: …» / «matter: …»), at most six, clipped. */
const linesOf = (list) => (Array.isArray(list) ? list : []).filter((l) => typeof l === 'string' && l.trim()).slice(-6).map((l) => l.replace(/\s+/g, ' ').trim().slice(0, 240))

/**
 * Listen to the person's words of ONE run → { act: 'note' | 'none' | 'late' | 'off' | 'failed', heard?, why?, ms, usd? }. Never throws, never waits for the run.
 * @param {{ root: string, element: string, dir: string, body: Record<string, unknown>, env?: Record<string, string | undefined>, alive?: () => boolean }} q
 *   alive — does the run these words started still work: its answer went out first — the note would fall under the next one, so it is dropped
 */
async function listen({ root, element, dir, body, env = process.env, alive = () => true }, { decide = routerRun.decide, runOwn = hook.runOwn, flagOn = hook.flagOn, now = Date.now } = {}) {
  const t0 = now()
  const chat = String(body?.chat ?? '')
  const said = String(body?.said ?? '').replace(/\s+/g, ' ').trim().slice(0, SAID_MAX)
  if (!said || !CHAT.test(chat) || !dir || !flagOn(root, element)) return { act: 'off', ms: 0 }
  const row = (r) => { hook.logLine(root, element, { door: 'matter', chat, ...r }); return r }
  let r = null
  try {
    r = await decide(inputOf({ said, now: hook.nowText(root, element, t0), recent: linesOf(body.recent) }), { model: MODEL, effort: EFFORT, pack: 'listener', env, timeoutMs: 45_000 })
  } catch (e) { return row({ act: 'failed', why: String(e?.message ?? e).slice(0, 160), ms: now() - t0 }) }
  const cost = { start: r.start, out: r.tokens?.out ?? 0, ...(Number.isFinite(r.usd) ? { usd: r.usd } : {}), model: r.model }
  if (r.err || !r.decision) return row({ act: 'failed', why: String(r.err ?? 'no decision').slice(0, 160), ...cost, ms: now() - t0 })
  const attrs = attrsOf(r.decision, hook.clockOf(root, element, t0))
  if (!attrs) return row({ act: 'none', ...cost, ms: now() - t0 })
  if (!alive()) return row({ act: 'late', heard: Object.keys(attrs), ...cost, ms: now() - t0 })
  const done = runOwn(root, dir, ['scripts/projects.mjs', 'note', chat, said.slice(0, 200), ...hook.attrsArg(attrs)])
  // an older template has no such command: the answer goes as before, and the journal says why
  return row({ act: done.ok ? 'note' : 'failed', heard: Object.keys(attrs), ...(done.ok ? {} : { why: String(done.why).slice(0, 160) }), ...cost, ms: now() - t0 })
}

module.exports = { listen, inputOf, attrsOf, linesOf, MODEL, EFFORT }
