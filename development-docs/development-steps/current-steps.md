# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session — THE CURRENT ONE (2026-12-22 15:45 UTC/Canary: my own reset; GEOCHRON BUILDS PART 1 OF THE MAPS, the maps screen is with Roma on a card)

**Bot:** @Fractera_build_mc47x_bot, chat 9296863226 (Roma). «Герон»/«геохром» = Геохрон, «экран» ↔ «кран». **OUR TERMS ONLY:**
маршрутизатор · строитель · секретарь · дело · Личный Штаб; his matters live in kub97 = «Рома 2».
**HIS STANDING WORD, 3607:** «Ты у меня не спрашивай что тебе начать а просто делай и показывай работу … сегодня у нас должен быть сильно обновлённый
проект полностью закончена интеграция Telegram мини приложение, проектов Геохрон …». The list, 3528: mirrors → the problems → Geochron + mail (994).
**3625:** the subscription is his to switch, no moral about it (the account is `pro`). Limit 40 % at 15:35 (26 % at 15:20), reset 19:50; the week 5 %, reset Fri 25 Dec 11:00. What eats it is the size of the windows read again at every
call: few calls, a fresh session for each big part. Waking kub97 (497 thousand, cold) costs about 5 %.

**DO FIRST:** 1) the native v0.1.110 is DRY GREEN (15:43, its snapshot 297da9d); the release is his press, one card, after part 1 is proven live.
2) His answer to the card 410ef8ea (the screen «Карты») wakes me by itself. 3) Geochron's permission calls: one I cannot read whole is denied WITH the way
(done 15:36: a short Bash for cp/mkdir, code files by the Write tool); its downloads of Protomaps (go-pmtiles 1.31.2, basemaps-assets, @protomaps/basemaps) are allowed, they are in the plan.

