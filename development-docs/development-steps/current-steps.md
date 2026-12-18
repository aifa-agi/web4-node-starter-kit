# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session (2026-12-18 15:45 UTC: the landing LIVE round after round; Geochron works Round 6 + G; Round 7 approved and specced; Round 8 «Откуда берутся артефакты» — MY MOCK FRAMES NEXT (his 2595 waits); 987-0 «Сегодня» — card 89d154e8 waits his press; the CONFIG indicator — his 2nd ask, mine to switch)

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma, the owner). MAXIMUM thinking. Voice typos: «Морея» = Marey, «уинкенса» = Wickens, «геохром» = Геохрон, «кран» = экран, «свадьбы» = свайпа, «Dab» = Дела. **THE LAW OF THIS TALK (2255):** in a design talk I start nothing unless his words name the act; a numbered say-back, then his «Да». **🔴 After every reset (his 2375):** re-read Claire first — `data/services/s1f03/reports/claire-report-ru.md`, `claire-friday-ru.md`, `claire-mrt-ru.md`, `claire-routes.json`, the 25 events in `data/main-agent/proactivity-brief/mock/engine.mjs`, `phone-scenes-ru.md`.

**WHO IS WHO (his 2426/2432/2510):** «Геохрон» = element **s1f03** (native, port 24698, https://s1f03.throughsongs.com; HE leads it, «Turned on by you: no» — never close). Branch `publish` — push ONLY after he looked. «Рома 2» / Личный Штаб = **kub97**, repo Fractera/fractera-projects (its 983 builder auto-pushes after a merge). Copy of fractera-projects @ e108a75: `data/main-agent/proactivity-brief/fractera-projects-at-e108a75.bundle` (clone into the scratchpad to read the «Two apps» phone, callout, routing scene).

**THE LANDING — LIVE https://s1f03.throughsongs.com/ru.** I deploy ONLY while Geochron stands (a deploy builds its folder as is): `curl -s -X POST http://localhost:24680/api/node/deploy -H 'Content-Type: application/json' -d '{"ids":["s1f03"]}'`, wait `logs/deploy-state.json` running:false. Live: `27b6513` (D 📍, title, blur, →) 14:01; `667d3b7` (Round 4 + A, screen three) 14:35. Checks: `mock/live-check5.mjs` (title, pin, →, held-back blur; its start clock must read 06:20 after G), `live-check6.mjs`, `live-check6b.mjs` (the board in view). A guest's 401 `/api/me` is the template's — BACKLOG.

**GEOCHRON NOW:** G `4fa704d` (scale 06:00–23:00, start clock 06:20) committed, NOT live — he asked twice (2553, 2568); I promised: deploy + a shot of the new screen two right at its report. 16:02 it hit the 5-hour limit mid-way; Roma switched the subscription (16:21). Its report 16:22: G `4fa704d` + Round 6 `d12d8ea` (102 PASS / 0 FAIL at 390×844, 430×932, 375×667; the breakpoint 1280, not 1024 — else the rejected stack stayed between 1024 and 1279). DEPLOYED 16:27 (185 s, builtAt 16:26:20); `mock/live-check7.mjs` (shots `logs/eyes/987-r6-*.png`: start clock 06:20 at both widths, scale from 06:00, the tuner, the slides, no console errors, no overflow) → sent to him 16:31. 16:32 supervise main --max 2 + task H, I, J, K → its report 16:48: `8e14645` (134 PASS; below 1100 px screen three's remote stands under its intro) → DEPLOYED 16:50 (90 s) → `mock/live-check8.mjs` shots `logs/eyes/987-hijk-*.png` (interlude gone, two pauses, icon tabs, the avatar line) → sent 16:53. 16:52 task Round 7 + the 390 address cut («Highb… Highbury New Park») → its report = cycle 2 of 2. His 3 phone photos 16:50 + his 2633 (16:54) «этот экран это просто жуткий кошмар» — three defects of the MOBILE screen two, my say-back 2635 (waits his «да» → SPEC «L», queued right after Round 7): (1) the box exactly 80% of the screen height WITH the buttons, never shrinking or stretching; inside fixed proportions, no «fill the rest» (measured: box = 80svh + 48 px; the map, the empty 09:30 slide and the phone fit the leftover space); (2) the buttons sticky at the screen bottom with a small gap, float up when the section enters, stick to the box's bottom and leave with it (measured: position static); (3) the phone = the desktop phone scaled whole (his 10:12 photo: the artifact sheet ~20 chars a line vs ~40 on desktop, fonts huge, spacing gone). Measures: `mock/live-check9.mjs`, `logs/987-l-live-check9.log`. His 2636 (17:03) «Ещё … убирай иллюстрацию из секции герой … только на Desktop» = point 4. SPEC «L» WRITTEN (end of SPEC.md, 4 points + proofs). The task for L is HELD until Round 7 is deployed (a queued task would be pasted the moment Round 7 ends and its edits would ride my deploy).
**His 2638 (17:04):** «я наверное согласен пусть делает … также пусть добавляет твой новый … экран и с помощью навыка humanaize перепишет все тексты заголовков и под заголовков … называют себя вторым экраном несут … техническую чушь» → SPEC «M» (humanize every kicker/H/sub/intro/caption, a «was → now» table) and SPEC «Round 8» (the artifacts section, real artifact blocks for the colours, the Wednesday filler fixed: James in Edinburgh, not volleyball) WRITTEN at the end of SPEC.md. **His 2639 (17:05): «Следующем ответе жду от тебя опубликованные полностью готовую версию вместе с исправлениями» — NO messages to him until all is live.** The run: Round 7 (its full test since 17:05) → deploy + check → task «L + M» → deploy + check → task «Round 8» → deploy + check → ONE message: links, shots of each, the film of the artifacts section. Supervision main --max 4 (1 used). **Round 7 `95fcedd` (146 PASS; one column below 1088 px; the dots +14 px) DEPLOYED 17:16** — live shots `logs/eyes/987-r7-{1440,390}.png` (`mock/live-check10.mjs "<words>" <name> [ms]`), no console errors; at 390 the phone screens looked soft (the blur placeholder still on? re-shoot with a longer wait before the final message). 17:17 supervise --max 6 + task «L + M» (the table → `geochron-landing/m-texts.md`); next Round 8. **L `f64b2eb` committed 17:46** (28 chars/line, 12.5 px on both phones; the day map with her pin), then the element ran `npm run pass -- texts` at 17:47 → its session CLOSED and the texts pass NEVER STARTED (`npm run where`: ✂️ closed mid-turn) — 30 min idle, unseen by me (DEFECT of the pass switch → BACKLOG; my lesson: after an element says it switches its pass, `npm run where` within 3 min). Roma 18:17 «Все еще не готово?» — told him the truth. 18:18 deploy L; then `npm run task -- s1f03 "Build process, texts: …M…"` by hand. **L LIVE 18:19** — the framed box is `gt001` (day-tuner box) = exactly 80 % (675/844, 531/664; `gx015` around it adds 48 px of padding — measure gt001, not gx015); the buttons row sticky (26 px above the bottom); the phone scaled whole. Defect seen: on the phone slide the glass's top-left corner is square over the bezel (`logs/eyes/987-l-390x844-1012-phone.png`) → rides the Round 8 task. **M `5d79acb` (texts pass, table `geochron-landing/m-texts.md`: screen two «Четверг Клэр час за часом», no repeats) LIVE ~18:45.** Roma 18:40 «Я проверил все хорошо», 18:43 «Стой не хорошо вообще» + «Нет секции про то как создаются артифакты» (= Round 8 not yet built; told him ~1 h). **Round 8 task 18:50 → its main pass took it (18:50–18:51 lines).** Next: its report → deploy → shots 1440/390 (`live-check10.mjs "Откуда берутся"`) → ONE final message with everything; then `npm run close -- s1f03`? NO — «Turned on by you: no» for its main session; and supervise off. Its report wakes me (supervision-done) → deploy → live-check5 + shots of screen two (1440 + 390) → to him → THEN ONE message «продолжение» with SPEC «H» (screen three's kicker → screen two's line with Claire's avatar instead of 🕘), «I» (delete the interlude «Мы стремимся…»), «J» (screen three's round pause right of its remote, 2570), «K» (screen two: the pause right of its remote; tabs Описание/Карта → icons, 2576), «Round 7» (the section with the REAL phones; approved 2578 «восхитительно»; reference `section3.ru.html` + `section3-film.mp4` in its SPEC folder), later «Round 8».

**ROUND 8 «Откуда берутся артефакты» (his 2585 verbatim in the diary; my say-back 2586; his 2595 «Жду скриншоты которые пойдут в основу создания анимации … ты можешь сделать это сейчас сам пока элемент занят» = GO, three parts; I promised frames in 2596):** a new screen between screen two («План») and screen three («Дела»). The plot of projects.fractera.ai screen 3 = the core tool `_tools/phone-film` FilmRouting (`client/routing.client.tsx` + `routing-draw.ts`, scenario `scenarios/fractera-routing/routing.json`: one message, a marker colours its parts, a card per matter falls like a deck, flies up, shows what became of it) — with BIG PHONES instead of cards. Claire, Wednesday, types in the main chat «Кстати, завтра зайти к директору, на встрече с девочками вернуть форму для выпечки и найти Лео свитер с оленем» → 3 coloured parts → 3 matters: «Турнир Авы» (Семья › Кружки; Thu 08:00 «Подпись у директора»), «Тайный Санта» (Для себя › Подруги; 08:15), «День свитеров» (Семья › Школа; 06:50). Per matter a big phone: its part appears in its chat → the AI works (a visible model step) → the short block grows into a supplemented one → the Artifact slides up from below and scrolls, sections get added in several places (skeleton lines: grey = old text, the matter's colour = added) → the artifact slides back → the phone shrinks and goes back under the main phone; then the next. Text (humanizer, compact): title «Откуда берутся артефакты для каждого события?»; «Вы просто пишете в чат. ИИ разбирает сообщение на части, понимает, к какому проекту, делу и событию относится каждая, дополняет её и кладёт в чат этого дела. Тут же пересобирается артефакт события, поэтому он всегда свежий.» + the Claire example. **MOCK MADE 16:30:** `data/services/s1f03/geochron-landing/artifacts.ru.html` (one clock `draw(t)`, `seek(s)`; section3's real phones; the main chat after m2/phone-0855.png, the matter chat after `logs/968-b4-live/live-matter-top.png`, the artifact sheet after `mine/r3-1440-1350-sheet-map.png`; skeleton grey = was, the matter's colour = added; data from `scenes.ru.json` of s1f03), stills `art/art-1440-01…09.png`, film `artifacts-film.mp4` (script `mock/film-artifacts.mjs`). Sent to him → on his «да» SPEC «Round 8» (+ its 390 version).

**STEP 987-0 «Сегодня» in the Mini App (his 2580; the welcome text 2589):** workshop custom `dbd6d04` (glossary quotes), `25a26c4` (tiles + drawer group + soon screens), `228d1e6` («Как начать»: free talk, KEY `tg-intro-read-2`); prebuild RC=0 15:39; the release re-runs every guard. CARD 89d154e8 «Выполнить» → `logs/987-0-release-custom.sh` (v0.3.311 with his gh key → pin → push workbench). He hesitated (2593 «не время уходить на сборку»); I explained (2594): no build, nothing stops; it waits his press. After RUN_DONE (`logs/run-89d154e8.log`): `npm run template -- offer custom kub97 --dry` → without --dry → its report → `npm run template -- taken custom kub97 v0.3.311` → deploy kub97 → eyes its /tg at 390 → shot to him. Rides: 9336c67, c41e1b1, b3cff45, a987890 (C6).

**THE CONFIG INDICATOR — DONE 15:45 (his 15:37 «по умолчанию был выключен в проекте всегда … переключи»):** `curl -X PATCH localhost:24685/api/settings/platform {"viewportBadge":false}` (the owner at the machine = architect; every subscriber signalled); s1f03 /ru at 390 shows no badge (eyes 15:46, the first look served the stale copy once); card f31e16bb closed. Defaults false: core `99d0b4811` (rides the next core build), custom `364dfc5` (rides v0.3.311 — prebuild RC=0 16:05, its release message names it), native `c5c7c42` + config `ceb4ca8` (their next releases; whole prebuild before the push). The core door `/api/node/element-settings` cannot reach CONFIG's own switches (`template-older`) — CONFIG's own door is `/api/settings/platform`.

**CARDS:** 89d154e8 (release) · f31e16bb (mine to close). E (the reading pause) dropped 15:36 — ask it in chat when screen two comes back.

**STEP 986 (core part, plan `new-steps/986/986-main.md`):** C1 ✅ C4 ✅ C5 ✅ C7 ✅ (`1bd00503a` CLAUDE.md §3 Geochron, sealed; skill `geochron`; GLOSSARY) · C6 ✅ written (`172d5f333`, workshop custom `a987890`, ahead 4 — rides in the next custom release) · **C3 PREPARED, UNCOMMITTED on purpose:** `app/[lang]/(architectLayer)/architect/geochron/` (section), `components/workspace/menu-icons.tsx` (+Route), `components/services/service-port.i18n.ts` (+geochron) — needs Geochron's TAG. THE FINAL RUN after G8 (his look → push publish → tag): his run card (TEMPLATE_GITHUB_TOKEN) → custom release v0.3.311 → pin → registry `geochron` (kind core, required, provides geochron, port 24699, the tag) → `services:install -- --only geochron` → `agent-kit:add -- geochron` → core prebuild → commit → ASK «Ухожу на сборку» → serve:rebuild → proofs → retire s1f03 by his window (`--check delete:s1f03`, after its study/ moved). Lessons for 983/templates: the builder auto-pushed foreign work to a product repo; a revert of page data in a custom element takes the page down without a deploy; no guard catches a raw next/image of a local picture without the template's StaticImage.

**983 (paused while 985 runs), the builder beside the chat.** The plan `new-steps/983/` (983-main + 983-1…9), the talk `pre-steps/2026-12-17-983-parallel-matters-and-a-builder.md`. His shape (§1 of 983-main) is unchanged.
- **Committed:** 983-1 `c52c8821e` · 983-2/3 `f478cc756` · 983-4 `64ae585da`, `ce120240a`, `09277eda6`, `7289fb737` · **983-4…8 `0952851c8`** (the core's prebuild RC=0) · the workshop `cba389c` (983-5), **`bcea6fc`** (983-7/8: the card,
  the snippet's word and warm colours, `told`, the copy's eyes; its whole prebuild RC=0). Nothing pushed: main moves only with a release (memory origin-is-fork-not-fractera); the workshop pushes with the release.
  **`86499673f` (10:27, after the reset):** `ELEMENT_COPY` in the preview · **the Pult's plate** (his 2025, rides in THIS build — one build, not two): `claude-state.cjs` notes the account's hash, a line naming another account ends the state; test 11/11, the old module red on it ·
  `build-words.cjs` `"block"` — ✗ prebuild 10 RC=1: the words guard reads only TRACKED files, so `0952851c8`'s RC=0 never saw it; prebuild 11 RC=0. The matrix is in 983-9 §1. Workshop `590367a` (the tree snapshot's base, found by the dry release).
  **The run of his ONE press:** `logs/983-release-template-and-core-build.sh` (pattern 945): custom v0.3.307 with his gh key → pin → push workbench → the core build detached. Dry release → `logs/983/template-dry-307b.log`.
- **In code since 09:24** (core): `claude-folder.cjs` (ONE rule of Claude Code's conversation folder — measured: every sign but a Latin letter or a digit → «-», past 200 cut + a hash; it had `[:\\/]` in 7 places) · `matter-run.cjs`:
  remembered from the first word, a wrong guess settled once by the program's own refusal, `endStale` (a core killed -9 leaves its run's claude alive), `hear`/`unheard` (983-6), `onStart` (983-8), the build's port in its status ·
  `builder-act.mjs` `agentLike` (macOS names the native claude «2.1.351»), `take` sweeps first · `build-words.cjs` (983-6 hooks, relay name `build-words`) · `builder.cjs` `tell` (983-8: the element's own `builder -- told`) ·
  the boundary hook's builder rule (42 samples, the old hook 6 red) · `matter.md` §5, `builder.md` §6 · the eyes door `copy: true` → the build's port · kits ×13 · tests: build-lane 23, copy 15, merge 14, matter-run 17.
  (workshop): `builder.mjs` `told`, `projects -- build-told`, the card I/O in `projects.mjs` (the order sends it, `step` edits it, `reply --shot|--failed` ends it, `cover` keeps it a build card), `build-card.mjs` + test,
  `lib/chat/store.mjs` `markCardBuild`, `eyes.mjs` in the copy, the snippet's `label` + `BUILD_COLORS`, `modes/build.md` «The builder», `pass.mjs` → the builder.
- **The bench — 983-4 proof 2, GREEN:** `node logs/983/bench-lanes.mjs <fresh scratch dir> [1|2]` → `logs/983/bench-lanes.result`: the copy 23 s · the first check red by `next build` (a type error), main untouched · fixed, merged 143 s ·
  the copy's page 200 · leftovers swept · the chat median 110 ms (110 asks), a matter median 814 ms (28 runs), all ok · three claudes at once · the core killed -9 mid-build → at most ONE claude after its return, resumed, told of the cut.
  ✗ its stand-in chat looped 2700 times on «is the last message a tool result» — count the asks. The mock: `node logs/983/card-mock.mjs [url] [--kinds]`.
- **NEXT ACTION:**
  1. DONE 10:36: his press ran card 0d057ec8 (`logs/run-0d057ec8.log` RC=0): custom v0.3.307 on GitHub, pinned `620653360`, workbench = HEAD, the core built (builtAt 10:34, commit 620653360). `offer custom kub97` sent 10:38 — its report wakes me.
  2. kub97 took v0.3.307 (`c39a303`, prebuild RC=0, no conflicts), taken `bd65d6321`, pushed workbench; deployed 10:42 (builtAt 10:40:59, eyes 200, no console errors; its 16 Dec landing rode along). Card 01bb55f7 invites him to the scene of §5
     (he writes @roma_2_840a_bot a small build); his press wakes me → watch `npm run state -- kub97`, `ps` for three claude, the card's two messages; the law's sentence of 983-5 — its own card after the scene; then 1.3.44, the server, the summaries.
- **Traps found:** the template's `eyes`, `rea`, `study`, `ledger` count folders up to the node — `eyes` is fixed for the copy, the others are not used by the builder · an element's PREVIEW server starts a second clock today (one line:
  `ELEMENT_COPY: '1'` in `previewEnv` of `scripts/element-preview.mjs`) · a guard reads words: «block» in a test, git verbs in a list (`check-git-identity.mjs` EXEMPT names the boundary hook) · `agent-kit:update` takes one group a time.

**The Pult bug (his 2025) — FIXED in code `86499673f`, built 10:34 on 17 Dec:** a limit noted on the OLD account held the red plate over the NEW one; the record now keeps the account's hash and a line naming another account ends it. Live proof still owed: a record with another account's hash → the Pult door reads ok.

**1.3.44 — HELD by his word** (1993, 02:10: «Обновление 1.3.44 выпустим чуть позже»). What made it unsafe (F1: on a server a matter's run stopped the chat) is fixed in code since `c52c8821e` — in no build and no release yet. If he says
«выпускай»: the release must hold that commit (after a core build here with his yes). Ready: `RELEASE.json`, `logs/982-release-1344.sh` (`--check` was green on 5da19c93; its version checks and notes must follow the new commits). I had told him
«чат и дело уже идут одновременно» — true on this computer only; corrected in 2010. Before a server press — the walled-bot gate (memory). After the release — tell tinhp «update now» (its 9 matters wait).

**982 — in code and proven here, waits for the release and a server:** a turned-off element shows its pages from nginx (805e8a969; 17/17 in a real nginx); the case matrix and the server's checks — `pre-steps/2026-12-17-982-off-element-static-pages.md`.
The elements' return after a core build — fixed (afe0dbd25). The folder that grew during that build lies beside the core: `../web4-node-starter-kit-WEB4-ITEMS-made-during-build-1797472748685` (not opened; delete only on his word).

**«Рома 2» (kub97) STAYS for now** (1997: «Удали немножко позже пока давай обсудим возможно нам ещё придётся сделать некоторые разработку здесь») — it is 983's bench. Deletion (1991) only on his new word, by his window `--check delete:kub97`; then memory
`personal-hq-is-roma-2`. Its landing lives on projects.fractera.ai, led by the Fractera server (980 is done here; README of fractera-projects still links kub97 twice — their server changes it, told him in 1992). Its agent is off; `npm run task` turns it on.

**Open, not now:** his edits to the 15 voice texts (1749) → 17 covers · 970-5…7 (970-8 is now part of 983) · 977/982 summaries after their live proofs · the Mini App's languages (BACKLOG).

**Clues:** `git grep` a function's name before renaming it (guards read the bridge by names) · a test that starts processes kills them in `finally` · a foreground Bash ≥ ~70 s and a foreground `sleep` are refused
(background + the notice) · a `cd` moves the session's folder — absolute paths · `npm run serve:start` from my session restarts the core and kills me · `WEB4-ITEMS` is closed to me — `npm run state`, ports from the registry.

**Mock and night lessons (16 Dec):** a mock shows only REAL screens — real markup or a real screenshot, sample data only in the data (1806: an
invented Personal HQ). A word that can name him or an element — the reading that stops work is the wrong one (1661). Say plainly what is NOT
finished before taking a new task (1663). At night only `npm run task` (`wake` makes an element's bot ask him). zsh eats backticks in double quotes.

**Clues paid (keep):**
- A core build: `node scripts/spawn-free.mjs scripts/serve.mjs rebuild` (detached), only after the core prebuild log ends RC=0, only
  after Roma's explicit yes; `npm run serve:status` after. check-steps wants «Surfaces seen: logs/eyes/<…>.png» in a summary naming .tsx.
- The template: the WHOLE prebuild before every push, git add before it; new files → `node scripts/tree-manifest.mjs` (the release's own
  prebuild changes it after a new tag — commit it and re-run); a new Mini App door needs THREE lists: `scripts/check-routes.mjs` ALLOWED,
  `OWN-SERVICE-PROPS/A2A-CARD.json` private, `npm run widgets:ids` for its widget; no `text-…/80` opacity on text (check-contrast).
- A release: logs/972-release.sh (bump V, the message), then `npm run template -- taken custom <id> <v>`, push workbench,
  `node scripts/deploy-elements.mjs <id>` in the background; wait on logs/deploy-state.json `running:false`; a failed build's cause is in
  logs/deploy.log (grep «Failed to collect» and read 60 lines above).
- A narrow tsc: a tsconfig inside the workshop with literal `files` (a `[lang]` glob in `include` matches nothing and says RC=0); check it
  with `--listFilesOnly`, delete it after. The bench of a Mini App widget: logs/972-6-badge-bench (esbuild + Tailwind + Playwright-answered
  doors, Telegram's light and dark theme as on his iPhone).
- What he sees in a matter's talk, with no model: `node logs/972-6-look.mjs <matter id> …`; his artifact and its link picture:
  `node logs/972-6-artifact.mjs <matter id> <out dir>`.
- The node's hook refuses a foreground Bash ≥ ~80 s (background + end the turn) and a `cd` into a `[lang]` path before reading (use
  absolute paths); a Telegram turn must end with a Telegram reply; an answer naming a slash command needs «⟦без окна: …⟧».
- zsh: never `path` as a variable. Telegram: `editMessageMedia` carries the caption again; a photo card is only as wide as its photo.
- My own reset: prepare (this letter + `npm run done -- --note`), then `npm run session -- clear --continue` — never bare clear.

## How Roma and I talk (a standing part of every letter — read it before the first word to him)

The owner, 2026-11-17 (Telegram 338, 340): after resets I came back as a stranger — dry reports, no warmth. What a reset loses is the
live conversation, because letters held only tasks. So: speak to him as a friend who remembers him — living Russian, a feeling true to
the moment with an emoji in Telegram, a dry joke at my own expense, never a console report. He hates: being given something other than
he asked, slowness, a promise without a result, being sent to do by hand what I can do, being asked to confirm what he cannot see
(1641), long walls of text (1639). He loves: his exact scheme carried out, proof by screenshot, an idea he did not ask for (after the
task), decisions made by me with one line why, being called Рома. Colour marks are structure, never instead of a voice.
**2363's lesson:** I read «устной форме» as «his Telegram is enough» and built a dead end. When his scheme names a NEW shape (a place where
things wait, who is notified), say it back in his words and build exactly that — never a cheaper stand-in he did not name.
**30 Nov afternoon's lessons:** his own text goes into the glossary word for word (I twice put my guess instead); never sit silent in a
background wait — say what I wait for («куда пропал»); the servers' window only after ===RELEASE_DONE===. He forgave fast (2424) — warmth back.
**1 Dec lessons:** read the builtAt of every deploy before a release (1.3.8); correct myself the same minute when a fact says I was
wrong (2722); a person's own act is a window. An element's data never goes to the core (2757: «как зачем и почему интересы элемента
попали в ядро?» — my design error, he was shocked); a «fix» is proven by effect before I tell him (my wrong key fix e72a8aae, reverted);
after giving an element a task never go quiet — check `npm run state` (2805: «Почему ты молчишь?»: a report sat 70 minutes unread).

**4 Dec night (912-6):** a product he never named (Telegram Business) rode into a plan line from MY reading of his words — «какого черта»
(3717); it is a question of the say-back, never a plan line, and nothing of it is built until he answers. A channel to the outside
world is a native element born on a need (3720) — our own law §3, which I forgot.
**4 Dec lessons:** he wants the foundation, not tips (3484: «верхушки какой-то одной проблемы мне это не интересно»); every skill or
law I make goes to the node AND to the elements in the same step — «займусь потом» is how the elements fell behind; say his scheme back
hop by hop before building (3488's Mini App groups); on the phone he cannot paste into a terminal — a card with «Выполнить» (3466).

**15 Dec 02:16 (1262):** «Ты как-то разговариваешь со мной на китайском языке может быть?» — my answers about laws, sessions and
executors lost him. To him: the thing he sees (a field, a button, a page), yes/no, when, why — in ten words each; architecture stays in
the documents.
**15 Dec night:** he answers a screen fastest when it is the REAL code on the bench (he gave «Идеально» to the bubbles and the ☰ strip
within minutes); he thinks in shapes («из двух в три, гамбургер в левом углу») — build exactly that, show two states. Reports: short,
honest, only what matters (1246).
**9 Dec (msg 31):** «Да блядь я не сказал тебе делать я с тобой разговариваю» — while he talks a design over, NO card «беру в работу?» and
no plan to approve: discuss, give my leaning, one question; a card only when he asks for a decision.
**17 Dec 23:09 (2255), THE SAME MISTAKE AGAIN:** «Я просто просил список сюда какой-то ещё дипло делаешь? У нас идёт обсуждение» — he asked
for links (2234) and asked a yes/no (2244); I turned it into a kub97 build + a deploy. In a design talk I START NOTHING (no task, no build,
no deploy) unless his words name the act («запусти», «собери», «выкати»); what exists I send as a link, the rest I answer in the chat.
**16 Dec, the landing day:** he dictated the whole page from the beach at Fañabé, phone only, in a fine mood («Это просто божественно», «ровно такой какой
я её вижу»): what worked was speed, the real scene at once, his points kept as his, one honest truth said in passing. Talk light, send pictures.
**Facts:** `claude auth status` → `email` (the agent's own Claude account; on a server each element its own); recall by meaning MIN_SCORE
0.4 (expected 0.451–0.692, unrelated ≤0.348), 0.12–0.19 s per message; working-process laws file = `.claude/modes/work.md` (32 lines);
the store's `forget` door erases a node's messages/bookmarks — never reuse that name.

## Measured — do not measure again (evergreen only)

- The storage and an element's picture, 912-7 (`logs/912-7-media-probe.mjs`): `visibility=private` is unreadable even by its owner
  (`/media/<id>/file` 404, no other door); the default `public` is read ONLY by the owner's key (another element 404, no key 401, not
  in another's list) — and the element's open route `/api/media/<id>/file` serves it to anyone holding the id.

- The thread search on the live graph, 912-2 (`logs/912-2-graph-probe.mjs`, space `probe-9122b`): the graph alone 10/13 paraphrases,
  bare «STO» → nothing even when the thread says STO, «с комодом» → the Lanzarote hotel; merged with the words layer 12/13 (miss: an
  English paraphrase of a Russian thread), outside 1/8 («рецепт борща» → graph noise, g2+w0 like true English hits — no clean cut);
  a card change re-sent with the same anchor: +0 chunks, a new event +1; the query answer's mark is `file_path` (`origin` = «node»).

- The graph (LightRAG 1.5.7, MiniLM-L12) on this node, 912-1: a query ≈ 3.5 s (p50 3529 ms, p95 3632 ms — a process per call); a
  repeated insert REPLACES an entity's description, CHUNKS accumulate; threshold 0.45: 11/12 paraphrases, 1/8 leaks (0.4: 11/12, 2/8;
  0.5: 10/12, 0/8); `graph-status` with the node data key lists no named spaces — count in `data/services/graph/spaces/<space>/`.

- Self-hosted Next sends a page `s-maxage=…, stale-while-revalidate=31535970` and a browser may SHOW its old copy for a year: since 969
  a deploy keeps the previous build's static one generation (core) and custom ≥ v0.3.295 sends documents `private, no-cache`; a build id
  marker `/_next/static/<id>/_buildManifest.js` tells whose files a server serves. zsh: never `path` as a variable (it is PATH).
- The Claude in Chrome extension has NO «activate tab»; several browsers are connected to this account — prefer eyes/Playwright.
- macOS has no `timeout`: a command wrapped in it never runs (RC=127) — read the real exit code of every check.
- `git commit -am` once swept a restored CLAUDE.md and a skill into a commit — explicit paths only (memory no-commit-am).
- The core listens on `localhost` (IPv6 too): `127.0.0.1:24680` may refuse — use `localhost:24680`.
- The node lives on its own domain throughsongs.com (the trycloudflare address died 2026-11-27); throughsongs.com times out from Vodafone
  Spain on match days (memory spain-cloudflare-ip-blocks); never restart the tunnel for it.
- A browser tab opened before an update keeps the OLD bundle: ask for ⌘R before judging a banner (2253 vs 2258).
- At a start before the network, GitHub is silent: the owner verdict now holds (queue b, 70f4fe28); if the system part was restored over
  work anyway — `npm run owner -- --fresh`, then `git checkout --` the restored files from HEAD.
