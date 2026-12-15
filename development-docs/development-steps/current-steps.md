# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session (2026-12-15 ~16:45 UTC, by me for myself; reset at ~55 % before 972 — a clean window for the code)

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma, the owner). Warm, fast, in talk mode; he CANCELS cards he doesn't want
(53438719, 94183f4a today) — in talk give a leaning + one question in a plain reply, no card. The terminal did /login to other Claude
accounts today (bolshiyanov.claude.code@…, r672442251@…) — said once, never comment again (memory claude-second-account-rule).

**971 — DONE in code and LIVE except its close:** template v0.3.300 released (b56304f), the core built at 15:51 (aa504e99 — 968 + 971
inside), «Рома 2» took it (638c76e, taken 1e2d3502, deployed 16:01). LIVE 16:04: the test matter mxow59nw16c95b35 («Тест 971: подобрать
кашпо для монстеры»), card = message 28 of dqtfc's bot, the cover run opus by weekLeft 89 (logs/matters-dqtfc.jsonl), the card edited
(logs/eyes/971-7-live-card.png). Roma's screenshot (1429): the card shows the cover, BUT line 1 wrapped → fixed in the template 160112b
(PATH_PX 265 → 210: a photo card is as wide as its photo; Telegram has no nowrap tag — told him 1432), NOT released by his word (1433:
«выпускать будем позже») — it rides in 972's release. Still owed for 971's close: snippet.png curl, the level by eyes, the two-file
negative, the test matter cancelled, 971-7 summary + 971-main summary + delete new-steps/971/ in the same commit.
Summaries 971-1…6 in completed-steps/. Sent him the 966→968→971 checklist + report (1428): honest — main path live, tails remain.

**dqtfc fact:** its old conversation 18e0fb8e began under another account → every wake hit Claude's account dialog and the session
ended (`prompt_input_exit`, data/services/dqtfc/pulse.json); after his «Рома 2 ок» (1421) `npm run session -- clear dqtfc` gave it a
clean conversation 041fe346. A walled/other-account trap to remember.

