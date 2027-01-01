// 1043: which computer, chosen on the phone and confirmed on the computer itself (Roma 6785, 6790: with its own name).   node logs/1043/names-still.mjs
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
  k.innerHTML = '<div style="margin-bottom:8px">Как назвать этот компьютер?</div><div style="background:#fff;border:1.5px solid #007aff;border-radius:12px;padding:14px 16px;font-size:19px">Рабочий ноутбук</div><div style="margin-top:8px;color:#55555a;font-size:15px">Windows 11, экран 1920 × 1080</div><div style="margin-top:18px;background:#000;color:#fff;border-radius:14px;padding:16px;font-weight:600;font-size:19px;text-align:center">Управлять этим компьютером</div>'
  if (el) el.after(k); else document.body.append(k)
})
const house = (await l.screenshot()).toString('base64')
const pill = (t) => `<div class=p>${t}</div>`
const ph = (n, pills, card) => `<div><div class=n>${n}</div><div class=ph style="height:680px"><div class=top><div>☰ &nbsp; Браузер › <b>Подключение</b></div></div><div class=mid>${pills.map(pill).join('')}<div class=c>${card}</div></div><div class=ft><div>Ответьте кнопкой или напишите словами…</div></div></div></div>`
const sheets = {
  'names-1': [1262, ph('1. Первый раз: имён ещё нет', [], `<h3>Вижу 3 ваших компьютера</h3><p>Имён у них пока нет. Открою домик на каждом по очереди, а вы нажмёте кнопку на том, за которым сидите.</p><p class=s>Около 20 секунд на каждый.</p><div class="b k f">Открыть на всех</div><div class=b>Выбрать один из списка</div>`)
    + `<div><div class=n>2. Компьютер: имя и кнопка</div><div class=pc><div class=bar><span>🏠 Нажмите сюда</span></div><img src="data:image/png;base64,${house}"></div></div>`],
  'names-2': [844, ph('3. Дальше список с вашими именами', [], `<h3>На каком компьютере открыть окно?</h3><div class=sel><div>Выберите компьютер <span>▾</span></div><div class=on><span>Рабочий ноутбук<br><small>Windows 11 · работали сегодня в 18:30</small></span>✓</div><div><span>Домашний<br><small>Windows 10 · работали вчера</small></span></div><div><span>Без имени<br><small>Mac · подключён сегодня в 15:02</small></span></div></div><div class="b k f">Открыть: Рабочий ноутбук</div>`)
    + ph('4. «Не вижу домик»', ['Вы выбрали: Рабочий ноутбук', 'Вы выбрали: Не вижу домик'], `<h3>Попробуем другой компьютер</h3><div class=sel><div>Выберите компьютер <span>▾</span></div><div class=on><span>Домашний<br><small>Windows 10 · работали вчера</small></span>✓</div><div><span>Без имени<br><small>Mac · подключён сегодня в 15:02</small></span></div></div><div class="b k f">Открыть: Домашний</div><div class=b>Открыть на всех</div>`)],
}
for (const [n, [w, h]] of Object.entries(sheets)) {
  const p = await b.newPage({ viewport: { width: w, height: 780 }, deviceScaleFactor: 1.5 })
  await p.setContent(`<style>${css}body{width:${w}px}</style>${h}`); await p.screenshot({ path: `${R}/logs/1043/${n}.png`, fullPage: true })
}
await b.close()
