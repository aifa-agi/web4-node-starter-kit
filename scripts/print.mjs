// THE NODE'S PRINTER (core step 976). Roma, 2026-12-15, Telegram 1538: «напротив хлебных крошек справа должна быть надпись скачать
// PDF, PDF должен возвращать PDF страницу с дизайном»; 1551: «кнопку скачать PDF формате A4 то есть по сути копия широкой версии».
// One page of an element's own server → a PDF: sheets of A4, on each the page's WIDE version (1280 px of its layout across the sheet)
// with its design as the screen shows it — its colours, backgrounds and fonts, never a grey print sheet. The browser is the one the
// node's eyes use (scripts/eyes.mjs: Playwright's own Chromium, then Chrome, then Edge) and lives for one print; the door
// `app/api/node/print` runs one print at a time and is the only caller.
//   node scripts/print.mjs <url> --out <file.pdf> [--width 1280] [--locale ru-RU]
// What a sheet cannot hold leaves it: a fixed layer (a cookie strip, a floating button) is hidden, a sticky head stands where it is. What
// is not the page leaves it too: the node prints from this machine, where an element greets its owner — the shell's strip for the owner
// (`data-quick-nav`), the start hint (`data-awaiting-start`) — and the page's own presses marked `data-print="hide"` («Скопировать»,
// «Скачать PDF»): a sheet has nothing to press.
// Lines start with ===PRINT_…=== for the door.
import { statSync } from 'node:fs'

const args = process.argv.slice(2)
const flag = (name, fallback) => { const i = args.indexOf(`--${name}`); return i >= 0 && args[i + 1] ? args[i + 1] : fallback }
const url = args.find((a, i) => !a.startsWith('--') && !args[i - 1]?.match(/^--(out|width|locale)$/))
const out = flag('out', null)
const WIDTH = Number(flag('width', '1280'))
const LOCALE = flag('locale', 'en-US')
/** The width of an A4 sheet in CSS pixels (210 mm at 96 px to the inch): the page's layout is scaled to it. */
const A4_PX = 210 / 25.4 * 96
const fail = (msg) => { console.log(`===PRINT_FAILED=== ${msg}`); process.exit(1) }
if (!url || !/^https?:\/\//.test(url) || !out) fail('node scripts/print.mjs <http(s) address> --out <file.pdf> [--width 1280]')
if (!Number.isInteger(WIDTH) || WIDTH < 800 || WIDTH > 1920) fail('--width is 800…1920')

let chromium
try { ({ chromium } = await import('playwright')) } catch { fail('no playwright package — npm install in the core folder') }

async function launch() {
  const tried = []
  for (const opts of [{}, { channel: 'chrome' }, { channel: 'msedge' }]) {
    try { return await chromium.launch({ headless: true, ...opts }) } catch (e) { tried.push(`${opts.channel ?? 'playwright-chromium'}: ${String(e?.message ?? e).split('\n')[0].slice(0, 100)}`) }
  }
  fail(`no browser without a window on this computer (${tried.join(' · ')})`)
}

const browser = await launch()
try {
  const context = await browser.newContext({ viewport: { width: WIDTH, height: 1000 }, locale: LOCALE })
  const page = await context.newPage()
  const res = await page.goto(url, { waitUntil: 'networkidle', timeout: 60_000 })
  if (!res || !res.ok()) fail(`the page answered ${res?.status() ?? 'nothing'}`)
  await page.emulateMedia({ media: 'screen' })
  // a lazy picture loads only when it is near: walk the page once, then back to the top
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)) }
    window.scrollTo(0, 0)
    await document.fonts?.ready
  })
  await page.waitForLoadState('networkidle').catch(() => {})
  await page.evaluate(() => {
    for (const e of document.querySelectorAll('body *')) {
      const p = getComputedStyle(e).position
      if (p === 'fixed') e.style.setProperty('display', 'none', 'important')
      else if (p === 'sticky') e.style.setProperty('position', 'static', 'important')
    }
    for (const e of document.querySelectorAll('[data-print="hide"], [data-quick-nav], [data-awaiting-start]')) e.style.setProperty('display', 'none', 'important')
  })
  await page.pdf({ path: out, format: 'A4', printBackground: true, scale: Math.round((A4_PX / WIDTH) * 1000) / 1000, margin: { top: '0', right: '0', bottom: '0', left: '0' } })
  console.log(`===PRINT_OK=== ${statSync(out).size} bytes · A4 · ${WIDTH} px wide`)
} catch (e) {
  fail(String(e?.message ?? e).split('\n')[0].slice(0, 200))
} finally {
  await browser.close().catch(() => {})
}
