# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session (2026-12-17 15:50 UTC: the core built 10:36; kub97's findings fixed (v0.3.308–310); «Проактивность» born; NEXT: kub97 takes v0.3.310 by his press → live shots → the scene of §5)

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma, the owner). He changes the Claude account by /login — never comment. Work at MAXIMUM thinking (Opus, max).
**His words today:** 2014 «А что остается для этой задачи?» → 2017 «Продолжай, я переключу подписку» → 2021 (after /login) «Продолжай работу». The new account: the week 8 % at 09:35 (reset 23 Dec 22:00).
981 proven live (his /login: ONE card «продолжить разговор агента … на новом аккаунте?», pressed). 2032 (on the mock): «вверху добавить большое слово стройка или проект а также Background карточек поменять немножко
чтобы они визуально тоже отличались. Можем это сделать?» — done in code and in the mock `logs/983/983-7-card-3.png` (sent 2034–2035).
**HIS DECISION on card `aa15b265` (10:14, in its window): «Превосходно»** — the cards as in `983-7-card-3.png` («ПРОЕКТ» blue, «СТРОЙКА» warm, the big word on top) and NO «🚀 Выложить» for now: a build is put live by the
word «разверни» (my pick, which he approved; a button later, with its own deploy screen in the Mini App). The card is closed. 983-7's look is DECIDED.

**17 Dec afternoon (after the core build of 10:36, `620653360`) — the scene was paused by his findings on kub97, all fixed:**
- the matter screen light only (custom v0.3.308, guard `check-tg-light`) · the PDF for a printer: white paper, cover small beside the title, no site chrome/crumbs/badge (core `scripts/print.mjs`, live, no build; PDF_LOOK 2) ·
  the artifact's fixed head (mock approved, card c9d7d1b5): cover beside the title, «Дело создано: <minute>», «Шагов: N», section numbers on every page, contents in 3 columns past five (v0.3.309, v0.3.310 — the row as an unlayered rule: `md:flex-row` lost to a later `.flex-col`) ·
  tools artifact-markdown 1.2.1 / artifact-design 1.0.4 · his two theses kept in the deep memory (spatio-temporal planning, Telegram 2074, 2080).
