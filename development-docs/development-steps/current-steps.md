# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session — THE CURRENT ONE (2026-12-22 21:26 UTC/Canary: my own reset at 57 % of the window; FRACTERA.AI STARTS ITS UPDATE AGAIN BY ITSELF; NEXT, MINE — 1.3.46: A DELETED ELEMENT NEVER COMES BACK)

**Bot:** @Fractera_build_mc47x_bot, chat 9296863226 (Roma). «Герон»/«геохром» = Геохрон, «экран» ↔ «кран». **OUR TERMS ONLY:** маршрутизатор · строитель · секретарь · дело · Личный Штаб; his matters
live in kub97 = «Рома 2». **HIS STANDING WORD, 3607:** «Ты у меня не спрашивай что тебе начать а просто делай и показывай работу …»; the list, 3528: mirrors → the problems → Geochron + mail (994). 3770: «Не пытайся экономить токены …» — he
switches the subscription himself (last 20:50, to admin@fractera.ai: the Chrome extension answers under it; 42 % of the five hours at 21:23, reset 00:30).
**THE MODE OF BUILDING, 3792 (19:15):** «… мы работаем только на модели опус на режим усилия Макс до 25 декабря. Проверяй всегда чтобы все элементы оставались на этом режиме когда речь заходит у строительстве». Told him in 3803: what BUILDS works on Opus max; the talk of «Рома 2» stays on Sonnet unless he
says so. Step 1000 (in main): `npm run session -- build-effort` — SET until the end of 25 December; `npm run where` names who is below it. Builders and new sessions take it only after the next CORE BUILD.

