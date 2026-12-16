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

if (fails) { console.error(`phone-film: ${fails} miss(es)`); process.exit(1) }
console.log("phone-film: all samples pass")
