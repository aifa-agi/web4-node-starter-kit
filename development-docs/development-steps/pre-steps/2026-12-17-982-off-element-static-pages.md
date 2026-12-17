# 982 (pre-step) — a turned-off element on a server still shows its pages: plain static files from nginx

**His words (Telegram, 2026-12-17, verbatim):**

> 1977, 01:21: Расскажи, если элемент выключается у нас ведь есть такая возможность выключить элементы при обращении по его адресу что возвращается? 404? Или кэш версия страницы. Речь идёт о проекте на собственном сервере
> 1979, 01:24: Дело в том что на самом деле нам нужна процедура близкая к тому сценарию который нам возвращает Cloud Flyer. Это означает что если я создаю субдомен а потом его выключаю его главной странице должна возвращаться через nginx как простая статика. Что нужно сделать чтобы это заработало?

**Read today:** nginx turns 502/504 into 503 with the page «Сайт обновляется» (`lib/hosting/nginx.mjs`, `proxied`); seen live on cache.fractera.ai. `scripts/static-copy.mjs`
already collects the whole snapshot (pages of every language, `_next/static`, `public`, server-drawn pictures, redirects, an offline page) — the installer takes it from
the warm new build (`--port`, 576-1), a closed site gives none (488-1). It stops on a server: no Cloudflare key or no tunnel → no copy.

**Plan (NOT started, waits for his word):**
1. The collecting half of `static-copy.mjs` becomes one module with two outputs: Cloudflare (as now) and a folder on the server; written beside and swapped whole.
2. When: at every install or deploy (the warm build, also of an element that is off) and right before `power off`. Closed site — the folder is removed; a deleted element too.
3. nginx: the element first, always; silent (502/504) and GET/HEAD → the file of the snapshot with 200 (`/ru` → `ru.html`, `/` → its redirect); an RSC request → an empty 503;
   no file (sign-in, API, forms) → an honest page «Сайт временно выключен» (off) or today's «обновляется» (a core build), 503.
4. Rights: nginx reads the folder, an element's own user never writes it and no symlink is followed (skill `server-wall`).
5. Proof: tests of the generated file; on a server — a test subdomain on → off → the main page 200 from nginx, sign-in honest 503, on → fresh again; a closed site shows nothing.

**A gain for free:** during a core build the sites stay readable too. **Limits:** the snapshot is of the last deploy or the turning off; forms and sign-in do not work; needs
a core release and a server update; an element already off gets its snapshot at its next install or after one turning on.

## Done in code (805e8a969, his «Да» 01:26) and the case matrix before the build

| Cell | Proof |
|---|---|
| this computer | `data/pages` is never made (phase test); the Cloudflare dry run of kub97 is identical before and after |
| nginx: on → off → on, a core build, no copy, RSC, POST, a picture, a way out of the copy | 17/17 in a real nginx 1.24.0 (`NGINX_BIN`, 2026-12-17 01:46) |
| the wall: a planted link, the rights after `walls` | tests; **after the update:** nginx's worker really reads `data/pages` on the server |
| cuid, renamed, own domain | the folder is by id, the nginx row by host — one code path; **after the update:** one subdomain looked at |
| closed site, deleted element | tests; nothing of them stays |
| an element off before the update (cache on fractera.ai) | the installer warms it for its copy; **after the update:** cache.fractera.ai answers 200 instead of 503 |

After the update, on a test subdomain: on → `npm run power -- <id> off` (prints PAGES_OK) → the main page 200 with `x-fractera-copy: pages`, sign-in 503 «Сайт временно
выключен» → on → the living page.