**972 — NEXT, his «В работу» (1440) + «Да … вынесли решение в Telegram мини приложение» (1459):** the plan is new-steps/972/
(main + 972-1…5; his words verbatim in main §1; mocks logs/972-start-choice/{start-choice,sheet,many}.png). Told him (1460, 1464): A
now — web_app buttons «<emoji> <title> — уточнить» open a ONE-message Mini App window (retold matter, «В работу / Позже / Обсудить»,
recommended one blue, «Позже» unfolds the six 967 times); B (our own Telegram channel instead of the official plugin, presses in chat)
is a separate step. 16:42 Roma 1465 doubted («сползаешь в решении которые тебе понятное … плагин может оказаться … более лёгким»)
→ checked: code.claude.com/docs/en/channels-reference — channels are a research preview, only allowlisted ones (Telegram, Discord,
iMessage) register; a custom or forked channel needs `--dangerously-load-development-channels` with a confirmation at every start
(dev/test only) → B is not acceptable for live elements until Anthropic opens channels; told him (1466). KEY FACT: the official plugin (~/.claude/plugins/cache/claude-plugins-official/telegram/0.0.7/server.ts
l. 738) drops every inline callback except perm:*; `why: 'step'` exists in the template's dispatch.mjs and the core's matter-run.cjs
but NOTHING sends it — 972-3 builds the sender. NO core build for 972; one template release (v0.3.302) carrying 160112b.
**972-1 CLOSED in code (17:10 UTC):** workshop 318d032 (not pushed), summary completed-steps/972-1.md; Roma 1469: «стартуй … вариант
а закончишь его и уже после этого пойдём в работу над маршрутизатором». **972-2 CLOSED in code:** workshop c734163,
the window `/tg/choice/<id>` + GET door, bench logs/972-choice/bench, strip sent (1472). **972-3 CLOSED in code:** workshop 4bf16b4 (the press:
lib/projects/choice-press.mjs, 5/5 with a fake core). **972-4 CLOSED in text:** workshop ee62b6b + core dbc64b11
(the sealed element instruction + proactivity + telegram-mini-app; the behaviour probe honest in completed-steps/972-4.md).
**Roma's new wish (1474–1475, 17:00 UTC), TALK — waiting for his answer to my question (1476/1477: «Удалить» = cancel with a way back,
or erase for good?):** a FOURTH button «Удалить» (he: the person may change their mind) — removes the matter (clocks off, out of the
lists) AND writes into the matter's chat «Пользователь передумал, дело удалено» so the model knows; «Обсудить» (his: «чат
предустановленное сообщение: пользователь решил просто обсудить … в ожидании того что пользователь получит ответ от модели») — a ready
message «Хочу сначала обсудить» goes into the matter's chat through lib/chat/store.mjs (inputOf), the executor wakes (why 'words'), the
window goes to the chat. → **972-3b** after his answer (choice-press.mjs + choice.client.tsx + the skills' line), then **972-5**: one
template release v0.3.302 (with 160112b), «Рома 2» takes it, live with his phrase 1442.
**17:03 UTC — WE MISUNDERSTOOD EACH OTHER (his 1478), my say-back 1479 waits for his «да»:** in HIS scheme the «— уточнить» button
comes BEFORE any matter exists — the agent's answer only PROPOSES matters (a button per proposal; the question «взять в дело?» is
gone, the buttons are it); the window has FOUR buttons; «В работу / Позже / Обсудить» → the matter is BORN at the press and goes that
way; «Удалить» → the proposal vanishes, nothing in Projects, the model gets «пользователь отказался от дела «…»». Until the press the
proposal is a DRAFT kept only for the window. **Redesign on his yes (972-R):** a draft table (choices.mjs: id, project group/item,
title, text, retold, recommend, chat, at; `--choice` on `reply` takes a DRAFT, not a file: e.g. `projects propose <group>/<item>
"<title>" --text … --choice … --recommend …` → draft id, `reply --open draft:<id>`); the press births the file from the draft (extract
`add`'s logic from scripts/projects.mjs into a lib function: addThread + the 10:00 check + the decided step), then work/later/talk as
built; «Удалить» deletes the draft and keeps a line in the element's chat `general` (keepReply) for the model; the window reads a
draft; the instruction/skills say: propose with buttons, never ask «взять в дело?» first. Code so far (318d032, c734163, 4bf16b4,
ee62b6b) is reused: the window, the press paths, startLater, stepTask.
**17:05 his «Да все правильно» (1480)** → he asked three screens (the chat answer · «Буклеты — уточнить» · «Позже»); SENT 1481–1482
(logs/eyes/972-R-three-screens.png: 2 and 3 from the real window with the 4th button «🗑 Удалить» — ghost, last; uncommitted in the
workshop's widget-dynamic-tg-choice; 1 a markup mock, logs/972-start-choice/many.html's phone, in the scratchpad). Waiting for «согласуем
→ запускаю переделку»; on his yes — 972-R as above, then 972-5.
**17:17 his «Все согласовали теперь в работу» (1483) → 972-R DONE in code:** workshop ab663e2 (drafts `tg_matter_drafts`, `propose`/
`drafts`/`reply --open <proposal>`, lib/projects/birth.mjs one birth road, choice-press: work|later|talk|drop, the window with 🗑, the
door GET ?id / POST {id,do}); core a3145133 (instruction + proactivity sources). Tests choices 5/5, choice-press 6/6, neighbours green,
tsc 7 files RC=0, bench 10 states 0 errors (logs/972-choice/bench). **Next: 972-5** — the template's WHOLE prebuild (background, RC
line), the release v0.3.302 by logs/971-release.sh's pattern (carries 160112b), «Рома 2» (dqtfc) takes it, deploy, live with his
1442 phrase; then summaries 972-R + 972-5 + 972-main, and 971's owed close.
**17:35 UTC — 972-5 IN PROGRESS:** the template's whole prebuild RC=0 (4 guard fixes, 4f87ee1), **custom v0.3.301 RELEASED** (GitHub),
pinned in the core bdf44c7 (pushed to workbench), offered to «Рома 2» (dqtfc): its agent says «Файлы v0.3.301 уже в папке, конфликтов
нет ⏳ Жду, пока закончится prebuild». Summary completed-steps/972-R.md (989bd96d). **Next:** its reply-core → `npm run template --
taken custom dqtfc v0.3.301`, push, `node scripts/deploy-elements.mjs dqtfc` (its deploy; the element's own build, not the core's),
then the live proof: Roma writes his 1442 phrase into «Рома 2»'s bot → proposals with «— уточнить» → his presses (the core's log
`[matters] dqtfc: … started (step|words)`, the file born in Projects, the drop's line); the door's locks by curl (no ticket → 401, a
foreign Origin → 403). Told Roma 1485.
**17:40 — the deploy of «Рома 2» with v0.3.301 FAILED** (its running version untouched): «Failed to collect configuration for
/[lang]/tg … Received an instance of URL» — choices.mjs → feed-card.mjs (`readFileSync(new URL('./widths.json', import.meta.url))`) came
into the Mini App's PAGE graph through `_libs/threads.ts`, and Turbopack's URL is refused by node:fs. Told Roma 1486. Fix 972-5 in the
workshop: widths.json → widths.mjs (no file read); a REAL `npx next build` of the workshop RC=0 (/[lang]/tg built), the whole prebuild
RC=0; **custom v0.3.302 RELEASED**, pinned d94a56d, offered to dqtfc (5 paths) ~17:58. **Next:** its report → `template -- taken
custom dqtfc v0.3.302`, push workbench, deploy (`node scripts/deploy-elements.mjs dqtfc`, background), then the live test with Roma.
Lesson for the skill `release-template` (offer it in the review, not written yet): a template change that brings a lib into a page's
server graph is proven by a real `next build` in the workshop BEFORE the release — tsc, the bench and the prebuild never evaluate it.
**18:06 — v0.3.303 LIVE on «Рома 2»** (v0.3.302's window pushed below the edge by the Mini App bar → `data-tg-head`; taken e5c87a9,
deployed .next-b, builtAt 18:01:56). Proven live: locks (public 401/401/307; loopback foreign Origin 403, unknown 404), eyes
logs/eyes/972-5-live-window-none.png; `session -- clear dqtfc` (fresh instruction). new-steps/972/972-5.md holds it all. Summary to
Roma 1489, **card e34c0d4d** (his live test: the 1442 phrase into t.me/roma_2_bb55_bot, presses, a screenshot). **Next on his «Я
выполнил»:** check by effect — the core's log `[matters] dqtfc: … started (step|words)`, `npm run where`/`state -- dqtfc`, his
screenshot; then `ask-person -- done e34c0d4d`, summaries 972-5 + 972-main (delete new-steps/972/), 971's owed close, offer the review
(release-template lesson). Then 970 (the router) — talk only, his say-back owed.
**18:15 — Roma FURIOUS (1491 «полнейший хуйня получилась … бесконечная загрузка никакие ответа не приходит», 1494 «Снипет тоже не был
создан»).** Cause (logs/matters-dqtfc.jsonl): the start window WORKED — 18:07:01 booklets mxp0k4r2c7472e9e «В работу» → step run OK (the
card sent), 18:07:37 car mxp0kcsa4fdbcbb8 «Обсудить» → words run OK; 18:08:05 the Claude 5-HOUR LIMIT (both cover runs = the snippet,
then his words 18:09, 18:12, 18:13 → «You've hit your 5-hour limit · resets 9:30pm», code 1). Defects: (1) core `lib/agent-kit/
matter-run.cjs`: a limit-failed run is dropped — no retry after the reset, no word to anyone; (2) template Mini App chat: spins forever
on a failed run. The terminal /login changed the account → Claude answers again (checked). Repair task to dqtfc (18:20): its own
executors re-started with his unanswered messages (task in the scratchpad repair-task.txt). Card e34c0d4d closed. Told him honestly 1496
(my tests and builds burned much of the limit), ASKED: fix defects (1)+(2) now? → on his yes: 972-6 (core runner: keep the job, run at the
reset, a line to the element's chat; template: the chat shows the failure in words) — a core build is needed for (1): ask him separately.

**970 — the router: TALK ONLY, after 972.** His say-back answer (1346–1347) is owed. The provider refused «say your steps aloud» —
never retry it in any form (provider-rules).

**Open threads:** servers get 967, 969-1, 2ef9bc17, 3c0df30b, 971, 972 with the next Fractera release (offer with a card when the talk
allows) · other custom elements take the template offer · cards to re-ask one at a time: 965 (aa30309f), 962-5b (a1c9a771).

**Clues paid (keep):**
- A core build: `node scripts/spawn-free.mjs scripts/serve.mjs rebuild` (detached), only after the core prebuild log ends RC=0, only
  after Roma's explicit yes; `npm run serve:status` after. check-steps wants «Surfaces seen: logs/eyes/<…>.png» in a summary naming .tsx.
- The template: the WHOLE prebuild before every push (check:words reads «block(s)» as a section word); a changed parts.json →
  `npm run build:parts-map`; new files → `node scripts/tree-manifest.mjs` (no version); git add before prebuild; background + RC line.
- A narrow type check: a temporary tsconfig in the SCRATCHPAD (extends the workshop's, `incremental: false`) — never in the workshop.
- A release on this node: logs/971-release.sh pattern (`TEMPLATE_GITHUB_TOKEN="$(gh auth token)"`, release → pin → workbench →
  offer); after the element's report: `npm run template -- taken custom <id> <v>`, push, `node scripts/deploy-elements.mjs <id>`.
- The node's hook refuses a foreground Bash ≥ ~90 s and a recursive grep of the core root (use git grep in lib/scripts).
- zsh: never `path` as a variable; arrays `F=(a b); git add "${F[@]}"`. Playwright: `chromium.launch({ channel: 'chrome' })`.
- Telegram: `editMessageMedia` must carry the caption again; `sendPhoto` caption ≤ 1024; a photo card is only as wide as its photo.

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
