# 995 — The Mini App loads only what the open screen needs (Roma 3467)

**Ordered:** Roma, 2026-12-21 20:01, Telegram 3467 (verbatim): «Я ещё обратил внимание что теперь наш Telegram мини приложение
открывается все дольше и дольше с каждым циклом с этим можно что-то сделать? Может быть он будет иметь какое-то ленивую загрузку?» —
answered 3468 «Можно, и ты угадал лекарство» with the numbers; his list 3528 «…После этого закроем те проблемы которые пришли выше»; his
night order 3571 «продолжай все задачи которые мы определили в списке … заведомо даю тебе разрешение на все необходимые сборки».
Checked steps 990–994: no link (994 is the mail fallback) — a step of its own. It rides the template's next release (his press).

**Measured 2026-12-22 04:55, kub97 live, a cold open at 390 px (`logs/995-lazy/measure.mjs`, `before-kub97.txt`):** `/ru/tg`,
`/ru/tg/projects` and a matter's chat — the SAME 25 scripts, 873 KB over the loopback wire, on every screen:
- `shell-kit.ca8289dc83.js` **342 KB, served with no compression** (`app/shell-kit/[file]/route.ts`, a route handler; immutable cache) —
  the site's header and footer, rendered by the root layout `app/[lang]/layout.tsx` on every page, and HIDDEN in the Mini App
  (`data-tg-app`, styles/globals.css). The phone downloads and parses it for nothing.
- the Next chunks (155 · 91 · 71 · 37 KB …): `tg/_widgets/index.tsx` imports every screen statically (Projects with the matter chat,
  Build, Geo, Keys, GitHub, Deploy, Domain, Cron, Bots, Apps, Home, Settings, Start, Today) — one route `[...slug]` holds them all, so
  every screen's client code is in the page's entry (21 Dec: one chunk of 297 KB raw held all of them).

## Substeps

| # | What (one vertical result) | Where | Proof (two planes, named before the code) |
|---|---|---|---|
| 1 | The shell kit's script is not loaded on a Mini App address: the footer's `<script src>` becomes a two-line loader that skips `/<lang>/tg…` | template `components/shell-kit/core-shell-parts.tsx` | a test of the address rule (tg and its children skip; `/ru`, `/ru/blog`, `/ru/tgx` load — NEGATIVE); live: kub97 `/ru/tg` without `shell-kit.*.js`, the public `/ru` still with it and its header working (eyes) |
| 2 | Each screen's client code is fetched only when that screen opens: the widgets of `tg/_widgets/index.tsx` and the heavy screens of the catalogue (the matter's file screen) through `next/dynamic` | template `tg/_widgets/index.tsx`, `widget-dynamic-tg-projects/screens.tsx` | the build's client manifests: the `tg/[...slug]` page's entry JS before → after (two builds of the same branch); live: `/ru/tg` scripts and KB before → after on kub97, a matter's chat still draws (eyes 390 px), NEGATIVE: a screen never opened sends no chunk of its own |

## Done on the template branch w-993-13, commit 5d4b2e4 (22 Dec 04:30) — waits the release and kub97 for its live plane

- **✗ The plan's first way failed, measured:** `next/dynamic` of the widgets in the SERVER file `tg/_widgets/index.tsx` (and of
  TgFile/TgArtifact in screens.tsx) split nothing — the entry stayed 20 scripts, 1442 KB raw, 425 KB gzip (`logs/995-lazy/entry-after.txt`):
  Turbopack puts every client module the route's server graph reaches into the entry. Reverted.
- **What works:** a `lazy.client.tsx` per widget (`"use client"` + `dynamic(() => import("./x.client"))`) — the matter and the artifact:
  1442 → 1170 KB raw, 425 → 343 KB gzip; plus Geo, keys, GitHub, deploy, domain: → **1154 KB raw, 337 KB gzip** (`entry-before.txt`,
  `entry-after2.txt`, `entry-after3.txt`; `logs/995-lazy/entry.mjs` reads the build's client reference manifests). The build itself ran
  TypeScript (30.7 s) green.
- **Running the new build** (`next start` on 31995, stopped after): `/ru/tg` 22 scripts · 444 KB cold; `/ru/tg/geo` 23 — the one extra
  is Geo's own chunk (the negative: the home never fetches it); Geo drew and came alive (its tabs, «Геопозиция недоступна»), no console
  error (`after-geo.png`). That server had no node key, so it drew NO shell kit at all — 995-1's effect is proven only live.
- 995-1: `components/shell-kit/mini-app.mjs` + its test (3/3, in the prebuild). The worktree now holds a real node_modules (an APFS clone;
  Turbopack refuses a link out of the root) and the test's ignored `data/app.db`, `data/cron.json` — `worktree remove` may need `--force`.

**Not in it:** compressing the shell kit's door (Cloudflare compresses on the way to the phone; the loopback number overstates the
wire, not the parse); the core's own Pult Mini App; a service worker.
**Known limits:** `next/dynamic` of a server component code-splits only its client children (Next docs, «Lazy Loading»); the virtual
screens' titles stay synchronous (`VIRTUAL` returns `{ title, draw }`) — only the draws' heavy client parts go lazy.
**Tasks this needs:** none of interface — no new part; `parts_find` not needed (no interface file is born).
