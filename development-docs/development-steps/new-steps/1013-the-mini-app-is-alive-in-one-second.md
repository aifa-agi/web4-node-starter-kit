# Step 1013 — The Mini App is alive in one second

Roma, 25 Dec 2026, Telegram 4630, 4631, 4633: «чтобы не было такого что … наш Telegram мини приложение стало открываться целый час … рисую сразу на уровне
маршрута какой-нибудь Loader или скелетрон ещё лучше»; «однажды нам придётся пройти по нему по всем его разделам чтобы оптимизироваться»; «Да сделай
пожалуйста это, оптимизации загрузки уже приобретает критическая необходимость». Told him the finding and the four points — 4635.

## Measured before (kub97, `/ru/tg`, cold, 9 Mbit/s · 80 ms · processor ×4; `logs/1013/open.mjs`, `home.mjs`)
| what | now |
|---|---|
| server | 11–89 ms; its doors 15–140 ms |
| first paint | 0.78 s |
| the first question for data | 1.67 s — after all 25 scripts, 452 KB |
| last skeleton gone | 1.85–2.8 s |
| jumps (CLS) | 0.35 on the home, 0.29 on Projects (over 0.25 is poor) |
| the same door `tg/api/agent` | asked 3 times |
| pages loaded ahead nobody opened | 19 of 25 requests |
| `/ru/design/site` | 754 KB of scripts: the shell kit is loaded there too |

## Substeps (template, worktree `custom-993-10-11`, a branch `w-1013` from `w-1011-337`)
- **1013-1 (core, DONE 8c4ba93d3):** the Cloudflare copy keeps `/_next/static/*` for a year; −0.1 s at a repeated opening. NOT published: auto mode refused `static-copy.mjs kub97` (a live address); it goes with the next deploy of «Рома 2» he starts himself. Then look: `cache-control … immutable` on `https://kub97…/_next/static/…`.
- **1013-2** the data of a screen is asked together with the first frame (an inline start in the branch's page, one promise by address, the client takes it), one answer of `api/agent` for all who need it.
- **1013-3** a link of the Mini App loads its page at the touch, never at the sight.
- **1013-4** `loading.tsx` in `tg/`, `design/`, `prototypes/` in the shape of the screen; the late groups of the home keep their place: CLS under 0.05.
- **1013-5** the design studio does not load the shell kit (its rule of an address, `components/shell-kit/mini-app.mjs`).
- **1013-6** a guard of weight: a budget by branch, counted from the build's own manifest; a build over it stops and names the file. Negative: one heavy import refuses.
- **1013-7** measured after on the bench, then on the live element; his press for the release.

**Accept:** `/ru/tg` alive by about 1 s in the same measurement, CLS < 0.05, `api/agent` once, no page ahead of a touch, Projects the same.
