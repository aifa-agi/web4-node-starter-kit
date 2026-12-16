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

**First action now (20:32): 972-7, 972-8, 975, 976 are LIVE on «Рома 2»** — told him in 1562–1564 (the live phone picture
logs/eyes/976-live-phone.png and the PDF logs/eyes/976-artifact.pdf). He is offline (1558 «Продолжай без остановки не ищи и не спрашивай
меня я без связи»): no card, no question until he writes. Template custom **v0.3.304** (workshop d9ca78d) pinned (core bf28dd69), dqtfc took
it (its facef23, `taken` 217be27), deployed; core 96b6d29b built 20:27; dqtfc switched to Sonnet. Proofs: live page.pdf → 200 application/pdf
A4 (MediaBox 595.92×842.88), the owner's strip and the presses off the sheet, the cover 2:1 on it; door without a key → 401; an unknown
artifact's page.pdf → 404; before the core build → 501 «ещё не умеет печатать».
**22:29 HIS WORD (1568):** «Удали старого Roma 2 и потом сделаем нового roma 2 для теста» — the delete window put (card 0bcb1bdd,
`--check delete:dqtfc`); its «Готово» wakes me → `npm run create` a new «Рома 2» (custom v0.3.305, `--app project`, NO `--start`), its bot
card; then ask him which element is «Личный Штаб» now (memory personal-hq-is-roma-2) and drop 972-5's live test onto the new one.
**22:55:** dqtfc deleted by his press (22:31). LEFTOVERS (a core defect — `element-delete.ts` never clears an element's space in shared
stores): data's `data/elements/dqtfc.db` 4.5 MB (139 rows) + an old copy in data's `.next-a/standalone`, graph `data/services/graph/spaces/
el-dqtfc.projects` 2.3 MB + `memory-dqtfc`, `data/services/memory/*--dqtfc*`, `data/services/dqtfc/static-copy.json` re-made after the wipe;
storage clean. Told him (1575, 1576); fix = a core step (needs a plan + his yes + a core build). The new «Рома 2» nzy4a: birth FAILED on
Google Fonts (transient), install retried OK but start/address/admin/intake/quiz never ran → delete window bfddccc3 → recreate same files
(scratchpad roma2/, `--different … --boundary channel`).
**23:20 STEP 978 IN WORK** (his «Почини удаление, чтобы чистило хранилища»): plan new-steps/978/978-main.md; 978-1 core fix in
`scripts/static-copy.mjs` (uncommitted); five store agents tasked — wait their reply-core, then 978-5 (the deletion door calls them).
The new «Рома 2» = **kub97** BORN 23:52 (site 200 from the internet; its admin and bot cards from the birth; HQ memory → kub97).
978-5 core side committed 80763144 (`lib/web4-items/element-spaces.cjs`, the deletion's step 8 «spaces», `npm run spaces`); before the
doors every store says `no-door` (proven). Next: the five reports → release each native (`template -- rollout native … --with-own-commits`)
→ `spaces -- orphans` list → his card → core prebuild → his yes → core build → a test element born and deleted.
**00:10 found (Roma 1596, a photo «Что за хрень»):** the new bot @roma_2_840a_bot answers /start with the official plugin's fixed English
pairing text (server.ts 0.0.7 l.691 — no access check, the same for an admitted person); he IS admitted (access.json allowlist his id).
A first-impression hole of every element bot — to fix later (a node-side answer before the plugin, or a bot menu without /start). Not started.
**00:17 979 DONE (his 1598, 1600 «пятый раз без приложения»):** an element bot's «App» button now comes at the person's first Telegram
message whoever polls it — `lib/agent-kit/pulse.cjs` menuFirst → detached `lib/agent-kit/menu-first.cjs` → tg-menu ensureElement (3b204ad7,
live without a build: the hook reads the source). Cause: the factory set it at birth → «user not found»; the fallback lived only in the
core's poller, and the running agent's plugin took the first message. kub97's button read back from Telegram (getChatMenuButton web_app
…/ru/tg); he sees it (1602). Proof of the path: kub97's record removed → menu-first set it again. A summary 979-main owed.
**00:24 HIS WORDS:** 1613 (a photo of kub97's matter in the Mini App, dark): «появилась какая-то ночная тема с абсолютно нечитаемым цветом
шрифта … просто оставляй что длинная тема что ночная одна так которая была» → the custom template's Mini App: ONE look (the light one he
knew) whatever Telegram's theme; the title was black on dark green. NOT started. 1614 «рисуй кнопку и повтори правильный ответ начнём
сначала» → sent 1615 by the main bot's own API (scratchpad hq-answer.cjs): the help, the reason line, a URL button «🏠 Перейти в Личный
Штаб» → t.me/roma_2_840a_bot (the bot chat, NOT the matter itself — opening the matter is 974's build). He asked (1612) whether 974 goes
next after 978 — his answer owed.
**00:26:** his 1618 «Да вот теперь прекрасно … зафиксировали» = 1615 is the sample of 974 (recorded in its pre-step); «пришло время … маршрутизатор» → 970 TALK opened (1619: where we stand + Q1 «words to a clear matter at once or after the press?», my leaning «at once»). No plan, no code until he says so.
**00:40 970 TALK, his 1625 (model choice):** he wants the router to pick model + effort when a matter (or a build) is born — «идеальный
результат дёшево»; his rule: development / architecture / multi-level planning = Opus max (cheaper models ended dearer in his tests); a
person's switch inside a matter must be kept for good. My say-back 1626 (5 points: a line why · his rule as law · one rung up after a
miss, never down silently · the person's choice sticky with a test · a ledger of model/price/outcome to tune by facts) + Q «does a build
go under the router too, or always Opus max?». NEXT: switched to Opus max (his «включить режим максимального размышления»), read how a
matter's model is stored and picked today (template: the field's picker, dispatch.mjs runMatter model, 972-8 launch-model.txt, the core's
matter-run.cjs) and bring him ONE page of the procedure — no code until his «да».
**00:47 970:** the procedure sent (1629; intake 970 has it whole); his 1628: a build born from a matter («не умею» → a tool) = Opus max always. Waiting his «да» to step 1 (the ledger writes modelUsage + input/cache-write/cache-read/output per matter run). 978 still owes: his yes to wipe the leftovers, the core build.
**01:10 THE CHAIN (checklist l079c3d7f, one card at a time):** 1) card b55480fd — wipe the leftovers of 7 dead ids (dqtfc, nzy4a, zkya7 =
the old «Рома» with 62 memory facts, fc4vk, hrutb, sgnou, j58fl; ~10.5 MB) — his answer «стереть всё» / «всё, кроме памяти» → `npm run
spaces -- forget …` (memory kept: forget is all five stores today — then ask the memory to be skipped by hand: call the four doors only);
2) his yes to 970 (plan new-steps/970/970-main.md, 8 substeps; 1640 told him the shape); 3) ONE core build carrying 978-5 (deletion step 8,
`element-delete.ts` is in the Next build) + 970-1 (the ledger in `matter-run.cjs`, a runtime module) — ask «Ухожу на сборку» first.
**01:22 STATE:** 970-1 committed (4f5cf298 + 1e5… words fix), core prebuild RC=0 (logs/978-970-core-prebuild.log). The face ledger is LIVE
(logs/turns-build.jsonl: my own turns — 2 calls ≈ 0.99 M cache read: each tool call re-reads ~0.5 M of this conversation; told him 1645).
Card 69b70399 (checklist l079c3d7f step 3) asks the core build. **On his yes:** `node scripts/spawn-free.mjs scripts/serve.mjs rebuild`
(detached), then `npm run serve:status`; proofs: (a) a test element born and deleted → `npm run spaces -- held <id>` all zeros, the
deletion's steps show «spaces»; (b) a matter run's line in logs/matters-*.jsonl carries `result.tokens`. **Then offer him my reset**
(prepare + `session -- clear --continue`): the per-call cost drops ~10×.
**Next, in order:** (1) ✅ **977 DONE 20:42** — the wart (PDF route kept a 501 five minutes) fixed: no segment config on `[id]/page.pdf`,
v0.3.305 (pin 716b81f0, dqtfc 7b16e17, deployed); live: no `x-nextjs-cache` on page.pdf, the neighbour still MISS/HIT
(completed-steps/977-main.md). (2) ✅ summaries 972-7, 972-8, 975-main (with 976) written (ddf3b39d); 972-5/972-main wait his live test of 1442; 971 waits his word on
the test matter. (3) The core change reaches his servers
only with the next Fractera release — a card when he is back. (4) 973's plan and 974's rule text — his yes when he is back. Minor: the
meta line ends with a dangling «·» where «Скопировать» wraps (phone) or is hidden (PDF).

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
