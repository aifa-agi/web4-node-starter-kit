# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session — THE CURRENT ONE (2026-12-20 18:20 UTC: step 993 — the router v3 reviewed, benched and closed; waits Roma on locks and small errands)

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma). MAXIMUM thinking. Voice typos: «Герон»/«геохром» = Геохрон, «Морея» = Marey, «экран» ↔ «кран» (both ways — it broke a search in the replay). THE LAW OF THIS TALK (2255): in a design talk start nothing unless his words name the act; stills first, a film only after his «да» (2701); NEVER an invented interface (3043). 3002: short answers. Never mention Claude accounts or limits. After every reset re-read Claire (`data/services/s1f03/reports/claire-report-ru.md`, `claire-friday-ru.md`, head+end of `claire-mrt-ru.md`).

**DONE 20 Dec (details in git and the files named):**
- Geochron landing live; `Fractera/fractera-geochron` main 3d7d24c (bundle way: s1f03's own key is refused by the connect door). Step 990 released (custom v0.3.312, core 1.3.44, kub97 deployed). Step 992 → custom v0.3.313. 993-1 meter `npm run tokens` + 993-2 code answers → custom v0.3.314 OFFERED to kub97: after its report `npm run template -- taken custom kub97 v0.3.314`, deploy (POST http://localhost:24680/api/node/deploy — localhost, not 127.0.0.1). Baseline `data/node/tokens/kub97-2026-12-20.json`.
- **993-R THE ROUTER — CLOSED AS v3** (Roma 3232 → 3259): `lib/instructions/element-v2/router.md` **1 546 tokens, 4.9 KB** (desks answer · matter · new · build · review · command · ask; the tree; unit/kind/where/when/until; memory facts; `sure` → one Opus max call), `router.schema.json`, `scripts/router-bench.mjs` (headless `claude -p`, only the pack; **29/29 + review cases 15/15 on Sonnet medium**, start ~3 400 vs ~72k; the ladder fired 3× — fixed 0, broke 0). Commits v1 93f0840ba · v2 5c00327cb · v3 **412c29539** (fork `workbench`, verified). Summary + rollback: `new-steps/993/993-R-router-v2-summary.md` (add v3 there when the step goes on). Roma's own description: `data/node/router-bench/roma-3237-router-description.md`.
- The review tools (reusable for the matter/Secretary packs): `scripts/instruction-review.mjs` + `lib/instructions/element-v2/review-kit.md`/`review.schema.json` (old text → ~10 fresh windows cut at headings, «whose rule»; `data/node/instruction-review/2026-12-20T17-57-48-117Z/report-ru.md`: 330 rules — builder 136, code 62, all 57, matter 40, router 24, history 8, secretary 3) · `scripts/router-replay.mjs --element kub97` (his real messages from its journals vs what the old face did: 21 → 12 same, 3 better, 3 unsure, 2 different-sound, 1 search miss; `data/node/router-bench/replay-summary-ru.md`). Evidence rule kept: a candidate goes in only after its bench case FAILS without it (8 hard commands, a tree item, «asked» went in; build status/force/yes and a capability were false alarms; «reminder» taken OUT of the router's commands — a reminder said to an element lives in its own calendar, CLAUDE.md §3).
- The chat superstructures (Roma 3247): `data/node/router-bench/chat-superstructures-ru.md` — 30 in an element's feed (21 by code itself, 9 by a model's command — the matter card by `lib/agent-kit/matter.md` p.4), 10 main-bot only; proof = every Bot API sender mapped.

**DONE — 993-4 THE LOCKS, commit `8563db3fb` (workbench)**, summary `completed-steps/993-4.md`: `npm run check:packs` in prebuild (ceiling 5 120 B · ratchet 4 857 · no history · the receipt `router.receipt.json`: 32/32 incl. 3 hostile + 15/15), restore of `element-v2/` from the release, negative controls 17 + 5. Editing router.md now REQUIRES a full bench of both sets before prebuild passes. Answered 3268–3271: no skills list in an instruction (Claude Code lists them; the router runs with none); skills monitor = my proposal (30 days: custom 18/83 used, native 7/72, core 33/99; `data/node/skill-usage/2026-12-20-ru.md`).
**ROUTER OFF FOR kub97 (22:46 UTC)** — Roma 3299/3300 verbatim: «Это пиздец», «Это не агент это пиздец» + screenshot 3301. `data/services/kub97/router.json` {"on":false} (read per message, no restart). Defects seen live: (1) a single hand sends NOTHING to the feed — the face's rule «one handed matter — one short line naming it» was dropped by me; the executor's answer landed in the matter's chat, not the feed; (2) 41 s silence (Sonnet unsure → Opus) and the node's busy line «агент … уже 23 с» during the hook; (3) the next router answer («Эй ты ещё тут») did not know the hand — recent lines lack the hand. Promised 3302: a line «Передал в дело «…»» with its button at once + the executor's answer in the feed; «печатает…» while routing and no busy line; the router sees what it handed. Re-enable ONLY after a bench proof and Roma's word.
**LIVE PROOF (22:41–22:43 UTC), 993-5-2/5-3 first half:** Roma wrote to «Рома 2» himself (card 32949eb3 then cancelled by him — the old task was cancelled by the person). `data/node/router-live/kub97.jsonl`: msg 113 «привет» → answer by code, 7.4 s, start 3 830 tokens (vs the face's ~72 000); msg 116 → matter, handed to the drawer mxpdvinxf903a71f, Sonnet unsure → Opus 32.6 s, 41 s in all. The face's journal: NO user and NO assistant turn after 22:30; the only model run — the drawer's executor (logs/matters-kub97.jsonl: why words, by router, haiku medium, ok). Watch: the ladder's Opus max costs 30+ s on a vague phrase.
**NOW (22:35 UTC):** the core build DONE (22:13, good; kub97 + s1f03 back); the 986 files restored (stash popped). `data/services/kub97/router.json` {"on":true}; kub97's face closed — the bot asks Roma to turn it on (wake gives no session for a bot face). Router **v4 ed40bf17e** (Roma 3289 projects vs short answers, 3290 design: new = plan/search/purchase/order/text/presentation even with no hand; build = code that runs; answer + https://design.fractera.ai) — 4 847 B (ratchet lowered), 32/32 + 15/15, probe `probe-3289.json` 10/10 (v3 3/10 wrong). Answered 3296. CARD 32949eb3: Roma writes «привет», then «купил уголки и шурупы» to «Рома 2» → check `data/node/router-live/kub97.jsonl` (act=code), the face's journal has no turn for them, the reply carries «🗂 Личный Штаб». Caveat: the FIRST message after turning on comes as the offline-wake text, not a channel envelope → it passes to the face (parse() reads only `<channel>`). Next after the live test: the skill «как использовать дизайн» for the secretary and the builder (template), the 3 probe cases into cases.json (floor 35), then on for every custom element (5-4).
**IN WORK — 993-5 the router into the custom template → «Рома 2» (kub97)** — Roma 3272 verbatim: «Что значит когда он поедет в элемент а почему он до сих пор не едет? Работа разбита на три этапа это оптимизация маршрутизатора, оптимизация секретаря и оптимизация строителя. Если мы закончили первый этап я хочу переключиться на другую задачу но я должен понимать что первый этап закрыт и ты готов её протестировать на Рома два». I owned the stop (3274) and promised: wire → release → kub97 → test on his real messages (desks right? tokens before/after). The template's launch of the router: no tools, no skills (3271); the template's prebuild carries check:packs. The test on kub97 includes «видео для Instagram» end to end — router → new matter → executor → `need` → the core's ladder (3276: the need path ran live once, 1 Dec zkya7 → Exa in 24 s, never from a matter, never for a capability the node lacks). Roma 3275 asked whether the router must search elements: NO by law (an element does not see neighbours; the ladder is the core's) — probe `data/node/router-bench/probe-video.json` 3/3 (video-mine: Sonnet unsure → Opus max right but 76 s, 7 250 out tokens — watch the ladder's latency in the live test).
**WAITS ROMA (start nothing until his words name the act):**
1. 3269: the skills monitor (weekly, no model: calls per skill, dead references, overlapping descriptions → one card «retire / merge / keep»).
2. 3263: propose small errands («купить молоко») as matters or not? (the router proposes now).
3. 3249: a live countdown for builds and matters? (today only the overdue reminder has `tg-time`).
4. Offered next steps: the answers' FORMS by code + an answers bench with negative controls (3248); the tree + Geochron + build review (3245: Geochron not in the registry, build cards' searchability, the per-message hook gives one line not candidates, voice typos); role packs for the matter executor and the Secretary by the same method (993-R Б/Г); wiring into the template (993-5), kub97 before/after (993-7), release (993-8). The 993 docs: `new-steps/993/` (strategy, research with the measured starts, history of the split, methodology, revival plan).
5. Older, still open: card 53b2964c (990 bench «вопрос Секретаря по двум делам?»); I OWE the core's moved line «↪️ … — перенесено» → «⏰ <title> — до <day>»; the core build for Opus high (4222d7351) waits his explicit yes; step 991 Geochron as a preinstalled native (`new-steps/991/991-main.md`); 990-4 moved to the Fractera server (brief sent 3141–3146).

**Clues:** a foreground command over ~2 min is refused — background + END the turn; never edit router.md while a bench or replay runs (they read it per call); commit by explicit paths; `WEB4-ITEMS` closed to me (element journals in ~/.claude/projects are readable by scripts); the 986 files (app/…/architect/geochron/, _list.generated.ts, service-port.i18n.ts, menu-icons.tsx) stay uncommitted and are set aside for every core build; a template release rides his run card with `TEMPLATE_GITHUB_TOKEN="$(gh auth token)"`; push the core only to `workbench`.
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
**19 Dec 12:19–12:35, «ты врёшь»:** an imitation of what we agreed (SVG pictures for React Flow; my own time-coordinate lines instead of Handle → Handle) is a LIE in his eyes, and he is right. He believed only after evidence in the same message — the source line, the page's own DOM count, a real-mouse video (2781 «Хорошо теперь ты доказал»). Never write «этот экран», «встраиваю» — send the thing.
**Facts:** `claude auth status` → `email` (the agent's own Claude account; on a server each element its own); recall by meaning MIN_SCORE
0.4 (expected 0.451–0.692, unrelated ≤0.348), 0.12–0.19 s per message; working-process laws file = `.claude/modes/work.md` (32 lines);
the store's `forget` door erases a node's messages/bookmarks — never reuse that name.

## Measured — do not measure again (evergreen only)

- **The official Telegram plugin 0.0.7 drops every button press except its own `perm:` ones** (`~/.claude/plugins/cache/claude-plugins-official/telegram/0.0.7/server.ts:738`), and while an element's session runs only the plugin reads that bot (the kit's `telegram.cjs` `idleTick` yields): an element's button during a live session must be `web_app` or `url`, never a callback. Send/edit/delete from the node work alongside.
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