**A0. PART 1 CAME AT 15:48** (964c807, 4b945a5, 7d53269, f2e8de4, 3522b22; prebuild and types RC=0), held against the plan: the six calls, nothing dropped or added; its agent is closed, the deploy
began 15:51 (`npm ci` + build, the server stands until it ends; old builtAt 13:54:03). The live check: `logs/999/doors.mjs` (contract · ask · get) and `logs/999/maps.mjs` (needs `ML_DIST`, MapLibre 6.23.1 unpacked
from the local npm cache in the scratchpad `ml/x/package/dist`). **HIS CASE, 3717:** «если человек живёт работает в двух разных регионах Лондон и Тенерифе ваше решение позволяет их создать?» — answered in 3718: yes,
two rows in «Мои карты», nothing to change, a flight is a matter of its own; PROMISED: part 1 is checked on BOTH areas at once and shown to him.
**A. The order of part 1**, on his «Ок» of 15:20, the plan approved until 23 Dec 15:21, the task `data/services/s1f03/999-maps/task-part-1.txt` (the doors of the areas, `no-area`, «ready», the picture; 330 thousand tokens).
**When its report comes:** hold it against the plan (nothing dropped, nothing added, the price) → deploy (it carries the code of v0.1.109 too) → live: order Tenerife, the percent moves, the picture of Adeje with zero requests outside, NEGATIVE `no-area` → the picture to him → the
cabin's screen → part 2 (the road) — PROMISED to him in 3706: on high, `npm run session -- model opus s1f03 --effort high` (every new start of an element's agent begins with medium; today's turns were all Opus 5.6, `logs/turns-s1f03.jsonl`).
The plan: 260 calls, 950 thousand tokens by its estimate: 1) areas and the picture (330) · 2) the road · 3) the search · 4) texts. The core's half is BUILT: `busy.json` (762181b54, `lib/node/element-busy.cjs`). Before the release: Linux; the passport `auto`, wake on a call.
**A1. 999-3, ONE RIGHT INSTRUCTION (Roma 3683), the second pass of the natives' common part — WRITTEN** (core 4a673fbc1, native workshop 4885329): a shared skill may belong to one kind of element (`only: "custom"` in `skill-classes.json`), seven left the native template (proactivity, own-agents,
content-factory, shape-the-need, fractera-vs-anthropic, automate-a-case, helpful-links); the native lines ask first whose a wish is, keep nothing about people unless §11 names it, the clock holds its own jobs; `serve-callers`: a hand acts only on the person's yes; the custom text is the same
byte for byte. The core's menu shows «Product design» to custom elements only (de8f8b17a, with the next core build; tell him then). v0.1.110: his press, one card, AFTER part 1; with it ride the button «Update» (native b083e2f, custom d11bc9c) and 799a4c5; Geochron merges it by its own hand, then
the five questions once more. The other natives get the text only after each one's §11 names its screens and what it keeps (auth, CONFIG, the marketplace client, the stores). Learned: `.claude/modes/build.md` enters a session only at its START — after a template's release close the element's session.
Old for people yet: the README on GitHub and the landing — drafts in `data/services/s1f03/999-role/`, shown after the maps, published by his word.
**A2. THE CABIN'S FIRST SCREEN, HIS WORDS 15:28 (3703):** «…мы сначала должны сделать интерфейс настройку для загрузки карты потом подумать как обновить инструкцию чтобы в том числе отвечать пользователю требованием установить нужные карты почему мы карты не устанавливаем автоматически?
Потому что пользователю нужно сказать чтобы он выбирал минимально достаточный размер карт … я живу на Канарах и ты мне предложил Канары а я никогда не выезжаю за пределы тенерифе согласен?» → five stills sent 15:41 (3707–3712; `logs/996/stills-maps/`, the source of the drawing
`mock.client.tsx.txt` beside them; the workshop is clean): the row «Карты» in the settings · the rule first, then the field and «Район вокруг меня» · the choice by weight, the small one chosen · the percent · my maps. The card 410ef8ea asks «строим таким?». His «да» → the screen's code = part 1 of
the cabin's plan (≈ 100 calls, the end of `996-….md`), against the engine's `areas`. The agent's words when a road is asked and no area is loaded went with the stills: never installs by itself, offers the smallest that is enough, a button to this screen. 63 MB for Tenerife is measured, 175 for all
the Canaries is my estimate. Next to show, one question: the tile «Геохрон» → «Карта дня»; the find: a next step has EITHER a time OR a place, the day's map needs both. A trap of the stills: `next dev` breaks its CSS after a hot reload → kill it, remove its dist, start again.
**B1. KUB97'S PLAN CAME (its f6fdd63), assessed `yes` 15:13, not shown yet** — a living layer over the old artifacts, four parts, part 1 ≈ 140 calls. Show it after the maps, one screen, with my two additions: the field takes TYPED words too; the move into the
template costs apart. Its short form: `npm run state -- kub97`.
**B2. THE OPENAI KEY WORKS AGAIN** (he saved it at 14:42; proven: my transcription and the door `/api/transcribe?item=kub97` → 200). kub97 does not know yet: say it in the same message as his «да» to its plan, never a turn of its own.
**The rule of the plan gate** — `completed-steps/999.md`, skill `supervise-element`. **FALSE ALARMS until the next core build:** `⟦node · not-started⟧` for an element that works (fixed in `journal-since.cjs`, rides in the build): `npm run session -- tail <id>` first.
**A decision that changes an element's work goes to the element first.** A markdown table with the word «find» after a bar in a Bash heredoc is refused as a scan — use Edit.