**1. THE UPDATE OF FRACTERA.AI.** His «Да» on a card, my press of «Обновить» in his Chrome at 21:14; at 21:16 it fell on the guards (port-unique), the server came back whole and never closed. ITS OWN MAIN AGENT found the cause (point 2; he forwarded its words, 3819, 21:22), wrote its list into git there and STARTS THE
UPDATE AGAIN ITSELF, about 15 minutes — never press it too. Answered in 3821: I watch from here. The watch: the background job b0p9h4te3 (`===UPDATED===` in its output), else `node logs/watch-fractera-ai.mjs` in the background, or one curl of https://architect.fractera.ai/api/health (before: 1.3.43, builtAt 2026-12-14T10:41:46). The panel: the Chrome
extension, my tab with architect.fractera.ai, `fetch('/api/node/update')` → state, stage (a whole log is refused by the extension's filter: the button «Журнал»). Its main bot: @Fractera_build_y853k_bot. WHEN IT IS UP: tell him; he answers its «Личный штаб» about the search console (message 103) — its walled bot after the
update; then the fix of 1.3.45 itself: a walled element with no Claude account (updwa) — the form in Telegram → the link → the panel's page «Подписка Claude Code» → back in Telegram: the link is there; both closed → no `agent <id> --unit shell…` left (its main agent looks).
**2. NEXT, MINE: FRACTERA 1.3.46 — THE UPDATER BRINGS BACK WHAT A PERSON DELETED** (promised in 3821 as a small release on a card). The cause, checked by me: `scripts/node-update.mjs:677` (at de407ee10) `theirsRegistry = readJson(REGISTRY)` reads the file AFTER the merge; the last update committed the node's own
registry, the fork did not change it, so HEAD's stays — with the element deleted since; `mergeRegistry` takes «not known here» for «new from Fractera» and returns it: its port has a new tenant → port-unique, the update falls; the port is free → a ghost without a folder, in silence. FIX: Fractera's list from the fork
itself, `git show ${FORK}:${REGISTRY_REL}` as line 497 already does. TESTS on the road (`scripts/node-update.test.mjs`, `node-update-real.test.mjs`): HEAD with a deleted element and a new one on its port → the deleted is gone; NEGATIVE: a new native of Fractera still comes, a retired one still leaves. Also: the card said
the cause «unknown» — `causeOf` (`lib/deploy/build-failure.cjs`) does not know `===MICROSERVICES_FAILED===`. WHERE: the worktree `data/workshop/core-1345` (de407ee10) on a new branch, RELEASE.json 1.3.46; the checks: `node logs/lanes.mjs <dir> <log>` in the background (2 min; there
`build-shell-kit` is red by the place, not by the code) and the types beside it; the script after `logs/release-1345.sh`, a card with `--run`; THE SAME FIX INTO MAIN. The big release (775 commits) becomes 1.3.47.
**3. ONE PRESS TO ASK, after Geochron's report:** the template v0.3.326 (7e6b7b0 in the clone, the dry green: the effort a person chose reaches the builder) + pin + the CORE BUILD (it stops every agent), and 1.3.46 in the same script if it is ready. NOT WRITTEN YET; patterns — `logs/release-1345.sh`, `logs/996-build.sh`.
**NOT TOLD HIM YET, for the next summary:** the Mini App of «Рома 2» opens with half the weight, 873 → 445 KB (995 closed); ✗ in 3799 I told him his choice «максимум» in a matter reaches the builder — it never did, fixed in v0.3.326; the guard no longer takes a regular expression for a neighbour's folder.
**✗ A LESSON FOR THE SKILL `act-with-the-person`, NOT WRITTEN YET** (3810 «Действие не возможно», a photo from the phone): my card pointed to a page of ANOTHER server where he is not signed in, and its big button asked «Я выполнил». An act on another server: ask by a card with `--answer` («Нажать за тебя? Ответь «да»») and press
it in his Chrome — his «Да» came in three minutes and the press passed.

**DONE 19:39, read on GitHub:** Fractera main = the fork's main = de407ee10 = **1.3.45** (the released 1.3.43 + two commits: the two sign-in doors of a walled element — fractera.ai's report, his 3788, 3790; the certificates test with a date in it that would have stopped EVERY server's update since
21 Dec), **custom v0.3.325** (1a9dde2: a refused location opens Telegram's settings, his 3785; «Адехе и окрестности»; the GeoNames credit; the line on outside models), **native v0.1.111** (c8f6c54), both pinned. 1.3.44 never went out; what it was to be, with 775 commits, is
now **1.3.47**, released apart, after its look behind the wall. fractera.ai runs 1.3.43, aifa.dev 1.3.40 (aifa.dev — only by his word).
**«РОМА 2» IS LIVE ON v0.3.325** (d1b5a8a, builtAt 20:00:15), the look 8 of 8, the picture of «Открыть настройки» sent to him (3801).
**IN MAIN, LIVE WITH THE NEXT CORE BUILD:** `npm run permit -- show <token>` (until then judge an Edit or a Write by its path); the end of a card's script said by the node (until then after every `ask-person --run` a background `until grep -q RUN_RC= logs/run-<id>.log`); step 1000; a card's t.me link opens in Telegram.

**«КАРТЫ» ARE LIVE** in kub97 (v0.3.324, builtAt 18:11), the core's door `provides=areas` → s1f03. **WAITS FOR ROMA:** he loads Tenerife (59 MB with the streets) on his phone — the first proof that WebGL draws inside Telegram; a phone that cannot shows only rows → repair. He tried at
18:58: «Район вокруг меня» → Telegram had refused this bot his location (3785); told him to type «Тенерифе» (3786). `node logs/999/road.mjs state` says whether he holds a map (empty at 19:22).
**GEOCHRON (s1f03):** LIVE — `areas`, `picture`, `road` (0268aad, builtAt 18:47; proven on the real Tenerife: ready in 69 s, Adeje → the airport's terminal 24690 m and 23.3 min = the open reference to the metre; `logs/999/live-road.mjs`, `airport.mjs`; it orders in another
element's name and must release after). PART 3 IS LIVE since 20:04 (builtAt 20:02:23), looked at on the real Tenerife (`logs/999/place.mjs`, `place-table.mjs`; released after): ready with
the names in 93 s, answers 9-134 ms, 12 of 15 known places; told him in 3801. Its rest RUNS since 20:51 on Opus max in a clean window: `logs/999/task-part-3b.txt` (the airport, Teide, «Ашан» -> a stranger, «Leroy Merlin Berlin» exact; then `describe:publish`) → its report → deploy → `place.mjs run`, `place-table.mjs`, `place.mjs release`. ITS QUESTION FOR ROMA: delete the 22 answers of the old search (table `geochron_places`) - only by his yes, not asked yet. The plan is agreed until 23 Dec 15:21. Left in it: the texts (README, landing, `llms.txt` — drafts in
`data/services/s1f03/999-role/`, shown to him first). Its terms: the streets come from SliceOSM — settled before a release to others (BACKLOG). Not drawn: Arabic, Hebrew, Thai, Hindi letters. It takes native v0.1.110/111 by its own hand, then the five questions once more.
**HIS THREE ROWS** on the screen (Карта дня · Дорога · Поиск адреса) are a caption, not buttons; he asked if it is time for them (3767–3768), my answer (3769): only the launch is being joined now, no common work yet; first his map, then address + «Мои места», the road, the day's
map; after it the day's planner. In the day's map a next step has EITHER a time OR a place — both are needed.
**THE SETTINGS OF THE MAPS,** four stills he saw (3736–3740, `logs/996/stills-maps/5…8-*.png`): «Мои места» (дом, работа, the rest) · «Новое место» (words or a finger on the map) · «Дорога» (на чём · запас · откуда минуты). Promised right after his first map.
**THE DATA OF THE PLACES — A DESIGN TALK, NOTHING IS BUILT BEFORE HIS WORD** (3741–3746): on the screen through the region, in the base a place is NOT tied to a map; several homes, each their own; another's map — a checkbox «Уже на этом компьютере, 0 МБ»; three things: the map (one
per computer), the tick (who uses which), the place (point, name, home/work, WHOSE). OPEN (3742): a place is private by default, the home may be switched to «общее для этого Штаба». `tg_my_places` has no «whose»; ready parts: `lib/projects/my-places.mjs`,
`widget-dynamic-tg-place-new`.
986 is parked: the branch `parked-986` (`git stash apply parked-986`) — `architect/geochron/`, its registry entry, icon, i18n go with Geochron's activation, never unseen.

**B1. KUB97'S PLAN** (its f6fdd63), assessed `yes`, NOT SHOWN YET — a living layer over the old artifacts, four parts, part 1 ≈ 140 calls. Show it after the maps, one screen, with my two additions: the field takes TYPED words too; the move into the template costs apart.
**B2.** The OpenAI key works again (14:42); kub97 does not know: said with his «да» to its plan.
**B. THE MAIL (3645, 3647)** — no element «Почта»: Claude's own Gmail connector (support.claude.com/en/articles/10166901), off until connected, a clock's cheap run reads, sending only by his press. To change: `lib/agent-kit/secretary-launch.cjs:59`; `disableClaudeAiConnectors: true`
for every other agent of the account. Asked in 3648: his main Gmail or a separate one.
**C.** **997** — his thought, a talk: START NOTHING. **11-6** (photo and PDF) — his live check. Not told him yet: «Product design» is only for custom elements since the build of 17:25.
**876 NOT TOUCHED YET** (his «Да» stands): 876-1 writes the store's **v1.8** — each item of `orders` gains `type`, `requires` (its `calls`), `latest { tag, commit, sha256, bytes, at, notes }`; `archive` takes an optional `tag`; the merge without history: a commit of the kept base tree, ours
over it, theirs over it, `git merge` in a temporary worktree. The store's half — a letter to fractera.ai's agent.
**LIVE BUT NOT YET SEEN ON HIS OWN WORDS** (kub97, the core of 17:25): `watch-live.mjs`; a secretary run with no `projects brief`/`chat load` (item 8), a time ahead → «set by code» (item 7), the question in the matter's chat, the listeners (item 11, `new-steps/993/993-10.md`). The
summaries 11-4, 11-5 are written when seen.
**Defects of ours, queue (loosening a guard is Roma's word — propose):** the boundary guard read the regular expression `(?<=..)` as a folder — FIXED and live since 21:17 (5ff9bea3d, nothing loosened: 52 samples, nine real calls); `check:boundary-hook` run in the main root is red on 11 samples because the plan lock answers first for the sample element (the old hook — 12): run it in a worktree, or give the checker a root of its own; the guard of 946 reads a letter's
prose in a heredoc as a wait loop. The panel's «Изоляция» says «Нет» on a server with the wall (`lib/node-state/measure.ts` knows only a container) — with 1.3.47. A session that hung after a build's return takes no task: `close`, a few seconds, `offer`/`task` again.
**WHERE I WORK:** the core's root, branch `main`; worktrees `core-signin`, `core-1345`, `custom-993-10-11` under `data/workshop/`, all free (new work: `git merge --ff-only main` in one first). Files of `WEB4-ITEMS/**` are closed to me by any tool. No `sleep` over a few seconds, no wait loop in the foreground.
**Clues:** a job of ~60 s and more → run_in_background, independent checks side by side (the prebuild in lanes: guards one by one, tests four at a time, a red one again alone — 95 s instead of 280); a letter — by the Write tool into the scratchpad, then a short splice; a path with `[lang]`
goes whole; no recursive grep from the root — `git grep`; the words guard of the template refuses «block» for a section; before a template's release a dry — it regenerates the tree snapshot: commit, dry again; zsh does not split `$R` with spaces into a command. `npm run check:types` before every
build and every release: no prebuild runs it. A Telegram word that arrives MID-TURN is awareness — answer it at the task's end, end turns often, never silent for long (3782). A decision that changes an element's work goes to the element first.
**My own reset:** this letter + `npm run done -- --note`, then `npm run session -- clear --continue`.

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
**4 Dec (912-6, 3717 «какого черта»):** a product he never named rode into a plan from MY reading — a say-back question, never a plan line;
a channel outward is a native element born on a need (3720). He wants the foundation, not tips (3484); a law goes to the node AND the
elements in one step; his scheme said back hop by hop (3488); on the phone he cannot paste into a terminal — a card «Выполнить» (3466).
**15 Dec (1262 «на китайском языке?»):** to him — the thing he sees, yes/no, when, why, ten words each; architecture stays in documents.
He answers a screen fastest as REAL code on the bench («Идеально» in minutes); he thinks in shapes — build exactly that, show two states.
**9 Dec (msg 31):** «Да блядь я не сказал тебе делать я с тобой разговариваю» — while he talks a design over, NO card «беру в работу?» and
no plan to approve: discuss, give my leaning, one question; a card only when he asks for a decision.
**17 Dec 23:09 (2255), THE SAME MISTAKE AGAIN:** «Я просто просил список сюда какой-то ещё дипло делаешь? У нас идёт обсуждение» — he asked
for links (2234) and asked a yes/no (2244); I turned it into a kub97 build + a deploy. In a design talk I START NOTHING (no task, no build,
no deploy) unless his words name the act («запусти», «собери», «выкати»); what exists I send as a link, the rest I answer in the chat.
**16 Dec, the landing day:** he dictated the whole page from the beach at Fañabé, phone only, in a fine mood («Это просто божественно», «ровно такой какой
я её вижу»): what worked was speed, the real scene at once, his points kept as his, one honest truth said in passing. Talk light, send pictures.
**19 Dec, part two of the landing:** «контраст на хуй … поэтому я тебя просил сначала прислать скриншот» (2701): a STILL first, a film only after his «да»; look at contrast before sending (dark translucent cards on a dark panel failed). «Вообще другой принцип моделирования» (2742) and «тут он избыточен, а нужный экран ты так и не создал» (2745): where he drew a mock himself, build HIS screen and never repeat what part one already shows.
**19 Dec 12:19–12:35, «ты врёшь»:** an imitation of what we agreed (SVG pictures for React Flow; my own time-coordinate lines instead of Handle → Handle) is a LIE in his eyes, and he is right. He believed only after evidence in the same message — the source line, the page's own DOM count, a real-mouse video (2781 «Хорошо теперь ты доказал»). Never write «этот экран», «встраиваю» — send the thing.
**21 Dec night (3534–3546):** a design talk of six rounds ended in «Да создавай это» because every answer carried a checked fact (the
router 2/2 on his example, the face on Sonnet, the quiz header opus/max, his own 3488, force 5) and his idea said back in his words; my
one correction (a native has no product quiz) made his version stronger. Two of my lines he answered faster than I sent — read 3538/3539.
**22 Dec 11:08 («Фатальная ошибка», «это что за урод»):** he asked for the FULL mirror of Telegram’s cloud and got one line with a wrong name
— a stand-in again (2363, 19 Dec). When he shows a thing of Telegram, copy it whole, line by line, from its own screenshot, before code.
**Facts:** `claude auth status` → `email` (the agent's own Claude account; on a server each element its own); recall by meaning MIN_SCORE
0.4 (expected 0.451–0.692, unrelated ≤0.348), 0.12–0.19 s per message; working-process laws file = `.claude/modes/work.md` (32 lines);
the store's `forget` door erases a node's messages/bookmarks — never reuse that name.

## Measured — do not measure again (evergreen only)

- Haiku as the secretary, 2026-12-21 (the real task of Roma's run, a stand-in `projects`): it EXECUTES a clear numbered step (a buried
  conditional 0/2 → its own step 7/7) but JUDGES context badly (an «ALWAYS» step fired 3/5 times on messages with no purchase, pulled from
  the talk's history; the kind came as a sentence). Anchoring it to «the words quoted in this run's task» gave 6/6 and 0/6. A run costs
  $0.0035–0.005. Roma 3486: «инструкция в Хайко … минимально … действия … за счёт функции скриптов».

- Google Maps share links (2026-12-21, Roma's two samples; never store his home): `maps.app.goo.gl/…` → ONE 302; a pin → `maps.google.com/?q=<lat>,<lon>`;
  a business card → `?q=<name, address>&ftid=…` with NO coordinates (the page draws them by script — scraping Google is against its terms).
  OSM Nominatim `search?q=Leroy+Merlin+Adeje&format=jsonv2` found it (shop/doityourself, point, address); its policy (operations.osmfoundation.org):
  ≤ 1 req/s, an identifying User-Agent, attribution, cache results. Roma's place flow (3426): a QUESTION, buttons «📍 Да, я ещё здесь» ·
  «🗺 Уже уехал, пришлю метку» · «Не запоминать» (all web_app); the named place beats the track (he may write from a gas station).

- **The official Telegram plugin 0.0.7 drops every button press except its own `perm:` ones** (`~/.claude/plugins/cache/claude-plugins-official/telegram/0.0.7/server.ts:738`), and while an element's session runs only the plugin reads that bot (the kit's `telegram.cjs` `idleTick` yields): an element's button during a live session must be `web_app` or `url`, never a callback. Send/edit/delete from the node work alongside.
- **Models are aliases, never ids** (Roma 3582, 22 Dec: «хард кодом навсегда остался 5.5?»): the core and the template pass only
  `opus|sonnet|haiku` (matter-run MODELS, router-run, routing.json); Claude Code 2.1.354 (installed here 21 Dec 19:44, its CHANGELOG)
  made `opus` = Opus 5.6, `sonnet` = Sonnet 5.6, effort default medium on them; kub97's builder ran claude-opus-5-6 from 22 Dec 00:35,
  the secretary claude-haiku-5-5 (no Haiku 5.6). A process started earlier keeps its old binary (mine: 2.1.353 from 19:35 → Opus 5.5);
  `~/.claude.json` autoUpdates false, 2.1.355 out 22 Dec 05:44 (bug fixes). Read a run's real id in `logs/builds-<id>.jsonl`.
- Claude Code 2.1.353: `--effort` low|medium|high|xhigh|max (its help); the word «ultrathink» typed in a message raises the effort for ONE turn (binary identifiers `ultrathink_effort`, `ultrathinkTypedRaises`, `perTurnEffortActive`; grep the 316 MB binary by `grep -a -b -o` + `dd` at the offset — a regex with leading context runs for minutes). Roma 3239/3241 named it for the router ladder: code → Sonnet → «не уверен» → one Opus max call (answered 3242).
- Claude Code 2.1.353 supports `updatedInput` in PreToolUse hooks (its own help text): a hook may rewrite a tool's input. Telegram facts of 19 Dec: `date_time` `r` live in the client (Bot API 9.5), bold yes, no text colour, a private bot chat prints no sender name, `deleteMessage` < 48 h.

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
