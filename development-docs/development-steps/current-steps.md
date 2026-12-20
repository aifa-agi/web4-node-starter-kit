# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session — THE CURRENT ONE (2026-12-20 ~12:30 UTC: 990 LIVE in the core + kub97, its bench waits; 991 (Geochron built-in) approved, plan written)

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma). MAXIMUM thinking. Voice typos: «Герон»/«геохром» = Геохрон, «Морея» = Marey, «кран» = экран. THE LAW OF THIS TALK (2255): in a design talk start nothing unless his words name the act; stills first, a film only after his «да» (2701); NEVER an invented interface (3043). 3002: short answers. Never mention accounts or tokens. After every reset re-read Claire (`data/services/s1f03/reports/claire-report-ru.md`, `claire-friday-ru.md`, head+end of `claire-mrt-ru.md`).

**DONE today (20 Dec):**
- Geochron landing LIVE here (s1f03 fb5ef6e + ff84b25 CONFIG link off → «… | Геохрон», Roma's icon); pushed to `Fractera/fractera-geochron` main **3d7d24c** (one commit on 512db31) by the owner's gh key from a workshop clone (bundle from s1f03); s1f03 has its OWN GitHub key (…FkwO, till 12-27) but the connect door refuses its two-branch shape (`rejected`) → next pushes the same bundle way. The node's SHARED GitHub key is rejected by GitHub (not replaced — a Fractera-writer key is refused as the node's key by design).
- One server message 3100 (Roma forwards): Geochron on geochron.fractera.ai, projects pulls d64508e, a «Геохрон» header button on fractera.ai/projects/design — the server's headers are NOT in the repos (projects /api/shell ≠ fractera-projects; fractera.ai+design share catalog menus) → the server adds them.
- **Step 990 (Roma 3111 «прекрасно интерфейс. Переделывай»; plan new-steps/990/990-main.md):** core 755880f74 (990-1 one wide button per matter `?review=<id>`; 990-3 `reminder-follow.settle` + notice door `{from, settle}`), template workshop 4a30abb + 7a388e7 (990-2 closeFile, tg/api/next close+review→settleCore, review.client.tsx Закрыть/Отложить + TgMatterSheet 1д·2д·3д·неделя·месяц at 10:00, web_app_close). **Released by Roma's press (card 5f5915ce): custom v0.3.312, pinned d2197474a, core BUILT 12:09 (release 1.3.44)**; kub97 took it 3aac289 (taken 0ad2fa956, workbench pushed), **deployed 12:16**.

