// Samples of the phone film's pure rules (node step 980, tool `phone-film`): the scenario check names the bad step, the timeline, and
// what the screen shows at a moment. The tool's TypeScript is transpiled by the project's `typescript` into a temporary folder (as
// thread-timeline.test.mjs does). Exit code 1 on any miss.
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { pathToFileURL } from "node:url"
import ts from "typescript"

const dir = mkdtempSync(join(tmpdir(), "phone-film-"))
const src = readFileSync(new URL("../_tools/phone-film/types/phone-film.ts", import.meta.url), "utf8")
writeFileSync(join(dir, "f.mjs"), ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText)
const { checkScenario, stateAt, timelineOf, stepsOf } = await import(pathToFileURL(join(dir, "f.mjs")).href)
const swarmSrc = readFileSync(new URL("../_tools/phone-film/types/swarm.ts", import.meta.url), "utf8")
writeFileSync(join(dir, "s.mjs"), ts.transpileModule(swarmSrc, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText)
const { swarmAt, HERO_SLOTS, levelAt, IGNITIONS, swarmKeyframes, litIn, CALM_AFTER } = await import(pathToFileURL(join(dir, "s.mjs")).href)
// the scenes «one message, several matters» and «a model for every matter» (Roma 1817, 1822): their modules import one another
for (const name of ["motion", "swarm", "routing", "fork", "plan", "anatomy"]) {
  const code = ts.transpileModule(readFileSync(new URL(`../_tools/phone-film/types/${name}.ts`, import.meta.url), "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText
  writeFileSync(join(dir, `${name}.mjs`), code.replace(/from "\.\/([a-z-]+)"/g, 'from "./$1.mjs"'))
}
const { checkRouting, piecesOf, typedCount, beatsOf, routingAt, WIDE, NARROW } = await import(pathToFileURL(join(dir, "routing.mjs")).href)
const { forkAt, forkBeats, pointOf, neon, FORK_WIDE, FORK_NARROW } = await import(pathToFileURL(join(dir, "fork.mjs")).href)
const { checkPlan, planAt, planBeats, tapeOf, timeOf, PLAN_WIDE, PLAN_NARROW } = await import(pathToFileURL(join(dir, "plan.mjs")).href)
const { checkAnatomy, anatomyAt, anatomyBeats, ANATOMY_WIDE, ANATOMY_NARROW, LAYERS, TABLET, PAPER, PHONE } = await import(pathToFileURL(join(dir, "anatomy.mjs")).href)
rmSync(dir, { recursive: true, force: true })

let fails = 0
const eq = (name, got, want) => {
  const ok = JSON.stringify(got) === JSON.stringify(want)
  if (!ok) { fails++; console.error(`✗ ${name}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`) } else console.log(`✓ ${name}`)
}

const card = (id) => ({ do: "card", id, card: { kind: "choice", title: id, note: "", picture: "p.png", button: "Выбрать этот" } })
const film = { step: 1000, pause: 500, scenes: [
  { name: "a", variants: [[{ do: "voice", text: "Свет" }], [{ do: "voice", text: "Посылка" }]] },
  { name: "b", steps: [{ do: "dots" }, card("x"), card("y"), { do: "press", on: "y", label: "Выбрать этот" }, { do: "dissolve", id: "x" }] },
] }

eq("a sound scenario passes", checkScenario(film), null)
eq("the timeline: 6 steps of 1 s with 0.5 s pauses", timelineOf(film).total, 9000)
eq("loop 1 plays the second variant", stepsOf(film, 1)[0].step.text, "Посылка")
eq("the voice half way shows half its words", stateAt(film, 400).feed[0].text, "Св")
eq("a card takes the dots' place", stateAt(film, 3100).feed.map((f) => f.type), ["voice", "card"])
eq("a press lights its button only during its step", [stateAt(film, 6200).pressed?.label, stateAt(film, 7100).pressed], ["Выбрать этот", null])
eq("a dissolve fades, then the card is gone", [stateAt(film, 7500).feed.find((f) => f.key === "x")?.fading, stateAt(film, 8600).feed.some((f) => f.key === "x")], [0, false])

// negatives: every one names its step
eq("a matter card without its cover is refused (980, Roma 1719)", checkScenario({ scenes: [{ name: "s", steps: [{ do: "card", card: { kind: "matter", path: "p", created: "c", gist: "g", picture: "", buttons: [] } }] }] }),
  "scene «s», step 1: a matter card has no picture (980: every card carries its cover)")
eq("a dissolve of a card that never came is refused", checkScenario({ scenes: [{ name: "s", steps: [{ do: "dissolve", id: "z" }] }] }), "scene «s», step 1: no card «z» before it")
eq("a press in a closed Mini App is refused", checkScenario({ scenes: [{ name: "s", steps: [{ do: "press", on: "miniapp", label: "Закрыть" }] }] }), "scene «s», step 1: a press in the Mini App while it is closed")
eq("an unknown step is named", checkScenario({ scenes: [{ name: "s", steps: [{ do: "fly" }] }] }), "scene «s», step 1: unknown step «fly»")

// the swarm (Roma 1690): the same still at the same moment; a faint zone never brighter than its 20 %; no matter twice at once
const svc = Array.from({ length: 40 }, (_, n) => ({ name: `s${n}`, color: "#000", mark: "S", cards: Array.from({ length: 5 }, (_, c) => [`t${n}-${c}`, "c", "x", "1 ч"]) }))
eq("the swarm is the same at the same moment", JSON.stringify(swarmAt(HERO_SLOTS, svc, 9000)) === JSON.stringify(swarmAt(HERO_SLOTS, svc, 9000)), true)
eq("a faint card never passes its zone's 20 %", Math.max(...Array.from({ length: 60 }, (_, s) => swarmAt(HERO_SLOTS, svc, s * 777)).flat().filter((c) => HERO_SLOTS[c.slot].zone === "L").map((c) => c.opacity)) <= 0.2, true)
const dup = Array.from({ length: 60 }, (_, s) => swarmAt(HERO_SLOTS, svc, s * 777).filter((c) => c.opacity > 0).map((c) => c.card[0])).filter((v) => new Set(v).size !== v.length).length
eq("no matter shows twice at one moment (60 moments)", dup, 0)

// 1758: the neon lights — every ignition ends fully on, starts dark, and blinks (goes back down) except the snap; keyframes come from them
eq("every ignition starts dark and ends fully on", Object.values(IGNITIONS).every((g) => levelAt(g.keys, 0) === 0 && levelAt(g.keys, 1) === 1), true)
eq("blink2 and blink3 really blink", ["blink2", "blink3"].map((n) => IGNITIONS[n].keys.filter(([, v], j, a) => j > 0 && v < a[j - 1][1]).length), [2, 3])
eq("the hum holds half-bright", levelAt(IGNITIONS.hum.keys, 0.5) > 0.4 && levelAt(IGNITIONS.hum.keys, 0.5) < 0.55, true)
eq("the keyframes name every light", ["pf-snap", "pf-blink2", "pf-blink3", "pf-hum", "pf-off"].every((n) => swarmKeyframes().includes(`@keyframes ${n}{`)), true)

// 1766: order grows — every card in round 1, about half in round 2, fewer in 3 and 4, one single card in round 5, then nothing
const n = HERO_SLOTS.length
const lit = (k) => HERO_SLOTS.filter((_, i) => litIn(i, k, n)).length
eq("round 1 lights every card", lit(0), n)
eq("each next round lights fewer, round 5 one card, then none", [lit(1) < n && lit(1) > lit(2), lit(2) >= lit(3), lit(4), lit(5)], [true, true, 1, 0])
eq("after the calm the swarm is dark for good", swarmAt(HERO_SLOTS, svc, 600000).every((c) => c.opacity === 0 && c.k >= CALM_AFTER && c.length === Infinity), true)

// ── the scene «one message, several matters» ──
const matterCard = { kind: "matter", path: "p", created: "c", gist: "g", picture: "p.webp", buttons: [] }
const matter = (words, more = {}) => ({ color: "#fff", words, title: "Дело", topic: "t", stage: "Шаг 1 из 1", steps: [0, 1], done: "Создано", card: matterCard, model: { name: "Haiku", effort: "medium", step: 2, power: 2, line: "" }, ...more })
const scene = { chat: {}, placeholder: "", phrase: "Напомни про встречу. Узнай срок. Увеличь кнопку.", matters: [matter("Напомни про встречу."), matter("Узнай срок.", { steps: [5, 6] }), matter("Увеличь кнопку.", { steps: undefined, grows: { picture: "g.webp", x: 0.5, y: 0.6, from: 0.5 } })] }
const B = beatsOf(scene)
eq("a sound scene passes", checkRouting(scene), null)
eq("words out of order are refused", checkRouting({ ...scene, matters: [scene.matters[1], scene.matters[0]] }), "matter 2: its words are not in the phrase after the words before it")
eq("words not of the phrase are refused", checkRouting({ ...scene, matters: [matter("Купи хлеб.")] }), "matter 1: its words are not in the phrase after the words before it")
eq("a step lit before it comes is refused", checkRouting({ ...scene, matters: [matter("Узнай срок.", { steps: [6, 6] })] }), "matter 1: steps are [lit before, all], at most 12")
eq("a matter's card without its cover is refused", checkRouting({ ...scene, matters: [matter("Узнай срок.", { card: { ...matterCard, picture: "" } })] }), "matter 1: a matter's card with its cover")
eq("the pieces give the phrase back, every word with its matter", [piecesOf(scene).map((w) => w.text).join(""), piecesOf(scene).filter((w) => w.text === "срок.")[0].matter, piecesOf(scene).filter((w) => w.matter < 0).length], [scene.phrase, 1, 2])
eq("the typing: nothing, part, all", [typedCount(scene.phrase, 0), typedCount(scene.phrase, 0.5) > 10 && typedCount(scene.phrase, 0.5) < 45, typedCount(scene.phrase, 1)], [0, true, scene.phrase.length])
const at = (t) => routingAt(scene, t)
eq("the message types itself in three seconds (Roma 1817)", [at(B.type).typed, at(B.type + 3000).typed, at(B.sent - 1).sent, at(B.sent).sent], [0, scene.phrase.length, false, true])
eq("it stands for a second before the marker", at(B.mark - 1).marks, [0, 0, 0])
eq("the marker goes matter by matter", [at(B.mark + 660).marks, at(B.mark + 2 * 700 + 660).marks], [[1, 0, 0], [1, 1, 1]])
eq("the callouts are gone before the cards fall", [at(B.off - 10).calls, at(B.fall).calls.every((c) => c <= 0)], [[1, 1, 1], true])
eq("the phone halves into the corner, then comes back", [at(B.off).phone.s, at(B.fall).phone.s, Math.round(at(B.total - 1).phone.s * 100)], [1, 0.5, 100])
eq("no card before the fall, all three after it", [at(B.fall).cards.map((c) => c.o), at(B.pile).cards.map((c) => c.o)], [[0, 0, 0], [1, 1, 1]])
eq("a card shown lies above the others and full size", [at(B.show[1] + 2000).cards[1].z, Math.round(at(B.show[1] + 2000).cards[1].s * 100), Math.round(at(B.show[1] + 2000).cards[0].s * 100)], [20, WIDE.show.s * 100, WIDE.pile[0].s * 100])
eq("a check stays on a matter that had its turn", at(B.show[2]).cards.map((c) => c.badge > 0.9), [true, true, false])
eq("the part of the cover grows only in its own turn", [at(B.show[2]).cards[2].grow, Math.round(at(B.show[2] + 2500).cards[2].grow)], [0, 1])

// ── the fork of models ──
const F = forkBeats(scene)
eq("a matter's way ends at its own place", [0, 1, 2].map((i) => { const p = pointOf(FORK_WIDE, i, 1); return [Math.round(p.x), Math.round(p.y)] }), FORK_WIDE.ends.map((e) => [e.x, e.y]))
eq("the points turn left, straight, right", F.trips.map((t) => Math.round(forkAt(scene, t + 900).lever)), [38, 0, -38])
eq("a matter opens into its card only at the end of its way", [forkAt(scene, F.trips[0] + 1100).cards[0].open, forkAt(scene, F.trips[0] + 1800).cards[0].open, forkAt(scene, F.trips[0] + 1800).cards[1].open], [0, 1, 0])
eq("the models light after the last card, one by one", [forkAt(scene, F.names[0] - 1).names.map((n) => n.o), forkAt(scene, F.names[1] - 1).names.map((n) => n.o > 0)], [[0, 0, 0], [true, false, false]])
eq("the neon follows its script and stays lit", [neon("hum", 0), neon("hum", 1300) > 0.4 && neon("hum", 1300) < 0.55, neon("hum", 9999)], [0, true, 1])

// ── on a phone's page (the narrow layouts) ──
const small = (t) => routingAt(scene, t, NARROW)
// a card measures 318 × 314 at size 1; the corners of every card, turned as it stands
const boxOf = (c) => { const r = (Math.abs(c.r) * Math.PI) / 180; const w = (318 * Math.cos(r) + 314 * Math.sin(r)) * c.s / 2; const h = (314 * Math.cos(r) + 318 * Math.sin(r)) * c.s / 2; return [c.x - w, c.y - h, c.x + w, c.y + h] }
const inside = (t) => small(t).cards.every((c) => { const [a, b, d, e] = boxOf(c); return a >= -8 && b >= -8 && d <= NARROW.w + 8 && e <= NARROW.h + 8 })
eq("a resting card stays inside the narrow scene: fallen, put aside, shown", [B.pile - 1, B.show[0] - 1, ...B.show.map((x) => x + 2200)].map(inside), [true, true, true, true, true])
eq("the phone steps aside before its callouts only there", [[B.mark, B.call + 200].map((t) => small(t).phone.x), [B.mark, B.call + 200].map((t) => at(t).phone.x)], [[NARROW.phone[0].x, NARROW.phone[1].x], [WIDE.phone[0].x, WIDE.phone[0].x]])
const shown = boxOf({ ...NARROW.show })
const [nameTop, stepEnd, checkTop, checkEnd] = [NARROW.text.title, NARROW.text.stage + NARROW.type[1] * 1.2, NARROW.text.check, NARROW.text.check + NARROW.type[2] * 1.4]
eq("under the small phone and the pile: the name, the step, the card, the check — nothing over another", [NARROW.phone[2].y + 646 * NARROW.phone[2].s < nameTop, Math.max(...NARROW.pile.slice(0, 3).map((p) => boxOf(p)[3])) < nameTop, stepEnd < shown[1], shown[3] < checkTop, checkEnd <= NARROW.h], [true, true, true, true, true])
eq("a card has passed the place of its name before the name comes", [small(B.show[0] + 600).shows[0].title, boxOf(small(B.show[0] + 760).cards[0])[1] > stepEnd], [0, true])
eq("the fork's cards go down like steps and end above the models", [FORK_NARROW.ends.every((e, i, a) => !i || e.y - a[i - 1].y >= 40), FORK_NARROW.ends[2].y - FORK_NARROW.pill.h / 2 + 313 < FORK_NARROW.names.y, FORK_NARROW.names.y + 78 <= FORK_NARROW.h], [true, true, true])
eq("a matter's way ends at its own place there too", [0, 1, 2].map((i) => { const p = pointOf(FORK_NARROW, i, 1); return [Math.round(p.x), Math.round(p.y)] }), FORK_NARROW.ends.map((e) => [e.x, e.y]))
// the example that travels with the tool is sound in both languages, and both tell the same matters
const ex = ["", ".en"].map((l) => JSON.parse(readFileSync(new URL(`../_tools/phone-film/scenarios/fractera-routing/routing${l}.json`, import.meta.url), "utf8")))
eq("both languages of the example pass", ex.map(checkRouting), [null, null])
eq("they tell the same matters", ex.map((e) => JSON.stringify(e.matters.map((m) => [m.color, m.steps, m.model?.name, Boolean(m.was), Boolean(m.grows)]))).every((x, _, a) => x === a[0]), true)

// ── the plan: every matter has its own time (Roma 1836, 1840) ──
const plans = ["", ".en"].map((l) => JSON.parse(readFileSync(new URL(`../_tools/phone-film/scenarios/fractera-plan/plan${l}.json`, import.meta.url), "utf8")))
const [plan] = plans
const P = planBeats(plan)
const pl = (t, L) => planAt(plan, t, L)
eq("both languages of the plan pass", plans.map(checkPlan), [null, null])
eq("they plan the same days and dots", plans.map((e) => JSON.stringify([e.hours, e.now, e.till, e.lanes.map((m) => [m.color, m.from, m.to, m.dots, m.hero?.dot]), e.fresh.dots.map((d) => d.at)])).every((x, _, a) => x === a[0]), true)
eq("a task at a dot that is not there is refused", checkPlan({ ...plan, lanes: [{ ...plan.lanes[0], hero: { ...plan.lanes[0].hero, dot: 9 } }] }), `«${plan.lanes[0].name}»: its task stands at a dot it does not have`)
eq("a tape that runs to a nameless day is refused", checkPlan({ ...plan, till: [7, 10] }), "the tape runs to a day that has no name")
eq("a new matter needs both its dots", checkPlan({ ...plan, fresh: { ...plan.fresh, dots: plan.fresh.dots.slice(0, 1) } }), "the new matter has two dots: made, and its hour")
eq("the tape and the clock say the same moment, the night is folded", [[0, 10.5], [1, 10.75], [2, 19]].map((m) => timeOf(plan, PLAN_WIDE, tapeOf(plan, PLAN_WIDE, m)).map((x) => Math.round(x * 100) / 100)), [[0, 10.5], [1, 10.75], [2, 19]])
eq("from the evening to the morning — only the night's few px", tapeOf(plan, PLAN_WIDE, [1, plan.hours[0]]) - tapeOf(plan, PLAN_WIDE, [0, plan.hours[1]]), PLAN_WIDE.night)
eq("fifteen matters fly down from above and stop at the first one", [plan.lanes.length, Math.round(pl(P.reel).scroll), Math.round(pl(P.flash[0]).scroll)], [15, -15 * PLAN_WIDE.row, 0])
eq("the matter begun before and the last but one seen flash", P.heroes, [0, PLAN_WIDE.seen - 2])
eq("both names are big together, then both are as they were", [pl(P.flash[1] + 900).lanes, pl(P.dots).lanes].map((l) => P.heroes.map((i) => Math.round(l[i].big))), [[1, 1], [0, 0]])
eq("the dots come after the names, today's tasks after the dots", [pl(P.dots).lanes[0].dots[0] <= 0, pl(P.calls).lanes[0].dots.every((d) => Math.round(d) === 1), pl(P.calls).calls, pl(P.off - 10).calls], [true, true, [0, 0], [1, 1]])
eq("everything goes one row lower, and a placeholder keeps the free row", [pl(P.down).shift, pl(P.holder).shift > PLAN_WIDE.row * 0.8, pl(P.strip - 10).holder.o, pl(P.strip + 400).holder.o], [0, true, 1, 0])
const [made, hour] = plan.fresh.dots.map((d) => d.at)
eq("the new strip goes through the night: made today, its hour tomorrow", [made[0], hour[0], tapeOf(plan, PLAN_WIDE, made) > tapeOf(plan, PLAN_WIDE, [0, plan.now])], [0, 1, true])
eq("time stands while the canvas is told, then runs to the hour", [pl(P.quiet).time, pl(P.hit).time].map((x) => x.map((y) => Math.round(y * 100) / 100)), [[0, plan.now], plan.till])
eq("the agent writes only when the line has come to the dot", [pl(P.hit).message <= 0, Math.round(pl(P.hit + 1000).message)], [true, 1])
for (const [name, L] of [["wide", PLAN_WIDE], ["narrow", PLAN_NARROW]]) {
  const x0 = tapeOf(plan, L, [0, plan.now])
  const dots = [...P.heroes.map((i) => plan.lanes[i].dots[plan.lanes[i].hero.dot]), made, hour].map((m) => tapeOf(plan, L, m) - x0 + L.line)
  eq(`${name}: every callout and the new matter's hour are inside the scene`, dots.every((x, k) => { const c = L.calls[k]; return x > 8 && x < L.w - 12 && [x + c.dx, x + c.dx + c.length].every((e) => e >= 0 && e <= L.w) }), true)
  eq(`${name}: the rows seen fit the canvas`, L.canvas.y + L.canvas.pad + L.seen * L.row - 12 <= L.h + 1, true)
}

// ── the anatomy: what a matter is made of (Roma 1854, 1856) ──
const bodies = ["", ".en"].map((l) => JSON.parse(readFileSync(new URL(`../_tools/phone-film/scenarios/fractera-anatomy/anatomy${l}.json`, import.meta.url), "utf8")))
const [body] = bodies
const A = anatomyBeats(body)
const an = (t, L) => anatomyAt(body, t, L)
eq("both languages of the anatomy pass", bodies.map(checkAnatomy), [null, null])
eq("a card without its artifacts button is refused", checkAnatomy({ ...body, card: { ...body.card, buttons: ["В Проекты"] } }), "the card has two buttons: the chat and the artifacts")
eq("a card without its model is refused", checkAnatomy({ ...body, card: { ...body.card, model: "" } }), "the card shows its model")
eq("a nameless layer is refused", checkAnatomy({ ...body, parts: body.parts.slice(1) }), "8 parts have names: path, time, model, gist, title, picture, two buttons")
eq("a pick past the third option is refused", checkAnatomy({ ...body, artifact: { ...body.artifact, groups: [{ title: "t", pick: 3 }] } }), "a group has three options, the pick is 0, 1 or 2")
eq("the card comes facing, turns, then stands aside", [an(A.turn).pose, an(A.calls).pose, an(A.press).pose].map((p) => [p.x, p.ry]), ANATOMY_WIDE.card.map((p) => [p.x, p.ry]))
eq("its layers part only while they are named", [an(A.split).layers, an(A.calls).layers, an(A.press).layers].map((l) => l.map((x) => Math.round(x.e * 100) / 100)).map((l) => [Math.min(...l), Math.max(...l)]), [[0, 0], [1, 1], [0, 0]])
eq("the names come one after another, overlapping a little, and all stand together", [an(A.calls + 700).calls.map((c) => c > 0), an(A.off - 10).calls], [[true, true, true, false, false, false, false, false], Array(LAYERS.length).fill(1)])
eq("one button is lit at a time: the artifacts, then the chat (Roma 1854)", [A.calls, A.paper + 1000, A.phone + 900].map((t) => an(t).keys.map((k) => k.lit)), [[0, 0], [0, 1], [1, 0]])
eq("group by group: picked, then the page goes on", A.groups.map((t) => [an(t + 1100).view, an(t + 1100).groups.map((b) => Math.round(b.check))]), [[0, [1, 0, 0]], [1, [1, 1, 0]], [2, [1, 1, 1]]])
eq("the sheet falls after the last pick and a pause", [A.paper - (A.groups[2] + 1500) >= 500, an(A.paper).paper.o, an(A.paper + 950).paper.p], [true, 0, 1])
eq("the page opens straight from the press, and the scene rests on the matter's own chat (Roma 1896, 1898: no flying sheets, no common chat)", [["sheets", "common", "fly", "landed", "homes"].filter((k) => k in an(A.phone + 1500)), A.tablet - A.press < 600, A.end - A.phone >= 620 + 3 * 260 + 420, an(A.end - 10).chat.every((c) => c === 1)], [[], true, true, true])
eq("every film names the words of its round button, in both languages (Roma 1908, 1911)", ["fractera-anatomy/anatomy", "fractera-routing/routing", "fractera-plan/plan", "fractera-hero/hero"].flatMap((n) => ["", ".en"].map((l) => JSON.parse(readFileSync(new URL(`../_tools/phone-film/scenarios/${n}${l}.json`, import.meta.url), "utf8")).controls)).every((c) => c && c.pause && c.play && c.pause !== c.play), true)
const rect = (p, { w, h }) => [p.x - (w * p.s) / 2, p.y - (h * p.s) / 2, p.x + (w * p.s) / 2, p.y + (h * p.s) / 2]
const meet = (a, b) => Math.min(a[2], b[2]) - Math.max(a[0], b[0]) > 30 && Math.min(a[3], b[3]) - Math.max(a[1], b[1]) > 30
for (const [name, L] of [["wide", ANATOMY_WIDE], ["narrow", ANATOMY_NARROW]]) {
  const phone = rect(L.phone, PHONE)
  eq(`${name}: the phone covers a part of the tablet and of the sheet, all of it inside the scene`, [meet(phone, rect(L.tablet, TABLET)), meet(phone, rect(L.paper, PAPER)), phone[0] >= 0 && phone[2] <= L.w && phone[3] <= L.h + 1], [true, true, true])
  eq(`${name}: every name fits the scene and has a layer that lies by it`, [L.along.length, L.calls.top + 7 * L.calls.step + 30 <= L.h, L.calls.end <= L.w], [8, true, true])
}

if (fails) { console.error(`phone-film: ${fails} miss(es)`); process.exit(1) }
console.log("phone-film: all samples pass")