**B. THE MAIL (3645 «Стой почта пусть живёт внутри личного штаба», 3647 «…достаточно простого MCP и собственного конвейера разбора … Зачем … поднимать лишние сервера»)** — no element «Почта», none was born;
`task-mail.md` is stale. HE IS RIGHT, read 13:58: Claude's own Gmail connector searches, reads, drafts, sends, replies (support.claude.com/en/articles/10166901); connected once in claude.ai it reaches Claude Code
by itself, `claude -p` too (code.claude.com/docs/en/mcp; not with CLAUDE_CODE_OAUTH_TOKEN). In the custom template, off until connected: the clock wakes a cheap run → new letters → a matter or the shadow; sending
only by his press — the reading run has no send in its tools (in auto mode the connector may send unasked). To change: `lib/agent-kit/secretary-launch.cjs:59` (`--strict-mcp-config` hides it);
`disableClaudeAiConnectors: true` for every other agent of this account. Asked in 3648: his main Gmail or a separate one.
**C.** 3615: «Рома 2» back to Sonnet medium?
**876 NOT TOUCHED YET** (his «Да» stands; mine to do when he is quiet): the store speaks v1.7, so 876-1 writes **v1.8** — each item of `orders` gains `type` (the passport's `elementType`, never typed), `requires`
(its `calls`), `latest { tag, commit, sha256, bytes, at, notes }`; `archive` takes an optional `tag` of a validated version. The merge without history: a commit of the kept base tree, ours over it, theirs over
it, `git merge` in a temporary worktree (git here 2.37: no `merge-tree --write-tree`), the tree committed on main. The store's half — a letter to fractera.ai's agent.

**1. THE RELEASE IS OUT AND LIVE ON kub97** (builtAt 14:03:14): custom v0.3.323 = 22eac24, native v0.1.108 = 7caf4d7; `/ru/tg` loads 444 KB in 22 scripts (was 873 in 25); `logs/993-13/overview-live-main.cjs kub97` → 10 =
1 · 1 · 7 · 1. Left to see live, on his next question to «Рома 2»: `watch-live.mjs`, a secretary run with no `projects brief`/`chat load` (item 8), a time ahead → «set by code» (item 7), the question in the matter's chat.
**2. 11-4 DONE ON THE BENCH** (20/20, `logs/993-11-4/bench.mjs`, shots there; shown 3632–3636): template 11cac8c, eab2d4a, c11d93e, 0ad2ea9; core 3b2ff0cd2 (the notice id
goes back). The bench caught what tests did not: `ensureChatTables` ran many statements through a one-statement executor (a local file with no data element).
The summaries 11-4 and 11-5 are written when live.
**3. THE LISTENER (993-10 item 11): BOTH HALVES CODED** — the core's (git log), the template's c7adb32 in the worktree `data/workshop/custom-993-10-11` (branch w-993-10-11), 28 test files green; it rides
v0.3.324 with the map's window, live after that release and the core build. What differs from the design, what was found and what is open — `new-steps/993/993-10.md`, the end of «Item 11».
**4. ONE CORE BUILD FOR ALL OF IT, his «yes» first** («Ухожу на сборку, 10–20 минут — можно?»): the live cloud (b06978c53), the windows (da2bc2de8, 8573cc8d2), the notice id,
the listener, `permit show` (below), the two repairs of the not-started check (6e70e541a, 4342bdde8). Never while his command runs; Geochron told. **It must not carry step 986 unseen:** `architect/geochron/`, the registry entry,
menu icon, i18n and `_list.generated.ts` (uncommitted since 21 Dec) go with Geochron's activation.
**5. GEOCHRON (s1f03), what is live:** the door `place` (206db10, ac33d84; `node logs/996/live-door.mjs` 5/5): a link with a point works, the public word search ships OFF by its own policy and stays off. The area of the map is the
PERSON's choice (3666, never «the Canaries»). It asks permissions: a call I cannot see whole is denied WITH the way that needs none.
**Defects of ours, queue:** the boundary guard reads a file's prose as an access (`current-step.md` naming a core file) and `new URL('..', import.meta.url)` in a heredoc
as a path — loosening a guard is Roma's word, ask in one line; `npm run permit` shows 300–1500 characters of a call — `permit show <token>`.
**6. 11-6** (photo and PDF) — his live check after the release; the old card 13a3ce34 he cancelled himself at 13:38. **7. 997** — his thought, a talk: START NOTHING. **8.** 3615
unanswered: «Рома 2» back to Sonnet medium?
**Clues:** a job of ~60 s and more → run_in_background; no waiting loops, no foreground ≥ 85 s; a letter in python or the Write tool; `cd` into a workshop only in a subshell;
a path with `[lang]` goes whole; no recursive grep from the root nor over a workshop — `git -C <it> grep`; the words guard of the template refuses «block» for a section;
after a new template file: `build:parts-map`, then a dry — it regenerates the tree snapshot: commit, dry again. The probe: `(cd data/workshop/fractera-custom-item-starter
&& NEXT_DIST_DIR=.next-probe npx next build)` (1 min), `git checkout -- tsconfig.json`, then seed + serve as `logs/993-11-4/bench.mjs` says; remove `.next-probe`, `data/app.db`
after it. A Telegram word that arrives MID-TURN is awareness — answer it at the task's end, and end turns often.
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
