// 1043: what an open page learns of its computer by itself (Roma 6792). A headless Chrome of ours, never the person's.   node logs/1043/page-sees.mjs
import { createRequire } from 'node:module'
const { chromium } = createRequire('/Users/romanbolshiyanov/web4-node-starter-kit/package.json')('playwright')
const b = await chromium.launch({ channel: 'chrome', headless: true })
const p = await b.newPage(); await p.goto('https://kub97.throughsongs.com/ru/chrome-page')
console.log(JSON.stringify(await p.evaluate(async () => {
  const gl = document.createElement('canvas').getContext('webgl'), x = gl?.getExtension('WEBGL_debug_renderer_info')
  return { high: await navigator.userAgentData?.getHighEntropyValues(['platformVersion', 'model', 'architecture', 'bitness']), gpu: x && gl.getParameter(x.UNMASKED_RENDERER_WEBGL),
    cores: navigator.hardwareConcurrency, memory: navigator.deviceMemory, screen: [screen.width, screen.height, devicePixelRatio], zone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    battery: await navigator.getBattery?.().then((v) => [v.charging, v.level, v.dischargingTime]).catch(() => null) }
}), null, 1)); await b.close()
