# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session (2026-12-19 12:00 UTC: PART TWO of the Geochron landing, block by block — 4 of 8 stand; block 5 as drawn is REDUNDANT, the needed screen is HIS cluster model; context 56 % → reset)

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma, the owner). MAXIMUM thinking. Voice typos: «Морея» = Marey, «уинкенса»/«Уилкинс» = Wickens, «геохром» = Геохрон, «кран» = экран, «Dab» = Дела, «humanaize» = humanizer, «вой» = твой. **THE LAW OF THIS TALK (2255):** in a design talk I start nothing unless his words name the act; a numbered say-back, then his «Да». **🔴 After every reset (2375):** re-read Claire: `data/services/s1f03/reports/claire-report-ru.md`, `claire-mrt-ru.md` (Wickens per point, pairs, «Итог»), `claire-routes.json`, `data/services/s1f03/geochron-landing/events.ru.json`.

**WHO IS WHO:** «Геохрон» = element s1f03 (native, port 24698, https://s1f03.throughsongs.com; HE leads it, never close its session; branch `publish` is pushed ONLY after he looked). «Рома 2» / Личный Штаб = kub97 (port 24692): its landing is his style reference (the «Например,» recipe card).

**NOW: part two «Как это работает», one mock at a time, his look on each.** His words: 2688 «жду поочерёдно согласования новой секции … жду скриншот»; 2692 «без телефончика … карточек слайдов скриншотов … схемы связи … шкалы … хочу чтобы они визуально отличались»; 2701 «контраст на хуй поэтому я тебя просил сначала прислать скриншот»; 2710 «Согласовано продолжай в том же стиле».
- Checklist `l36c4417e`: ✅1 intro · ✅2 Совместимость (Wickens) · ✅3 Группы · ✅4 Дорога · ✅5 Нить Марея (closed, but see below: REPLACE) · 🔴6 Вы решаете (card a094a45a OPEN) · 🔴7 Живая диаграмма дня (React Flow) · 🔴8 Честно о границах и источники. One card at a time: `npm run ask-person -- --checklist l36c4417e --step <n> "<words>" --answer`; his answer → `done <id>` or `again <id> "<words>"`.
- **THE NEEDED SCREEN (his 2740 + photo = his own 17 Dec mock `data/main-agent/proactivity-brief/marey-cluster-mock.jpg`; 2741, 2742, 2745 verbatim):** «Нет я не доволен реализацией, смотри здесь» · «Из группы легко забрать один объект и добавить другой» · «Вообще другой принцип моделирования» · «Поэтому что вой предпоследний экран не плох, чтобы быстро увидеть последовательность но он по факту у нас уже есть а первой части лендинга. И тут он избыточен, а нужный экран ты так. И не создал.» = my block 5 line chart repeats part one's sequence; build HIS cluster model instead. My say-backs 2744 and 2747 (his «Так?» answer PENDING): places as SECTIONS, deeds as ROWS with presence kinds (Anchor/Hold/Auto/Compatible/Remote); the stay-cluster frame over one place's deeds («Кластер OFC [13:00–16:00] · ×3 + 🎧1»); the body thread from deed to deed, red on a deficit («−35 мин», «15м < 50м»); views on top («Наивно / Кластер / По делам»); a control strip below (windows 16:15 / 16:40 / 17:00, the travel-matrix slider, «Удержание» instead of presence, a preset); a manual move (take a deed out of the group, add another, pick a window) changes slack or deficit on the thread at once. It REPLACES block 5; block 6 «Вы решаете» becomes its part (the strip and the price of a decision on the same thread). On Claire's Thursday (find a real deficit case first; never invent a number). Read `marey-thread.md`, `marey-thread-2.md` and look at both `marey-*.jpg` BEFORE drawing. A STILL first.
- **🔴 HIS 2748 (11:57), THE TOOL:** «Мы согласовали еще на ранней стадии реакт флоу для этой задачи но ты опять выплевываешь план и заменяешь на тупой костыль еще и избыточный» — his own 2679 named it («React Flow … инструмента для визуализации», «финальный результат настоящий диаграмма этого дня в React Flow»), my TZ §3.6 too, and I drew SVG pictures instead. THE CLUSTER MODEL SCREEN IS BUILT ON REAL React Flow: `@xyflow/react` 12.11.1 + React 19.2.3 + esbuild 0.28.1 are in the core's node_modules — bundle a small JSX entry (IIFE) with esbuild and inject it into the live page like the other blocks: cluster = a parent (group) node, deeds = child nodes placed on the time × place layout, the thread = edges with «Nм · +S» labels (red on a deficit), drag a deed out of the group or into it (onNodeDragStop + getIntersectingNodes → parentId), and the slack recomputes at once. Never again swap an agreed tool for a drawing.
- **The mock:** `data/main-agent/proactivity-brief/mock/p2-wickens.mjs` injects into the LIVE https://s1f03.throughsongs.com/ru after the board `gb001`, cloning real markup (`ga100/ga110/ga120/ga130/ga160`, the hero buttons `gc028`). Functions: `inject` (blocks 1+2), `inject3` … `inject6` (inject5 = the rejected line chart + its hover; inject6 = the rejected «было / стало»). Runs: `stills` (all), `stills only5 [hover]`, `stills only6`, `film` (block 2 → `geochron-landing/wickens-film.mp4`). ALWAYS in the background (≥ 60 s), then look at `logs/eyes/988-p2-<b1…b6>[h]-{1440,390}.png` (crop with ffmpeg) BEFORE sending. Texts `B1…B6`, data `PAIRS`, `GROUPS`, `MAREY`.
- **His style (2702 photo + 2703, approved):** every block = kicker + H2 + H3 «Как это работает» + p + H3 «Что вы получите» + p + the beige ruled «Например,» card (kub97's recipe: `repeating-linear-gradient(#FFFAF0 0 26px, rgba(190,150,120,.4) 26px 27px, #FFFAF0 27px 28px)` + `background-origin: content-box`, else the rules cross the text; radius 14; shadow 0 8 24 .25; Shantell Sans Variable from localhost:24692, embedded as data URLs from the scratchpad; label rgb(179,18,47) 17.92/700; text rgb(58,36,24) 16.32/420; lh 28). Block 1's H3s: «Что делает модель» / «Что считает код». Panels: dark blueprint `.wk` with dots, beige cards, cream chips, orange lines #FB923C, mono labels. A STILL first, a film only after his «да». 2734: «в анимации используй стиль для стрелки как у Клауд код для хром» — the films' and the build's cursor = the Claude in Chrome pointer (I asked for its screenshot; never guess it).
- **Approved, to carry into the SPEC:** 1 bridge (the hero buttons again, the first → `#how`; «Дальше техническая часть: как устроен расчёт.»), ⚙️ «Как это работает», H2 «Что происходит между вашим сообщением и планом дня» · 2 the Wickens pair machine (Claire's pairs 2/8, 3/8, 4/8, 8/8; film 22 s) · 3 four frames (stay TYR, route SCH → VOL → WRS 7 + 13 min +7, parallel at Leo's gym, series interview → recruiter) · 4 the road (leg L18 13 min OSRM +7, the orange «Не проверено через API» card + button, four tiers with the «Промышленная точность» switch, Claire's 11 places). The hover popover idea of 27265ff5 («при наведении на точку показать список или группу»; desktop popover, phone tap → card under the chart) carries into the new screen.
- After all blocks: SPEC «Part 2» (English) at the end of `geochron-landing/SPEC.md` → a task to Geochron quoting his words → deploy → live check → shots; the English twin later.

**The TZ of part 2 (sent 09:04, 2684–2685):** `geochron-landing/part2-how-it-works.ru.md` + PDF (scratchpad `md2pdf.mjs`: marked + Playwright `channel: 'chrome'`); its 6 open questions (§8) are his. **ERROR in it:** §3.3 and §3.8 put the book of places into «Маршруты»; fix it on his «да» to 2687.
**Places (his 2686; my 2687 «Поправить ТЗ и расписать шаг шаблона планом, пока без кода?» is UNANSWERED):** the custom template already keeps places (steps 917–918, `lib/projects/places.mjs` in `data/workshop/fractera-custom-item-starter`: `tg_places`, `tg_event_places`, `tg_place_reminders`, `places mode`). Proposal: a BOOK OF NAMED PLACES in the projects' own tables (labels are person-relative); words → aliases → else the model picks from the closed list; a point from the track, «Отметить место» or an address once; Geochron keeps no book; Routes get coordinates only. To change: template skill `proactivity` + template code (a template step, then a release, kub97 first) + core skills `geochron` and `use-deep-memory` (a row).

**Cards:** a094a45a (step 6, open with my «again») · 89d154e8 DROPPED today (the v0.3.311 release; one card per asker), re-offer it in the 986 final run · kub97's own b18ecbc0 (its agent waits on a Claude question since 18 Dec 19:25; mention it when the landing is done).

**Step 986 (core):** C3 PREPARED, UNCOMMITTED on purpose (the three uncommitted core files in git status: the geochron section of the architect layer, the menu icons, the service-port words); it needs Geochron's TAG. THE FINAL RUN after his look → push `publish` → tag: custom release v0.3.311 (badge default 364dfc5 + 987-0 «Сегодня») → pin → registry `geochron` → `services:install -- --only geochron` → `agent-kit:add -- geochron` → core prebuild → commit → ASK «Ухожу на сборку» → serve:rebuild → proofs → retire s1f03 by his window (`--check delete:s1f03`). The core default `99d0b4811` (viewportBadge false) rides that build.
**Older, waiting his word (details in git history before 19 Dec):** 983 (the builder beside the chat; v0.3.307 live on kub97) · 1.3.44 HELD (1993) · 982 (off-element static pages) · «Рома 2» stays (1997) · BACKLOG: the pass-switch defects.

**Clues:** a foreground Bash ≥ ~70 s is refused: background, END the turn, its end wakes me · a `cd` moves the session's folder: absolute paths · `WEB4-ITEMS` is closed: ports from `npm run serve:status` · Playwright needs `channel: 'chrome'` (the bundled chromium is missing) · ffprobe is absent, ffmpeg is there · a Telegram turn must end with a Telegram reply · one card per asker: `ask-person -- list` first · a shell command whose TEXT names an interface file path is refused by the shadcn-skills hook (even a heredoc) — name it in words · deploy s1f03: `curl -s -X POST http://localhost:24680/api/node/deploy -H 'Content-Type: application/json' -d '{"ids":["s1f03"]}'`, wait `logs/deploy-state.json` running:false, live checks `mock/live-check10…12.mjs` · a core build: `node scripts/spawn-free.mjs scripts/serve.mjs rebuild` only after prebuild RC=0 and his explicit yes · a template: the WHOLE prebuild before a push, new files → `node scripts/tree-manifest.mjs` · zsh eats backticks in double quotes.
**My own reset:** this letter + `npm run done -- --note`, then `npm run session -- clear --continue`, never bare clear.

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
**19 Dec, part two of the landing:** «контраст на хуй … поэтому я тебя просил сначала прислать скриншот» (2701): a STILL first, a film only after his «да»; look at contrast before sending (dark translucent cards on a dark panel failed). «Вообще другой принцип моделирования» (2742) and «тут он избыточен, а нужный экран ты так и не создал» (2745): where he drew a mock himself, build HIS screen and never repeat what part one already shows.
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