- **DONE 16:13:** kub97 took v0.3.310 (`6e268f6`, prebuild RC=0), taken `adaef5b10`, deployed (158 s), live shots of artifact mxrh4oloafc02982 sent (2149–2152). The PDF showed two defects of
  the printer, fixed live `566ea070b` (the cover's column in a head of its own row; the dot before a hidden press). Card bf60ecf1 waits (replaced 09944167, 46656640): his yes to the scope of step 984 (Telegram 2159: 6 template edits — the event shape, the step as a hand call, doors «событие» and «корректировка», shape to Проактивность, the late minute after sleep; 1 core edit — urgent first in matter-run; passports in the same commits; + his 2161 → my 2162: hands answer the PROJECT through the «событие» door, the step gains replyTo + deadline (the matter waits, its clock guards silence); Проактивность creates no matters and no branches — it proposes, and creates only day objects: road, slack, cluster, leave-by; + his 2163 → my 2164: the element is to be renamed «Геохрон» on his word (HIS word, not mine — I said «штурман дня»; «Проактивность» stays for the standard and the landing); the furniture example: a waiting deadline, reply matching by mail headers (AI only at the edge → expects JSON), the return door is the project's, no model per letter (wake once), third-party letters only via a hand with his yes or a standing right, Геохрон calls «проверь» (tentative hold) and «поставь», duration from the reply linked by source/parent; + his 2165 → my 2166: I had dropped the THIRD axis — Геохрон = time · place · the person's resources (Wickens MRT); its model's main job is an activity's resource profile (kept as a dictionary, calibrated to him), code checks compatibility (demand + shared-dimension conflict); CHANNELS ARE GEOCHRON'S, not a field of the project's shape (the project sends the activity in words + place + window, may hint)) → write the standard + 984 plan before code. Earlier ask: the standard: projects vs Проактивность (his 2153 + my 4 refinements, Telegram 2154) and the typed step {hand, input, expects}? + his 2156 (urgent events): the clock refuses a past minute (pen.mjs), a missed one is re-armed a DAY later; the standard adds one «event» door of a project (≤ next minute → runMatter now, later → the clock), an «urgent» rank first in the queue, a no-model nudge at once; Проактивность is never on the «now» path (Telegram 2157).
- **In code, not released:** the workshop — one nudge in the element's own bot (`noticeCore(…, { ownBot: false })`), the notice window's «В проект» button (bench `scratchpad/nb`, shot sent 2114);
  the core (`app/api/node/notice` ownBot) — rides in the NEXT core build, before 1.3.44 (his 2109/2110). Core prebuild 16 RC=0, all core work committed and on workbench.
- **«Проактивность» BORN 15:48: `s1f03`, native, part of the project, https://s1f03.throughsongs.com answers 200; quiz draft (3 versions), vector, task in its intake.**
  15:54–15:57 his words: «Начинае» → «Строить рано» · «Только подготовка» · «Я буду лично участвовать в процессе» (2133–2139). Its agent got ALL materials as text (a task), then a
  preparation-only task: keep them, fold into the quiz draft, commit, stop — no step 1, no code. Its development is led by HIM personally — I never run it on by myself.
  His materials (3 .md + 3 .jpg, outside git) wait in `data/main-agent/proactivity-brief/` — give them with its first task, only on his word («начинаем»). Glossary rows written in the core `GLOSSARY.md` and the template's
  `development-docs/glossary.md` (workshop committed; rides the next template release). Births: `--quiz-file` stages need `ready`; a weak area match (root 0.42) needs `--different` + `--boundary`.
- **Then:** the scene of §5 on kub97 (he writes a small build to @roma_2_840a_bot; I watch three claude and the card's two messages) — he asked to return to it (2107/2108).

**985 «Геохрон» — v0.1.2 PUBLISHED 18:40, the design rethought around GROUPING (his 2206, 17:59: «в очередной уже во второй раз ты допускаешь фатальную ошибку полностью игнорируешь необходимость показать примеры и описать работу теории множественных ресурсов уинкенса … задачи здесь сгруппировать решение для достижения максимальной эффективности инструментов и людей не описано вовсе … не упоминается … нить Moreno … модель делает предположение на основе своих собственных вычислений но пользователь вправе взять дела может быть даже из другого дня и сгруппировать их в рамках одного периода … требую глубочайшего полного переосмысление плана цели и результаты» + the ten questions; «оформление … смотреть у репозитория fractera-projects»; 2209 «Верхняя иллюстрация убрать … иллюстрации которые находятся внизу поставить наверх»).**
- https://github.com/Fractera/fractera-geochron main = v0.1.2 = `7bd2d7a` (v0.1.0 8e9f97d first README; v0.1.1 1b4cb08 the grouping rethink; v0.1.2 the route block fits). README in the fractera-projects layout: SEO H1 «Geochron: spatio-temporal planning and task grouping by Wickens' multiple resource theory», bold subheadline, 6 shields badges, the first-screen snippet as the banner (the Nano Banana hero moved to docs/assets for the page build), links, Status, What it does, the calendar example, a Tuesday before/after grouping (60 min vs 110), Groups (stay · route · parallel · series, nesting), the Marey thread (people's and tools' threads, a meeting = a crossing, 4 views), Wickens with a profile table and 8 pairs, the 10 Q&A, the standard, roadmap (4 stages), Part of Fractera, the star GIF (copied from fractera-projects). About: new description + topics task-grouping, route-planning (20). Passport (short/long/accepts/returns), section 11 and quiz (4 stages, A-03, Q-05/06) say the same. Guards green; live page looked at (all images load).
- His 10 answers in Russian: `data/main-agent/proactivity-brief/geochron-10-answers-ru.md` (sent 2212–2214).
- **THE LANDING FIRST, then the logic** (his 2219, 20:37, with two shots of the projects timeline on kub97: «Рисуй лендинг для геохром, как определим все что в лендинге минимально достаточный. Сделаем лендинг а потом по нему будем логику … картинки по минимуму … За этим простым интуитивно понятным интерфейсом стейт глубочайшее логика Геохрон … в некоторых случаях пользователь даже и этот экран не видит просто в чате получит уведомление … первый экран я вижу именно таким»). My 6 blocks (2221): 1 the live timeline of balls (the projects' fp205 «У каждого дела своё время») + the chat card «⏰ Выходи в 12:10…», H1 «Вы видите одну точку. Геохрон уже посчитал весь день»; 2 «Что за точкой» — the Marey thread, toggle naive/Geochron (110→60 min); 3 four groups; 4 Wickens six pairs with channel icons; 5 «Последнее слово за вами» six manual operations; 6 «Почему считает код» + CTA + star + 4 FAQ. Code-drawn, no new pictures. Card 7980489f («рисую так?»); then a real-markup mock RU/EN 1440+390 → shots. The core registry work waits until after the landing.
- ✗ GitHub refused `.github/workflows/three-os.yml` (no `workflow` scope) → left out of the history; restore when he grants `gh auth refresh -h github.com -s workflow`. Native template lacks `/study/` in .gitignore → its next release. Starter's whole prebuild RC=0 (on v0.1.0 content; docs-only since).
- NEXT on his yes: core — registry `geochron` (kind core, required, provides geochron, version v0.1.2, desired port 24699, like market 862-1) + section `architect/geochron` (631 pattern, copy of architect/market) + parts map + CLAUDE.md §3 natives list + one line of its role (sealed: check:instruction -- --seal, his word 2167) + GLOSSARY (Геохрон; «Проактивность» = the property of the system; groups; the Marey thread) + the element instruction line → core prebuild → ASK the build → install proves geochron, /api/health 200, menu shot → his materials into geochron `study/`, s1f03 deleted only by his window (--check delete:s1f03).
- LESSONS for 985's «evolution of skills» (clone-first): (1) a landing / README illustration = an image model from a brief in fractera.ai's style, never an agent's hand SVG (only matter covers); (2) a product description leads with what the person GAINS (here: grouping), with worked examples, before the mechanism — three misses in a row on Wickens/grouping/the thread; (3) a public repo README follows the fractera-projects layout.

**NOW — 983, the builder beside the chat.** The plan `new-steps/983/` (983-main + 983-1…9), the talk `pre-steps/2026-12-17-983-parallel-matters-and-a-builder.md`. His shape (§1 of 983-main) is unchanged.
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

**The Pult bug — FIXED in code `86499673f`, rides in the 983 build — his word (2025, 09:56, a screenshot of the Pult): «Завиксируй баг, решать потом в конце этой работы . В нашем пульте несмотря на то что сейчас идёт разработка до сих пор по какой-то причине зависла старая плашка. По сути у меня нет доступа к пульту».**
The red «Лимит исчерпан» over the NEW account: a limit noted 09:27 on the OLD one (`from: start`, `until: null`) held for the five-hour fallback; a good turn clears it only at its END and his first turn on the new account ran 40 min (the record was gone by 10:16). Fix: the record keeps a hash of the account its limits line named; the line naming another ends it. NOT taken: «a fresh line with room» — after a refused call the line may still carry the numbers of the call before. Live proof after the build: a record with another account's hash → the Pult door reads ok.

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
