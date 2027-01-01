// 1043: which computer, chosen on the phone and confirmed on the computer itself (Roma 6785).   node logs/1043/which-still.mjs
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
  const k = document.createElement('div'); k.textContent = 'Управлять этим компьютером'
  k.style.cssText = 'margin:28px auto 0;background:#000;color:#fff;border-radius:14px;padding:16px 30px;font:600 20px -apple-system,system-ui;width:max-content'
  if (el) el.after(k); else document.body.append(k)
})
const house = (await l.screenshot()).toString('base64')
const pill = (t) => `<div class=p>${t}</div>`
const ph = (n, pills, card) => `<div><div class=n>${n}</div><div class=ph style="height:680px"><div class=top><div>☰ &nbsp; Браузер › <b>Подключение</b></div></div><div class=mid>${pills.map(pill).join('')}<div class=c>${card}</div></div><div class=ft><div>Ответьте кнопкой или напишите словами…</div></div></div></div>`
const sheets = {
  'which-1': [1262, ph('1. Телефон: выбор из подключённых', [], `<h3>На каком компьютере открыть окно?</h3><p class=s>Вижу ваши компьютеры с этой подпиской Claude: 2.</p><div class=sel><div>Выберите компьютер <span>▾</span></div><div class=on><span>Mac<br><small>на связи с 18:30</small></span>✓</div><div><span>Windows<br><small>на связи с 17:35</small></span></div></div><div class="b k f">Открыть на Mac</div>`)
    + `<div><div class=n>2. Компьютер: домик с кнопкой</div><div class=pc><div class=bar><span>🏠 Нажмите сюда</span></div><img src="data:image/png;base64,${house}"></div></div>`],
  'which-2': [1256, ph('3. Телефон, пока ждёт кнопку', ['Вы выбрали: Mac'], `<h3>Окно открыто на Mac</h3><p>Нажмите там под домиком «Управлять этим компьютером».</p><p class=s>Дальше пойду сам, здесь нажимать не нужно.</p><div class="b f">Не вижу домик</div>`)
    + ph('4. «Не вижу домик»', ['Вы выбрали: Mac', 'Вы выбрали: Не вижу домик'], `<h3>Попробуем другой компьютер</h3><p class=s>На Mac домика вы не увидели.</p><div class=sel><div>Выберите компьютер <span>▾</span></div><div class=on><span>Windows<br><small>на связи с 17:35</small></span>✓</div><div><span>Mac<br><small>здесь уже открывал</small></span></div></div><div class="b k f">Открыть на Windows</div><div class=b>Моего компьютера нет в списке</div>`)
    + ph('5. После кнопки на компьютере', ['Вы выбрали: Windows'], `<div class=ok style="margin:0 0 10px"><i></i>Вы подтвердили на компьютере</div><h3>Управляю браузером на Windows</h3><p>Запомнил его. В следующий раз открою там же.</p><div class="b k f">Показать, как это работает</div><div class=b>Выбрать другой компьютер</div>`)],
}
for (const [n, [w, h]] of Object.entries(sheets)) {
  const p = await b.newPage({ viewport: { width: w, height: 780 }, deviceScaleFactor: 1.5 })
  await p.setContent(`<style>${css}body{width:${w}px}</style>${h}`); await p.screenshot({ path: `${R}/logs/1043/${n}.png`, fullPage: true })
}
await b.close()
