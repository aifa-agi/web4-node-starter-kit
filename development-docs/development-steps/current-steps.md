# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session (2026-12-17 03:50 UTC: 983-2 and 983-3 committed and proven on the template, 983-4: the runner has its two lanes, the bridge is next)

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma, the owner). He changes the Claude account by /login — never comment. Work at MAXIMUM thinking (Opus, max): this step changes how every agent of the node starts.

**THE LIMIT (03:28 UTC): five hours 92 % (reset 06:50 UTC), the week 94 % (reset 21 Dec 21:00); an hour of this work cost about 8 % of the week.** Files in pieces, long outputs into a log, a clean window early — a full one is paid again on every turn. Said to him in the morning message.

**NOW — 983, the builder beside the chat.** His go: 2007, 02:24 «Зафиксируй план сбрасывай контекст ещё раз проверь детальный план и запускаю разработку». The plan: `new-steps/983/983-main.md` + `983-1…9.md`; the talk with his
words: `pre-steps/2026-12-17-983-parallel-matters-and-a-builder.md`. His shape (§1) did not change.
- **Done:** 983-1 — `c52c8821e` (its server half unproven). 983-2 + 983-3 — the commit before this letter's: `lib/agent-kit/builder-act.mjs` (the program run AS the element: take, status, drop, ready, land, sweep), `builder-copy.mjs`, `builder-merge.mjs`, the core's side `builder.cjs`
  (`act`) and `builder-check.cjs` (`createChecker`), `npm run builder`, `npm run test:builder` (26 tests, in the prebuild). The bench on the real template — `logs/983/bench-copy.result`. Negatives of the merge — `logs/983/neg-merge.log` (4 of 10 read, all red; read the rest). The
  template's line `ELEMENT_COPY` is committed in the workshop only (`7125aa7`, not pushed).
- **983-4, in code and the old 17 tests green:** `createRunner` in `matter-run.cjs` has lanes, `prepare`/`after`, `stop`, `waiting` with one timer, memory and the limit (983-8's half), `restart` with the kept task. **NEXT ACTION, in this order:**
  1. tests of the new runner in `matter-run.test.mjs`: a build and a matter at once, the second build waits, `prepare` fails → said and the next starts, stop in each phase, hold 84/85/95/98 %, a renewed window, no record, `force`, memory then `freed`, a cut by the limit, a restart before the conversation began.
  2. `lib/agent-kit/builder.md` (the laws, twin of `matter.md`): one build · read its file first · work only in this folder, commit on its branch, never `git switch`/`stash` · the person's things (`projects`, `chat`, `memory`, `calendar`) by `npm --prefix <main> run …` · steps written as they happen · the settings files are live: edit,
     never `git add` · look with your own eyes at YOUR port (`next dev -p $FRACTERA_BUILD_PORT`) · the end is `npm run builder -- merge`, its red lines are the next thing to fix · one answer with the screenshot · never a deploy, never another build.
  3. the bridge's master: `matterLaunch` (~line 550) → one launch for both lanes: cwd `ctx.copy`, unit `build`, walledLaunch gains `--in .builder` (after `--unit`), KEEP_ENV gains FRACTERA_BUILD_PORT, FRACTERA_RUN_ROLE (build · matter · chat) and the two BASH_* of `BUILD_ENV`, `markOwnHome` and `resume.conversationFile` by the copy's folder; a second runner
     `lane: 'build'` (`prepare` = `act take` + a free port from the end of `blockPorts()`, its `note`: the copy, the main folder, the port, `left`, `conflict`; `after` = `act sweep`); `freed()` of both on every end; the checker (`deploying` = deploy-lock + preview-lock, `landed` = `scripts/element-github-push.mjs`). `mount.cjs`: `__web4AgentBuild`, the restart of
     `builds.json`. Then `npm run agent-kit:update` for the 13 groups.
  4. the door `app/api/agents/build/route.ts` (start · words · stop · go · merge — only the build that runs; GET — status), `ELEMENT_DOORS`, the guard `node-key-split.test.mjs`.
  5. the bench with the real `claude` on the stand-in API: a build that changes a file and merges while a matter answers.
- Then 983-6, the code of 5 and the template's part (`lib/matters/builder.mjs`, `npm run builder -- merge`, `projects -- build`). **Traps found:** the template's `eyes`, `rea`, `study`, `ledger` count folders up to the node — one more in the copy, and `eyes` by its door would show the LIVE page as the copy's; behind the wall the hook relay runs hooks with the
  core's environment — the run's role must travel in the request; an element's PREVIEW server starts a second clock today (one line: `ELEMENT_COPY: '1'` in `previewEnv` of `scripts/element-preview.mjs`, works with the template's line). One commit per substep, the core's prebuild in the background before each (`npm run prebuild > logs/983/…log 2>&1; echo RC=$?`, ~7 min).
