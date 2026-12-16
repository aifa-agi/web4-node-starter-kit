#!/usr/bin/env node
// THE STILLS OF A PHONE FILM (node step 980; Roma, Telegram 1714, 1728, 1733) — the tool `_tools/phone-film` drawn without a page and
// without a model: the tool's own React files bundled by the project's esbuild, rendered to HTML at a moment, shot by the project's
// Playwright. The frames are the SAME drawing the film plays (stateAt), so a frame approved is the film approved.
//   node scripts/phone-film.mjs <scenario.json> [--out <dir>] [--loop <n>]          — a key frame per step: frame-01.png …
//   node scripts/phone-film.mjs <scenario.json> --at <ms> [--loop <n>] [--out <dir>] — one moment
//   node scripts/phone-film.mjs <scenario.json> --card <id> [--out <dir>]            — one card alone, without the phone (1733)
//   node scripts/phone-film.mjs <services.json> --swarm [--at <ms>] [--out <dir>]     — the swarm of notification cards, 1440 × 1075
//   add --video <seconds> [--fps <n>] [--from <ms>] — every frame drawn as a still (the same pure moment), joined into an MP4 by ffmpeg
// Pictures in the scenario are paths beside the scenario file (or addresses); they are inlined for the shot.
import { mkdtempSync, readFileSync, rmSync, writeFileSync, mkdirSync, existsSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, extname, join, resolve } from "node:path"
import { pathToFileURL, fileURLToPath } from "node:url"
import { build } from "esbuild"

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const args = process.argv.slice(2)
const opt = (name) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : undefined }
const file = args.find((a, i) => !a.startsWith("--") && !(i > 0 && args[i - 1].startsWith("--")))
if (!file) { console.error("usage: node scripts/phone-film.mjs <scenario.json> [--out dir] [--loop n] [--at ms] [--card id]"); process.exit(1) }
const scenarioPath = resolve(file)
const out = resolve(opt("out") ?? dirname(scenarioPath))
const loop = Number(opt("loop") ?? 0)
mkdirSync(out, { recursive: true })

// the pictures inline: a path beside the scenario becomes a data address, an http(s) address stays
const MIME = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml" }
const inline = (v) => {
  if (typeof v !== "string" || /^(https?:|data:)/.test(v)) return v
  const p = resolve(dirname(scenarioPath), v)
  if (!existsSync(p) || !MIME[extname(p)]) return v
  return `data:${MIME[extname(p)]};base64,${readFileSync(p).toString("base64")}`
}
const walk = (o) => (Array.isArray(o) ? o.map(walk) : o && typeof o === "object" ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, k === "picture" ? inline(v) : walk(v)])) : o)
const scenario = walk(JSON.parse(readFileSync(scenarioPath, "utf8")))

// the tool bundled once for Node: its .tsx and its CSS module, React from the project
const tmp = mkdtempSync(join(tmpdir(), "phone-film-"))
const entry = join(tmp, "entry.tsx")
writeFileSync(entry, `
import { renderToStaticMarkup } from "react-dom/server"
import PhoneFilm, { FilmCard } from ${JSON.stringify(join(ROOT, "_tools/phone-film/client/phone-film.client.tsx"))}
export { checkScenario, timelineOf, stepsOf } from ${JSON.stringify(join(ROOT, "_tools/phone-film/types/phone-film.ts"))}
export const film = (scenario, at, loop) => renderToStaticMarkup(<PhoneFilm scenario={scenario} at={at} loop={loop} />)
export const card = (data) => renderToStaticMarkup(<FilmCard card={data} />)
import { FilmSwarm } from ${JSON.stringify(join(ROOT, "_tools/phone-film/client/film-swarm.client.tsx"))}
export const swarm = (services, at) => renderToStaticMarkup(<FilmSwarm services={services} at={at} />)
`)
await build({ entryPoints: [entry], bundle: true, platform: "node", format: "esm", outfile: join(tmp, "film.mjs"), jsx: "automatic",
  loader: { ".module.css": "local-css" }, nodePaths: [join(ROOT, "node_modules")], logLevel: "error", banner: { js: "import { createRequire } from 'module'; const require = createRequire(import.meta.url);" } })
