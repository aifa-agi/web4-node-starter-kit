// 1043: which computer, chosen on the phone and confirmed on the computer itself (Roma 6785, 6805: three rows and the edge of the fourth).   node logs/1043/scroll-still.mjs
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
const R = '/Users/romanbolshiyanov/web4-node-starter-kit'
const { chromium } = createRequire(`${R}/package.json`)('playwright')
const src = readFileSync(`${R}/logs/1043/steps-still.mjs`, 'utf8')
const css = src.match(/const css = `([\s\S]*?)`/)[1] + `.sel{border:1.5px solid #007aff;border-radius:13px;margin-top:14px;overflow:hidden;font-size:16px}.sel div{padding:12px 14px;display:flex;justify-content:space-between;align-items:center;border-top:1px solid #e2e2e6}.sel div:first-child{border-top:0;font-weight:600}.sel .on{background:#eaf3ff}.sel small{color:#55555a;font-size:13px}.pc{width:800px;border:1px solid #c5c9cf;border-radius:14px;overflow:hidden}.pc img{width:100%;display:block}.bar{background:#d5e3dc;padding:9px 12px 0;display:flex;gap:8px}.bar span{background:#fff;border-radius:9px 9px 0 0;padding:8px 16px;font-size:14px}`
const b = await chromium.launch({ channel: 'chrome', headless: true })
const l = await b.newPage({ viewport: { width: 1000, height: 640 }, deviceScaleFactor: 1.5 })
await l.goto('https://kub97.throughsongs.com/ru/chrome-page', { waitUntil: 'networkidle' })
await l.screenshot({ path: `${R}/logs/1043/live-house.png` })
console.log(await l.title(), '|', (await l.innerText('body')).slice(0, 300))
await l.evaluate(() => {
  const el = [...document.querySelectorAll('h1,h2,p,span,div')].filter((e) => !e.children.length && /ваш компьютер/i.test(e.textContent)).pop()
  const k = document.createElement('div'); k.style.cssText = 'margin:22px auto 0;width:430px;font:400 17px -apple-system,system-ui;color:#000;text-align:left'
  k.innerHTML = '<div style="color:#55555a;font-size:18px;text-align:center;line-height:1.5">Windows 11<br>16 ГБ · экран 1920 × 1080 · Intel Iris Xe</div><div style="margin-top:20px;background:#000;color:#fff;border-radius:14px;padding:16px;font-weight:600;font-size:19px;text-align:center">Управлять этим компьютером</div>'
  if (el) el.after(k); else document.body.append(k)
})
const house = (await l.screenshot()).toString('base64')
const pill = (t) => `<div class=p>${t}</div>`
const ph = (n, pills, card) => `<div><div class=n>${n}</div><div class=ph style="height:680px"><div class=top><div>☰ &nbsp; Браузер › <b>Подключение</b></div></div><div class=mid>${pills.map(pill).join('')}<div class=c>${card}</div></div><div class=ft><div>Ответьте кнопкой или напишите словами…</div></div></div></div>`
const W1 = 'Windows 11<br><small>16 ГБ · экран 1920 × 1080 · Intel Iris Xe</small>', W2 = 'Windows 11<br><small>8 ГБ · экран 1366 × 768 · Intel UHD 620</small>', M = 'macOS 12.7<br><small>16 ГБ · экран 2880 × 1800 · Intel HD 530</small>'
const sel = (on, ...r) => `<div class=sel><div>Выберите компьютер <span>▾</span></div><div class=on><span>${on}</span>✓</div>${r.map((x) => `<div><span>${x}</span></div>`).join('')}</div>`
const W4 = 'Windows 10<br><small>32 ГБ · экран 2560 × 1440 · GeForce RTX 3060</small>'
const list = (shift) => `<div class=sel><div>Выберите компьютер <span>▾</span></div><div style="display:block;padding:0;height:216px;overflow:hidden;position:relative"><div style="display:block;padding:0;border:0;font-weight:400;margin-top:${shift}px">${[W1, W2, M, W4, W2.replace('8 ГБ', '4 ГБ')].map((x, i) => `<div style="font-weight:400;height:65px;border-top:${i ? '1px solid #e2e2e6' : 0}" class="${i ? '' : 'on'}"><span>${x}</span>${i ? '' : '✓'}</div>`).join('')}</div><i style="position:absolute;right:4px;top:${shift ? 88 : 6}px;width:4px;height:120px;border-radius:4px;background:#a5a5aa"></i></div></div>`
const sheets = {
  'signs-3': [844, ph('Пять компьютеров: видно три и край четвёртого', [], `<h3>На каком компьютере открыть окно?</h3>${list(0)}<div class="b k f">Открыть на выбранном</div>`)
    + ph('Пролистали вниз', [], `<h3>На каком компьютере открыть окно?</h3>${list(-109)}<div class="b k f">Открыть на выбранном</div>`)],
}
for (const [n, [w, h]] of Object.entries(sheets)) {
  const p = await b.newPage({ viewport: { width: w, height: 780 }, deviceScaleFactor: 1.5 })
  await p.setContent(`<style>${css}body{width:${w}px}</style>${h}`); await p.screenshot({ path: `${R}/logs/1043/${n}.png`, fullPage: true })
}
await b.close()