- **The bench is free of the limit:** `logs/983/fake-api.mjs <port> <script.mjs> <log>` — a local stand-in of the Messages API; the real `claude -p` runs against it with `ANTHROPIC_BASE_URL`, `ANTHROPIC_API_KEY=sk-ant-fake`, a scratch
  `CLAUDE_CONFIG_DIR` holding `.claude.json` `{"hasCompletedOnboarding":true}`. Examples beside it: `p5.sh` (hooks, refusals, leftovers), `bench-pty.mjs` (the runner on a terminal). A script must count tool results in `messages` — the last message
  may be a node's note, not the result (✗ an endless loop). CLAUDE.md is not read under `/private/tmp` — put such a probe under the core's `logs/`.
- **What he agreed to (2004, 2005, 2006):** chat + ONE build + ONE matter at once, each with its own memory; the builder in its own copy of the code, merged by the node after the checks; one build per element; «сделай кнопку» → «передал строителю»;
  progress as a card; near the limit the build waits first, the matter second, the chat last. Several matters at once — «немножко позже», not now.
- **THE NIGHT (2009, 02:32):** «Дальше продолжай без остановки я ухожу спать нечего меня не спрашивай». No Telegram message and no card until he writes or the morning (~08:00 on his clock); `npm run wake` makes an element's bot ask him — at
  night only `npm run task`. What waits for his own yes is prepared and left: the core build, the 1.3.44 release, the law's sentence (983-5), the card's mock (983-7), a Linux image for colima (this Mac has colima and lima, no image: with one,
  983-1 is proven with a real systemd, no server needed — name its size and source when asking).
- **In the morning ONE message:** what is done and proven, what waits, one card — the next card after his answer.
- **Each core build needs his separate yes.** Code and benches first, ONE build at 983-9.

**1.3.44 — HELD by his word** (1993, 02:10: «Обновление 1.3.44 выпустим чуть позже»). What made it unsafe (F1: on a server a matter's run stopped the chat) is fixed in code since `c52c8821e` — in no build and no release yet. If he says
«выпускай»: the release must hold that commit (after a core build here with his yes). Ready: `RELEASE.json`, `logs/982-release-1344.sh` (`--check` was green on 5da19c93; its version checks and notes must follow the new commits). I had told him
«чат и дело уже идут одновременно» — true on this computer only; corrected in 2010. Before a server press — the walled-bot gate (memory). After the release — tell tinhp «update now» (its 9 matters wait).

**982 — in code and proven here, waits for the release and a server:** a turned-off element shows its pages from nginx (805e8a969; 17/17 in a real nginx); the case matrix and the server's checks — `pre-steps/2026-12-17-982-off-element-static-pages.md`.
The elements' return after a core build — fixed (afe0dbd25). The folder that grew during that build lies beside the core: `../web4-node-starter-kit-WEB4-ITEMS-made-during-build-1797472748685` (not opened; delete only on his word).

**«Рома 2» (kub97) STAYS for now** (1997: «Удали немножко позже пока давай обсудим возможно нам ещё придётся сделать некоторые разработку здесь») — it is 983's bench. Deletion (1991) only on his new word, by his window `--check delete:kub97`; then memory
`personal-hq-is-roma-2`. Its landing lives on projects.fractera.ai, led by the Fractera server (980 is done here; README of fractera-projects still links kub97 twice — their server changes it, told him in 1992). Its agent is off; `npm run task` turns it on.

**Open, not now:** 981's proof — his next /login gives one card, one press (the code is live since the 01:55 build) · his edits to the 15 voice texts (1749) → 17 covers · 970-5…7 (970-8 is now part of 983) · 977/982 summaries after their live proofs · the Mini App's languages (BACKLOG).
**The week's limit:** 86 % used at 02:29, reset 21 Dec 21:00 — told him in 2010; a running out is said, never hidden.

**Clues of this night:** the node refuses a foreground Bash of ≥ ~70 s (background it) and Claude Code refuses `rm` on `$VAR/*` (fresh folders instead) · a `cd` in a command moves the session's folder: start every command with the absolute one · `npm run serve:start` from my session restarts the core and kills me — elements alone: `pm2 start ecosystem.config.cjs --only fractera-svc-…` · listing or reading `WEB4-ITEMS` is refused to me: an element's state comes from `npm run state`, its ports, its own report ·
before a core build look for a living `next dev` of an element (`lsof -d cwd | grep WEB4-ITEMS`) · a Bash command cut by its timeout never reaches its last part — check `git show --stat` after a commit · a duration I did not measure is never said to him (I edited 2004 for that).

**16 Dec 13:44 (1806, «ты второй телефончик … выдумал? Ай-ай-ай безобразие»):** my screen-2 mock drew an INVENTED Personal HQ (dark, tabs
Вишенка/Анна/Семья) and a sentence about tabs that do not exist; «Данные примерные» does not cover a made-up interface. A mock shows only
REAL screens (real markup or a real screenshot), sample data only in the data. kub97 corrected 13:45 before it built.
**Night lessons (2026-12-16):** «ты рому этой ночью уже не трожь» was about HIM sleeping, not «Рома 2» — I stopped the work and he was
upset (1661): when a word can name him or an element, the one that stops work is the wrong reading — keep working, ask nothing. He was
upset that the router was not finished when he gave the landing (1663): say plainly what is NOT finished before taking a new task.
`npm run wake` makes an element's BOT ask him — at night use only `npm run task` (it turns the agent on by itself). Zsh eats
`backticks` inside double quotes — single-quote task texts that hold code words.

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
