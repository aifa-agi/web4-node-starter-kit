# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session (2026-12-15 ~18:55 UTC, by me for myself; reset at 56 % — his answers are the next piece)

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma, the owner). He calmed down («по прошествии какого-то времени все в принципе
стало работать»): first a human word, then facts in ten words each, one question at most. He did /login to another Claude account today —
never comment.

**972-7 — HIS THREE THINGS (1509, 1510, 1512 — the seven-point checklist of 1508 is CANCELLED by him); all his words, the photos and what I
found: `new-steps/972/972-6-remarks.md`.**
1. **One matter — one card in the chat, the last one** (1502): `lib/projects/one-card.mjs` `leaveOneCard`, `removeCard` (Bot API
   deleteMessage; older than 48 h — folded), `standingCards`/`markCardGone` in the chat store; called by `projects reply`.
2. **The picture at EVERY next step** (1512 «на любом следующем шаге проверить существуют или нет картинки а потом отрисовать»):
   `lib/covers/step.mjs` `coverStep` + `coverBusy` (asks the core's GET /api/agents/matter); the press «Сделать публичным» is a step too;
   a link's picture gets a new `?v=` when the cover is drawn after the words (`artifactCoverAt`, `cardAt`).
   Done at once: both covers of his two matters drawn (18:35, cards 35 and 34), told him 1515.
3. **The badge in an artifact** (1509: «зелёный публичный оранжевый приватный»): `artifact-mode.client.tsx` in the head's `badge` slot;
   its screenshot sent 1517 (logs/eyes/972-6-badge-light.png) with «Бейдж годится? Тогда выпускаю и ставлю на «Рома 2»» — **HIS ANSWER =
   the release.** Bench: logs/972-6-badge-bench.
4. **972-8 - Sonnet · medium by default** (1529 «по умолчанию элемент должен оставаться на модели Sonnet Medium», 1530 «Успеваем …?» - yes, the
   same release): `.claude/launch-model.txt` + both pickers + a test; remark 8 says what it changes. After the deploy: `npm run session --
   model sonnet dqtfc` (its running session is on Opus). Its prebuild: logs/972-8-prebuild.log (read RC).
**Where it lies:** the custom template's workshop, 972-7 **3c70ea5**, 972-8 **a2b24cf** (prebuild RC=0), NOT pushed (the release pushes). 972-7: prebuild RC=0, a
REAL next build RC=0 (logs/972-6-build.log), tsc RC=0, one-card 4/4 (end to end), covers 10/10; dispatch 8/8 with 972-8.
**Next (on his «да»):** logs/972-7-release.sh (ready, v0.3.304, both substeps in its message) → «Рома 2» takes it → deploy (dqtfc) → live:
the next answer in a matter deletes today's duplicate cards; eyes on the live badge and on a new matter's field («Sonnet · medium»); one line into the skill telegram-mini-app («the earlier card of a matter leaves the chat by itself — never say «карточка
выше»»). NO core build in this step. He must close the minimized Mini App windows once («LOCAL-Рома 2 и ещё 2») — old windows run old code.

**First action now (20:16) — after the core build returns:** his word in the terminal 20:12 «давай, выпускай и уходи на сборку» (and the
card b39bf21e «yes»). **1558 (20:15): «Продолжай без остановки не ищи и не спрашивай меня я без связи»** — go through to the live proof
alone, ONE Telegram message at the end (the picture + the PDF), no card, no question. DONE: template **custom v0.3.304** released (workshop d9ca78d: 975 + 976; a2b24cf 972-8; 3c70ea5 972-7), pinned in the
core **bf28dd69**, pushed to workbench, offered to «Рома 2» — its agent took the 67 paths at 20:14 («No overlaps»). The core's own work
(976 printer: scripts/print.mjs, app/api/node/print, lib/node/element-doors.mjs, scripts/node-key-split.test.mjs; the tools
artifact-markdown 1.1.0, artifact-design 1.0.2, _tools/TOOLS.json, lib/parts/PARTS.json, scripts/artifact-markdown.test.mjs) is committed
right before the build. Proofs so far: the template's whole prebuild RC=0 and a REAL next build RC=0 (logs/975-verify.log, 975-build.log);
print.mjs on the live car page → A4, 2 pages, the owner's strip gone; 404 → PRINT_FAILED.
**Done before the build (20:21):** «Рома 2» took it (its facef23), `taken` recorded (core 217be27), deployed ok in 167 s (serve:status: dqtfc facef23);
live already: the article page 200 with «Скачать PDF» (href /ru/artifacts/mxp1eg1o3d7d0756/page.pdf), /ru/artifacts 200, index.md 200
markdown, cover.png 200; NEGATIVE before the core build: page.pdf → 501 «Этот узел ещё не умеет печатать PDF: нужно его обновление.» — that
501 may sit in the route's 5-minute cache: the first request after the build can get it stale, the second the PDF (a wart to fix later:
a failure should not be cached). Core work 96b6d29b, pushed to workbench.
**Next, in order:** (1) `npm run serve:status`; (3) LIVE: `curl -s -o x.pdf -w "%{http_code} %{content_type}" http://localhost:24692/ru/artifacts/mxp1eg1o3d7d0756/page.pdf`
→ 200 application/pdf, A4 MediaBox 595.92×842.88 (sips → png, look); a private artifact's page.pdf → 404; curl the core door with no key →
401; eyes on the page (crumbs + «Скачать PDF» right, cover 2:1 only if its matter has a cover), /ru/artifacts, /ru/artifacts/index.md;
(4) `npm run session -- model sonnet dqtfc`; (5) Telegram: one message with the picture of the live page and the PDF itself as a file; then
the summaries (972-7, 972-8, 975, 976) and the next: 973's plan for his yes, 974's rule. The core change reaches his servers only with the
next Fractera release (open thread).