const mod = await import(pathToFileURL(join(tmp, "film.mjs")).href)
const style = readFileSync(join(tmp, "film.css"), "utf8")
rmSync(tmp, { recursive: true, force: true })

const isSwarm = args.includes("--swarm")
const bad = isSwarm ? null : mod.checkScenario(scenario)
if (bad) { console.error(`phone-film: ${bad}`); process.exit(1) }

// the moments: one, one card, or a key frame per step — the end of a step, the middle of a press, a dissolve, an opening or a close
const shots = []
const video = opt("video") ? Number(opt("video")) : 0
const fps = Number(opt("fps") ?? 25)
if (video) {
  // a video is stills of every moment: the same drawing as a still, so what is seen is what plays (no screen recorder in between)
  const from = Number(opt("from") ?? 0)
  for (let n = 0; n < Math.round(video * fps); n++) {
    const at = from + Math.round((n * 1000) / fps)
    shots.push({ name: `v-${String(n).padStart(5, "0")}.png`, quiet: true,
      html: isSwarm ? `<div style="position:relative;width:1440px;height:1075px;background:#14112b">${mod.swarm(scenario, at)}</div>` : mod.film(scenario, at, loop) })
  }
} else if (isSwarm) {
  const at = Number(opt("at") ?? 6000)
  shots.push({ name: `swarm-${at}.png`, html: `<div style="position:relative;width:1440px;height:1075px;background:#14112b">${mod.swarm(scenario, at)}</div>`, wide: true })
} else if (opt("card")) {
  const hit = mod.stepsOf(scenario, loop).find(({ step }) => step.do === "card" && step.id === opt("card"))
  if (!hit) { console.error(`phone-film: no card «${opt("card")}» in loop ${loop}`); process.exit(1) }
  shots.push({ name: `card-${opt("card")}.png`, html: mod.card(hit.step.card) })
} else if (opt("at") !== undefined) {
  shots.push({ name: `at-${opt("at")}.png`, html: mod.film(scenario, Number(opt("at")), loop) })
} else {
  const MID = new Set(["press", "dissolve", "close", "scroll", "type"])   // a typing step is shown half typed
  for (const [i, m] of mod.timelineOf(scenario, loop).marks.entries()) {
    const t = Math.round(m.start + m.length * (MID.has(m.step.do) ? 0.55 : 1))
    shots.push({ name: `frame-${String(i + 1).padStart(2, "0")}.png`, html: mod.film(scenario, t, loop), what: `${m.scene} · ${m.step.do}` })
  }
}

const { chromium } = await import(pathToFileURL(join(ROOT, "node_modules/playwright/index.mjs")).href)
let browser
for (const o of [{}, { channel: "chrome" }]) { try { browser = await chromium.launch({ headless: true, ...o }); break } catch {} }
if (!browser) { console.error("phone-film: no browser for the shots (npx playwright install chromium, or Chrome)"); process.exit(1) }
const page = await browser.newPage({ viewport: { width: isSwarm ? 1480 : 420, height: isSwarm ? 1120 : 760 }, deviceScaleFactor: isSwarm || video ? 1 : 3 })
for (const s of shots) {
  await page.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;padding:20px;background:#0b0d1a;display:inline-block}${style}</style><body>${s.html}`)
  await page.evaluate(async () => { await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))) })
  await page.waitForTimeout(80)
  // a swarm still keeps its paused keyframes (its light is the animation); the film's own loops are frozen
  await page.locator("[data-block^='phone-film']").first().screenshot({ path: join(out, s.name), ...(isSwarm ? {} : { animations: "disabled" }) })
  if (!s.quiet) console.log(`${join(out, s.name)}${s.what ? `  ${s.what}` : ""}`)
}
await browser.close()
if (video) {
  const { execFileSync } = await import("node:child_process")
  const mp4 = join(out, `${isSwarm ? "swarm" : "film"}-${video}s.mp4`)
  try {
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(fps), "-i", join(out, "v-%05d.png"), "-vf", "scale=1280:-2,format=yuv420p", "-c:v", "libx264", "-crf", "23", mp4])
    for (const s of shots) rmSync(join(out, s.name), { force: true })
    console.log(mp4)
  } catch { console.error(`phone-film: no ffmpeg — the frames stay in ${out} (v-00000.png …)`) }
}
