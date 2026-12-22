# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session — THE CURRENT ONE (2026-12-22 14:38 UTC/Canary: my own reset at 57 %; two plans are being written; the 5-hour limit 77 %)

**Bot:** @Fractera_build_mc47x_bot, chat 9296863226 (Roma). «Герон»/«геохром» = Геохрон, «экран» ↔ «кран». **OUR TERMS ONLY:**
маршрутизатор · строитель · секретарь · дело · Личный Штаб; his matters live in kub97 = «Рома 2».
**HIS STANDING WORD, 3607:** «Ты у меня не спрашивай что тебе начать а просто делай и показывай работу … сегодня у нас должен быть сильно обновлённый
проект полностью закончена интеграция Telegram мини приложение, проектов Геохрон …». The list, 3528: mirrors → the problems → Geochron + mail (994).
**3625 (12:53):** the subscription is his to switch, no moral about it (switched 13:21; the 5-hour limit 60 % at 14:18, reset 18:20; the week 8 %, reset Thu 24 Dec 20:00). **3638 (13:39):** «…не хочу чтобы
простаивало хоть что-то …» → 3639 → **3641 «Да»**: the mail and the starters' updates (876). Then his own words changed the first — below.

**HIS WORDS AWAITED (one yes each; nothing is built before it):**
**A. THE PLAN GATE IS BUILT AND ON (999, core 67c185627, `completed-steps/999.md`), confirmed to him in 3670.** Both agents write «a plan, no code» since 14:21 / 14:23 (`npm run plan`; supervised, 3 cycles each):
**Geochron** — THE ENGINE ONLY (3675, agreed in 3676: «движок + landing без какого-либо интерфейса … эти экраны работают на стороне личного штаба»): the doors `areas` · the map's picture · `place` · `road`; the seven screens are the CABIN's — a second plan, mine, for
the custom template, after the engine's (the end of `996-….md`); materials `data/services/s1f03/996-maps/agreed/`. **His papers say the old role — 3677, the checklist of seven points with my checks at the end of `996-….md` (3678):** points 1–3 sent 14:33 (no code), 4–6 are drafts in his `999-role/` →
to Roma before anything is published; my point 7: the core's side done, the custom template's words ride in v0.3.324; **kub97** — the living
artifact, nine points, `data/services/kub97/998-artifact/agreed.md`. WHEN A PLAN COMES (⟦node · supervision-done⟧ → `npm run state -- <id>`): assess it myself by the skill's step 3 (possible HERE: an Intel Mac has no ready OSRM; every screen
inside; nothing added; the price) → `npm run plan -- assess` → to him ONE screen each: what he opens, presses, gets · what may fail · the price → his «да» → `plan -- approve <id> --said "…"` → `npm run task`. The rollback of Geochron:
answered «no» (the door serves every map screen; what the plan does not use is cut). **He talks to Geochron himself since 14:16** (t.me/geohron_6efd_bot), 3669: «я сам не очень понимаю что он должен построить» → 3673, in plain words.
Its bot offered him the withdrawn Google picture at 14:17 — told Geochron in the plan's task to take the question back: CHECK it did. **A decision that changes an element's work goes to the element first.**
**FALSE ALARMS until the next core build:** `⟦node · not-started⟧` for an element that works — the live bridge reads only the last 4 MB of its journal and does not know a message handed to a running turn (fixed and tested in
`journal-since.cjs`, 17+ checks, rides in the build). Before resending anything: `npm run session -- tail <id>`. At 14:36 Geochron had the plan's task (14:19) and its role (14:28); the task about its papers was still waiting for its turn's end.
**THE LIMIT:** 53 % at 14:05 → 77 % at 14:35, reset 18:20 — take and assess the two plans, answer him, keep my own turns few; the big work (876, the listener, the cabin's screens) after the reset.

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
**3. THE LISTENER (993-10 item 11):** the core half is committed (see git log), benched on Haiku; **the template half is designed to the function in `new-steps/993/993-10.md`,
«Item 11 — the design»** — five places, its tests; code it in the worktree `data/workshop/custom-993-10-11` (branch w-993-10-11), it rides v0.3.324 with the map's window.
**4. ONE CORE BUILD FOR ALL OF IT, his «yes» first** («Ухожу на сборку, 10–20 минут — можно?»): the live cloud (b06978c53), the windows (da2bc2de8, 8573cc8d2), the notice id,
the listener, `permit show` (below). Never while his command runs; Geochron told. **It must not carry step 986 unseen:** `architect/geochron/`, the registry entry,
menu icon, i18n and `_list.generated.ts` (uncommitted since 21 Dec) go with Geochron's activation.
**5. GEOCHRON (s1f03):** 996-1 accepted (206db10), not deployed; it now writes the map proposal (996-2) and the landing section's MOCK. **Roma's decision waits with
its mock:** the public address search is forbidden to platforms by its own policy → ships OFF, on this node by his informed word; my leaning — our own search over the
Canaries' extract (996's file). It asks permissions: a call I cannot see whole is denied WITH the way that needs none.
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