**IN FLIGHT:**
1. **990 bench — card 53b2964c waits Roma's answer:** «Прислать сейчас в «Рома 2» вопрос Секретаря по двум твоим открытым делам?». On «да»: ask kub97's agent (`npm run task -- kub97 "Working process: … npm run projects -- ask '<q>' --file <id> --file <id>"`) for two of his real open matters → he taps: one wide button → the chat with Закрыть/Отложить → the card rewritten. UNVERIFIED: does `?review=` survive Telegram's web_app open; the moved line is «↪️ «…» — перенесено» (still 4 promised «⏰ … — до пятницы» — told him, to do next: the element's peek answer could carry the new day).
2. **990-4 MOVED to the Fractera server (Roma 3136: «Этот экран должен построить сам сервер Фрактера»):** kub97's build stopped 12:51 (pid 60173 gone, nothing merged or pushed), task cancelled; the brief `new-steps/990/990-4-landing-review-brief.md` + the four stills sent to Roma (3141–3146) for the server's projects builder. I OWE: the core's moved line «↪️ … — перенесено» → «⏰ <title> — до <day>» (still 4), so the landing promises nothing extra.
2b. **Step 992 (Roma 3153, 3168, card 5dd95b87):** RELEASED custom v0.3.313 (4d66c27, pinned 7614f64e4): proactivity skill — a chat question about old matters → the Secretary's `ask` card; voice lines; Secretary 📅. Offered to kub97 13:47 (after its report: `npm run template -- taken custom kub97 v0.3.313`, deploy kub97, then PROVE: his question in its chat → a card from «📅 Секретарь»; the label «🗂 Личный Штаб» on a plain reply). Core: voices hq default (50ff0038b) + 📅 with legacy 🗂 alias (e2f0224ea) — hook scripts, live with no build; builds Opus HIGH by default, the person's own effort wins (4222d7351, matter-run.cjs → bundled by app/api/agents/matter → NEEDS A CORE BUILD, ask his yes after kub97's take). The template's own copy of that rule (hand.mjs, routing.json, CLAUDE.md via the instruction source) 0e6b66c — waits for the next custom release v0.3.314. LESSON: a shared skill's source is `lib/instructions/skills/…/SKILL.src.md` (@C lines) — edit there, then `npm run instruction:element -- templates --only custom`; an edit in the workshop alone is overwritten. Roles decided and kept in the deep memory (3167): 🗂 Личный Штаб = the router (Sonnet), 📁 matters, 📅 Секретарь (Haiku), 🛠 Строитель (Opus high). Root vs Рома 2 answered (3158, 3160): archive fractera-root-starter, never delete; 991-6 (HQ on the core's subscription behind the wall) planned.
2c. **Step 993 — THE STRATEGY (Roma 3184: «самая важная часть всей архитектуры Fractera»; scope ONLY the custom template, 3186–3187):** `new-steps/993/993-strategy-economic-routing.md` (efcc8d3ef), sent 3189–3190; the research before it `993-research-router-tokens.md`. MEASURED (Claude Code 2.1.353, Haiku probes in the scratchpad): native CC empty folder 23 493; own prompt no tools 642; default prompt no tools 3 858 → CC prompt ~3.2k, built-in tools ~19.6k (Skill ~7.6k), 83 skills listing ~2k (CC truncates), face prompt file kub97.md ~14.5k (build laws 29.8 KB inside), element CLAUDE.md ~15.8k; face first call ~72k; matter runs ~55–57k even on Haiku; Secretary 10:00 ~58k; builder ~57k (builds 4–38M reads). Cause: `agentArgs` one start for all roles (968-C1), 910-2 one session, 970 router as text, 700-4 no compaction, `task` pastes core work into the face. PLAN 993-1 meter (`npm run tokens`) · 993-2 code answers «старые/просрочено/на сегодня» + human card · 993-3 role packs for executors/Secretary · 993-4 guard С1–С4 with a negative control · 993-5 light router (`--system-prompt-file`, `--tools ""`, `--json-schema`; probe Telegram intake by code vs plugin first) · 993-6 builder-only for build work · 993-7 bench kub97 before/after · 993-8 Fractera release. Proposed to start 993-1+993-2 — WAITS his word (design talk law). Core build for Opus high (4222d7351) still waits his yes.
2d. **993-1 + 993-2 CODED (Roma «Го» 3196):** core a6c1ac6a8 — `npm run tokens -- <el> [--since] [--journals] [--json] [--save]` (`lib/node/tokens.cjs`, reads logs/turns|matters|builds + Claude transcripts by role, numbers only; test 3/3), turn-usage.cjs: a Telegram message (`isMeta` + `origin.kind: channel`) begins a turn, records `start` and `trigger` (test 5/5 with the negative control of the 13:57 merge). BASELINE saved `data/node/tokens/kub97-2026-12-20.json` (since 16.12: face transcripts 264M read, start avg 69k; builder 88M, start 58k; matters 56k; Secretary 58k). Core 409719648 — inline voice «📅 Секретарь: …» = one label (voice test 15/15). Template 8a589ae + b521aca — `lib/projects/args.mjs` (VALUE_FLAGS with `--file`), `askPlan` (dropped with why), `askQuestion` by count; ask test 7/7. RELEASED custom v0.3.314 (pin 277756688), offered to kub97 (11 paths) → after its report: `npm run template -- taken custom kub97 v0.3.314`, deploy kub97 (POST http://localhost:24680/api/node/deploy — LOCALHOST, not 127.0.0.1), then ask Roma to ask «есть старые дела?» again. LESSON: a template release with a new file stops once on the tree snapshot — commit `tree-manifest.json` and run again. Core build for Opus high (4222d7351) still waits his yes.
2e. **993-9 proposed (Roma 3205 «раздули инструкции до размера космоса»; my answer 3206):** the instruction diet — measured: the face re-read its ~72k fixed part on each of 86 calls ≈ 6.2M of 13.2M today (~47 %), ~25 % since 16.12 for face and builder. Shape: a 1–2 page constitution, situational rules → skills on demand, guarded rules → one line, history → git, a size guard in the template prebuild. Sections 1–10 of the element instruction are sealed → waits his «режем?». Also done 15:33: the stale 13:57 card (notice 779b1e06) marked seen — it stops following the talk.
2f. **993-R — the revival plan (Roma 3216: «начать сбоку… потом мигрировать… сплит-тестирование нам понадобится»):** `new-steps/993/993-revival-plan.md` (d1217a1bb), sent 3217–3218. Phases: А inventory (every rule: who needs it, kind) + 30–40 real cases (Roma edits expectations) · Б `lib/instructions/element-v2/` constitution ~1.5k + role packs (router ~2k, matter ~3k, secretary ~1.5k, builder) + situational → skills + history → DECISIONS.md · В guards (budget, history lint, ratchet, role allow-list, negative controls) · Г split test old vs new (skill-creator method, our own harness, price asked first) · Д move: kub97 by flag a week → template release → servers. Research files: `993-history-of-the-split.md` (910-2 on 04.12 merged the light work.md 2.7 KB session into the builder's; 968/970/983/989 roles each inherit the whole face prompt; CLAUDE.md +51 % in 3 weeks; the router needs ~1/10; history 10–17 %, verbatim repeats few). My own core CLAUDE.md: same disease (66.8 KB, 37 dates, 111 quotes) — a second step after the custom one, only on his word. WAITS «начинаю с фазы А?».
2g. **993 methodology (Roma 3223 «ты поддакиваешь… нужна методология, ищи»; 3228 the router's starting question):** primary sources found by a7v66 (Exa; `data/services/a7v66/reports/research-3223-2026-12-20.md`; its old conversation hit Claude's «continue on a new account?» — I never press account dialogs: closed it and started its conversation fresh). Doc `new-steps/993/993-methodology-from-primary-sources.md` (ce35991ea, cbf4090d0), sent 3230–3231: Anthropic workflows (routing, orchestrator-workers), context engineering, LangChain write/select/compress/isolate, OpenAI handoffs (the executor owns the final answer), Cursor rule types Always/Auto Attached/Agent Requested/Manual = our line labels, Copilot applyTo, Claude Code skills/subagents, Semantic Router (L0 by vectors with thresholds), RouteLLM, Anthropic multi-agent 4×/15× tokens warning, promptfoo cases+assertions, DSPy metric+held-out. The router's starting question = retrieve-then-verify: code picks candidates → confident: straight into the matter, its executor checks «mine?» and bounces back if not → unsure: one light router call. The «instruction workbench» tool = inventory · packs+budgets · cases · runs · meter. Waits Roma's next word.
3. **Step 991 — Roma's «Да» (3123): Geochron a preinstalled native (`kind: core`), installed by itself, its agent on the core's subscription. PLAN new-steps/991/991-main.md — read it first** (measured facts, substeps 991-1…5, the open question: node-records merge vs the «built-in yields to a born one» filter). Kept in the deep memory (his rule: every native — Geochron, the coming «Озвучивание» and «Email-уведомления» — on the core's subscription); `npm run remind` did not find it yet at 12:23 — check again.
4. Offered, not ordered (3062→3045): the line «Агент завершил работу…» vanishes when the core turned the agent off; a closed terminal-question card says «✅ Решено».

**Clues:** a foreground command over ~2 min is refused — background + END the turn; commit by explicit paths; `WEB4-ITEMS` closed to me; the 986 files (app/…/architect/geochron/, _list.generated.ts, service-port.i18n.ts, menu-icons.tsx) stay uncommitted in the tree and are set aside for every core build (pattern logs/990-release-template-and-core-build.sh); a template release on this node rides his run card with `TEMPLATE_GITHUB_TOKEN="$(gh auth token)"`; push the core only to `workbench`.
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