**973 - the caring secretary: the PLAN is written** - `new-steps/973/973-main.md` + 973-1…8; the talk word for word -
`pre-steps/2026-12-15-973-caring-secretary.md`. My version against the element's: the role exists and is the wrong one («Do what this run
asks, and only that»), 10:00 is dictated in four places, the artifact line is the loudest, a run sees one matter, a file keeps no outcome nor
term, «не могу» leaves no need, and Telegram's `shareMessage` already says «sent» by itself. NO core build (matter.md is read at every run).
**Later, his own act:** he wants «Рома» deleted and a new element born after the result - only by the window `--check delete:<id>`.

**972-6 the silent limit — CANCELLED by him (1509), kept in BACKLOG.md** with my design (a run refused by the limit waits in the core's
queue until the reset or the next good turn on the account; the chat says it in words; a reopened Mini App window reads the talk again).

**971 — owed to close:** snippet.png of an artifact with a cover — DONE by effect (his own artifact mxp1eg1o3d7d0756, 18:37); the level by
eyes, the two-file negative (covered by choices.test), the test matter mxow59nw16c95b35 cancelled (ask him), 971-7 + 971-main summaries,
delete new-steps/971/.
**972 to close:** 972-5, 972-7 and 972-main summaries, delete new-steps/972/.
**975 - an artifact is an article of the blog** (1536): BUILT in the workshop, not committed until the real build is green (logs/975-verify.log).
**974 - project matters go to «Личный штаб»** (his 1531, kept as data, NOT started): `pre-steps/2026-12-15-974-…md`; `root` has no bot here.
**970 — the router: TALK ONLY, after 972** (his words 1469 «уже после этого пойдём в работу над маршрутизатором», earlier «Это отдельно
проект и я хочу его с тобой детально обсуждать прежде чем ты его запустишь»); his say-back (1346–1347) owed. The provider refused «say
your steps aloud» — never retry it in any form (provider-rules).
**Offer once, when he is calm (self-review):** one line into the skill `release-template` — a template change that brings a lib into a
page's server graph is proven by a real `next build` of the workshop BEFORE the release (tsc, the bench and the prebuild never evaluate it).
**Open threads:** servers get 967, 969-1, 2ef9bc17, 3c0df30b, 971, 972 with the next Fractera release (a card when the talk allows) ·
other custom elements take the template offer (l30c6cc7e step 3) · cards to re-ask one at a time: 965 (aa30309f), 962-5b (a1c9a771).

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
