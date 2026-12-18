# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session (2026-12-18 01:45 UTC: 985 «Геохрон», the LANDING with Roma; the page with screen 1 + the engine is LIVE, his review awaited)

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma, the owner). MAXIMUM thinking (Opus, max). He dictates by voice (typos: «Морея» = Marey, «уинкенса» = Wickens, «геохром» = Геохрон, «Emis» = Emil Kowalski, «кран» = экран). Claude Code account switched by his /login at 00:27 → admin@fractera.ai.
**THE LAW OF THIS TALK (2255, my repeated mistake):** in a design talk I START NOTHING (no task, no build, no deploy) unless his words name the act; I send what exists as a link, answer in the chat, and say his scheme back before building («Скажи как ты понял» → a numbered say-back, then his «Да»).

**THE LANDING, his structure (2260):** (1) screen 1 = the README hero of the repo (`data/workshop/fractera-geochron/docs/first-screen.md`: «Время, места и люди в одном плане», the compass picture `docs/assets/geochron-hero.png`, the locksmith example) — «вернуть»; (2) his interlude («Мы стремимся к тому, чтобы вам не пришлось вникать…» + «Взглянуть одним глазком») and the button that reveals the rest; (3) screen 2 «Проживём один день успешного человека в загруженном городе» = THE ENGINE; (4) below it the big Геохрон display, static with numbered callouts, full width inside the container (2227, 2232; his Marey photos `mock/his-2204-marey-cluster.jpg`, `his-2205-marey-zones.jpg`); desktop first (2234). The projects-timeline hero is SAVED aside «не скоро» (live now at https://kub97.throughsongs.com/ru/geochron, kub97 `649dd1d`, noindex).
**THE ENGINE = `data/main-agent/proactivity-brief/mock/engine.mjs`** (build: `node engine.mjs <dir>` → `engine.ru.html`; it is the SPEC for the real page). Approved in direction (2282 «Хорошо мне это нравится») and refined: three containers (2263) — LEFT the scale 07:00–23:00 with five labels 07 · 11 · 15 · 19 · 23, dashes every 30 min, EVERY event a 2 px dot (passed yellow, ahead white; 2300, 2307 «убрать жирные точки»), one big glowing ball = now; CENTRE a bar [● «КУ» person ball] [Описание | Карта] [«« ‹ CLOCK › »»] (2272, 2287, 2291: the clock 75 px Share Tech Mono, «« »» jump between the five KEY moments 09:15 · 12:30 · 13:50 · 16:00 · 20:00, ‹ › one event), under the description a separator + «Множества Геохрона» + the event's sets as tags; «Карта» = MapLibre 4.7.1 + OpenFreeMap «dark» (no key; CARTO now demands one); the person ball opens Claire's portrait in a card with its own scroll, any move closes it; RIGHT the pseudo-3D phone of the Projects page (metal 125deg gradient + stepped 2/4/6/8 px shadows) on the tab «Личный Штаб», cards = kub97's real reminder card. Gestures (2295, his «Да» 2297): wheel/trackpad/swipe = one gesture one KEY jump (a burst = one), ↓/↑ = one event, a click on the scale = the nearest event, the edges release the page. Proof `mock/shoot-gestures.mjs` → `mock/engine-v5-gestures.json`. Fonts/colours measured on kub97 (`mock/phone-style.mjs`, `text-style.mjs`): section H2 Geist 740 47.5/−1.8, body Geologica 350 17.5/28.35 #dcd8f3, backgrounds fp203–205. Shots: `mock/engine-v2.mp4`, `engine-v4-*.png`, `engine-v5-scale-1800.png`, `engine-v7-dots.png`. Texts: humanizer, the Projects voice (2273 «не должно быть похожие на мои … восхитительные»).
**THE HEROINE (2249–2253, s1f03 «Проактивность» = Геохрон's own native element, port 24698, he leads it personally, «только подготовка»):** Claire Whitmore 41, CPO + co-owner of the fictional Northwind Pay, Highbury; Ava 11 volleyball, Leo 9 wrestling; Thursday 17 Dec 2026 = 25 events, 11 places, 14 trips, 3 h 32 min (s1f03 94edf6a; Wickens per point in its claire-mrt-ru.md, 41 points, no incompatible pair); its report `data/services/s1f03/reports/claire-report-ru.md` (sent to him word for word, 2284–2286). The 25 events are in `engine.mjs` (`PL` points are MY approximations; legs from its report).
**01:00 — THE STAGE RUNS (his 2324 «я тебя больше не прерываю и жду весь этот экран включая первый, интерактивным управление и реальные тексты; телефон в шаг разработки не входит … один и тот же слайд»):**
the texts are LIVES, not routes (2320 «доставка гамбургера»): 25 events in `engine.mjs` (backup of v7 in the scratchpad), each with a small real thing (jumper, the head's signature, Priya's dish, Leo's new kit, the passport); Wickens in words where it decides; tags + `wick`; his photo of Claire `mock/claire.jpg` (2328) in the ball and the card; the phone static (`PHONE`); `nb()` no-break spaces; KEY six 08:55 · 09:30 · 12:30 · 13:50 · 16:00 · 20:00; `call: true` = a pink phone line from where Claire is to home (his 2335: the furniture master 10:30–12:30, the call to mum 10:12 in the tyre lounge 1/8; the cleaning 14:45–17:45, the call 14:32 on bus 243 3/8; Claire's mum stays until Christmas). s1f03: interview 82157f3 (16:35–17:35 video from the car, the seminar → its recording, 8/8), visits 94edf6a (25 events agreed, calls = her actions inside the visits). Fit: all 25 inside the 560 px panel at 1440 and 1800 (`mock/shoot-all.mjs`, `shoot-map.mjs`). Sent him: texts file + shots (2330–2334), the visits' maps (2336–2339).
**01:10 his fixes, in kub97's build too:** the map = OpenFreeMap **liberty**, no filter (2343 «фейковая картинка»), a violet route over a white casing, the call pink dotted; Claire's mum lives NEXT DOOR and comes over when needed (2342: the door for the master, the postman's parcel), not a guest; s1f03 told. **01:20 THE WHOLE-DAY MAP — DONE in the spec (his 2348 «телепортироваться по прямой траектории», after 2341):** s1f03 `data/services/s1f03/reports/claire-routes.json` (11 places with real lat/lon, 14 trips: 9 OSRM car, 5 TfL with walks, minutes all match; copied to `mock/claire-routes.json`, `engine.mjs` applies it: places take its coordinates, `LEGS` its streets); the map = all places as dots, the ring, passed solid / ahead dashed / current bold + minutes, the destination glowing, the camera fixed on the whole day; a CSS trap paid: a marker class `day` took `.day{position:relative;height:…vh}` of the scroll section → dots 110 px off (now `pin pt`). Sent him 2350–2353; kub97 got the correction (third message of its queue). **kub97 TASKED 00:59** (`--within 120`): material in its own `data/services/kub97/geochron-landing/` (SPEC.md, engine.ru.html, events.ru.json, claire.jpg, first-screen.md + hero + shots): screen 1 = README hero (its FilmPlan hero kept aside), its interlude + peek button reveal screen 2 = the engine; commit after its prebuild, reply-core; I deploy (`node scripts/deploy-elements.mjs kub97` in the background), `npm run eyes`, send the link.
**Earlier stage (2300, verbatim):** «Исправишь пожелания с точкой · Допишешь документ … из теории множественных ресурсов для каждого тайм point · Вызовешь Навык humanise и напишешь правильное описание для центрального блока · Соберёшь сайт с первого экраном и этим экраном. Работа с скриншотами на телефоне сделаем следующим этапом должен быть инструмент для взаимодействия» — all done but the site (running). The viewing = the sixth KEY (2312). I never read its folder (WEB4-ITEMS is denied); its reports come to `data/services/s1f03/reports/`.
- **LIVE 01:44:** kub97 `7cceb01` (README hero; its FilmPlan hero kept in hero-film.tsx; the peek reveals the engine; texts in its one file day-ru.json; maplibre-gl 4.7.1, Geist, Share Tech Mono), deployed by me (418 s, builtAt 01:34:13, `logs/985-deploy-kub97.log`). Proofs on the live URL: 200 + the hero text in the HTML; `mock/live-check.mjs` drove it at 1440/1800/390 — the peek, «» 06:20→08:55→09:30→…→20:00, the map, ↓ 20:00→21:55 (on 390 ↓ does nothing) — shots `logs/eyes/985-live-*`; only the 3×401 that /ru has too. Sent him the link + 4 shots (2355–2359). NOT proven: a real wheel/swipe; a window under 800 px cuts the scale bottom (kub97); the old eye-peek.client.tsx unused. **His review 01:48 (2360, 2361) → kub97 round 2 (tasked 01:52, SPEC.md «Roma's review» items 1–5):** (1) the engine never hidden, right under screen 1; the interlude moves below it, its button hidden until the big display exists; (2) the phone tilts after the pointer with a glare, kub97's own part from its Projects landing; (3) one wheel/trackpad/swipe gesture = one KEY jump (its live version stepped one event); (4) map dots are buttons → the next event at that place; (5) the map zooms (+/−, pinch, ⌘/Ctrl-wheel, two fingers, «Весь день»), a plain wheel stays the KEY gesture. (6) › at 20:00 (2365, MY spec bug: a fixed .045 edge > one event at N=25; now 0.2/N, »» by KEY) and (7) the mother's own block «Мама»: Маргарет, 67, two doors down (2367; s1f03 5195986). **ROUND 2 LIVE 02:20:** kub97 `e193196` deployed (158 s, builtAt 02:18:57, `logs/985-deploy-kub97-r2.log`); MY live proof `mock/live-check2.mjs` → `logs/985-live-check2.log`: no peek button; wheel bursts 06:20→08:55→09:30, up →08:55; the dance dot →20:00; zoom +, «Весь день»; › at 20:00 →21:55; «Мама» Маргарет; the phone glare + tilt (`logs/eyes/985-r2-*`); only the old 3×401. Sent 2372–2374. Small, later: zoomed in, «Весь день» may cover a trip label in the corner; a real trackpad pinch and Safari unproven. **THE NEXT STAGE (his 2369, verbatim in the diary; my say-back 2370 waits for his «Да»):** the phone = the tool: per event the reminder (my drawn card, 5 min before, no reaction) → the standard card WITH ILLUSTRATION + «Артефакт» → the button orange 1 s → a slider 0.7 s → the interactive checklist (checks, inner scroll); replays on return; ≥10 planning sessions (keyboard up, fast typing, 2–4 lines with the agent about tomorrow → tomorrow's cards), one after each of the six KEY moments; real Личный Штаб only. My plan: one player in kub97 + the scenes as data; first I write the storyboard for him, then one scene as a mock from real cards, then all. **NEXT ACTION:** kub97's report → deploy → prove the wheel MYSELF on the live URL (Playwright mouse.wheel: one burst = one KEY jump) + a map dot click + zoom, shots → him. Later: the big display; the phone's real screenshots with a tool (his next stage); my life details (jumper, signature, dish, kit, passport, grandma next door) to s1f03 as scenario material once he approves the texts; the projects display → the Mini App (2236); React Flow for the big display (2239).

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
