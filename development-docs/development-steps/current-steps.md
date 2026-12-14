# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session (2026-12-14 17:47 UTC, by me for myself; the window was 30 %, reset by my own choice — memory cheap-law-edits: a law edit starts in a clean window)

**23:45 UTC — T-A6 LIVE, first run (Roma's messages to @roma_2_bb55_bot, matter mxnwe1kg13a1194b «Ремонт выдвижного ящика комода»):** his text (tg 8) and the agent's button answer (tg 9) in the matter ✅; his photo answer (tg 14) ✅; BUT his album of 4 photos: tg 13 in the matter, tg 10–12 in `general`, and every photo kept as words «(photo)» with NO file part ❌. Causes measured: (1) the element's inbox is data/services/<id>/channel/telegram/inbox (TELEGRAM_STATE_DIR), the writer's shape wanted channels/ → photos dropped silently; (2) an album = 1 turn + 3 queued turns, one answer in the last. FIXED in core 940a83bb (own inbox only; unanswered turns join the turn that answers; tests + the old shape as the negative). «Рома 2» also reported (tell-core 23:30) that the window guard ignores `projects reply` → fixed 9c… (window-guard counts it; test). Both pushed to workbench; the hook runs from the core's files — live without a build. NEXT: Roma sends one more photo (or album) to @roma_2_bb55_bot → expect file parts storage:<id> and all in the matter; then eyes on the Mini App.**

**23:22 UTC — step 1 DONE (card 61bd3264 closed by its check): the new bot @roma_2_bb55_bot (9211081420) answers getMe, managed by the factory, restricted, Roma admitted; dqtfc's agent ON (session 18e0fb8e) and greeted him at 23:19. Step 2 card d914a03f: one message to @roma_2_bb55_bot «Ящик у шкафа выпал с направляющих — найди мастера рядом» + a photo. THEN: find the chat by `GET http://127.0.0.1:24692/ru/tg/api/chat?tg_chat=9296863226&tg_msg=<n>` (local passes the lock), page it — ONE message, parts text + file storage:<id>, its tg ids (T-A6a); the agent's interim lines absent, the diary row present (T-A6b); eyes on the Mini App matter (T-B1a); then a task to dqtfc to open two branches by its new commands and Roma closes one in the Mini App (T-D2a/b). Fuel 23:20: 5 h 26 %, 7 d 3 % (the new account).**

**23:20 UTC — «Рома 2» dqtfc TOOK v0.3.293 itself (its commit 7e35691, prebuild RC=0, no conflict, its §11 kept; report at 23:12), its agent turned off, `template -- taken` → core 018110a, pushed to workbench; DEPLOYED (scripts/deploy-elements.mjs dqtfc RC=0, builtAt 23:13:55); proven by effect: local GET /ru/tg/api/chat?chat=k9probe&tiles=1 → {"ok":true,"here":null,"tiles":[]} (the v0.3.293 door), from the internet without a session → 401. Its bot @roma_2_a0b7_bot is DEAD since 11 Dec → checklist l27d02ffc: step 1 card 61bd3264 (check bot:dqtfc — closes itself when the new bot has a token and admitted Roma), step 2 «write to the bot about a matter: text + photo» — before step 2 WAKE dqtfc (`npm run wake -- dqtfc`) so its agent takes the message; then T-A6a/b, T-B1a, T-D2a live (eyes on https://dqtfc.throughsongs.com/ru/tg/projects/… after the agent files the matter).**

**23:10 UTC — DONE by Roma's press (card 5c1aafeb, logs/run-5c1aafeb.log RC=0): custom v0.3.293 on GitHub (tag 16b84e0f, workshop 7f98e5f; the release reran the tests with the clock 3 days ahead, branches.test included), pinned in core f8a2410, pushed to workbench; OFFERED to «Рома 2» dqtfc (v0.3.285 → v0.3.293, 199 paths) — its agent woke with the merge task. NEXT when its report wakes me: `npm run state` for dqtfc, then `npm run template -- taken custom dqtfc v0.3.293`, push the core to workbench, deploy dqtfc (POST /api/node/deploy {ids:["dqtfc"]}), `npm run eyes` on its Mini App, then ONE card to Roma for T-A6/T-B1a/T-D2a live (text + a photo to «Рома 2»'s bot about a matter; then the agent opens two branches and he closes one in the Mini App).**

**22:21 UTC — DONE by Roma's press (card c49c1d0a, run log logs/run-c49c1d0a.log RC=0): custom v0.3.292 on GitHub (tag 1371f5f8, workshop 2789734), pinned in core 8b788d81 (pushed to workbench by the script), the core built and running (serve:status: build 8b788d81, core 200, natives online). NEXT: B1 in the workshop on top of v0.3.292 (interface skills first); T-A6 on the disposable i9eon (it must take v0.3.292 first; then ONE card to Roma: text + a photo to its bot).** 22:22: Roma cancelled card 2e06e040 (the node's «продолжить разговор агента «Тест бота» на новом аккаунте?» after the build) — the old task was cancelled by the person; i9eon's agent stays off, nothing to re-ask. **23:10 — B1 BUILT and PROVEN ON THE BENCH** (core 40449fdc chat tool 1.1.0; workshop ff6dc05, e2162d3; evidence in 968-main.md and logs/968-b1-bench). NEXT: show Roma the 390-px shot (memory mock-before-release), then D1 (branches in the store) in the workshop; the release of B1+D1+D2 is one card later. **23:15 — PAUSED at a clean boundary: the 5-hour window was 90 % at 22:37 (resets 2026-12-15 01:30 UTC); B1 shown to Roma (1182–1184 with b1-chat-bottom.png, b1-empty.png). NEXT on his next word: D1 in the workshop — lib/chat/tables.mjs `chat_branches`, store.mjs `data-branch`/`data-branch-state` with zod dataSchemas, `reindexChat`, `loadChat({branch, subtree})`, `branchesOf`, VIAS += relay, `npm run chat -- branch open|close|reopen`; tests T-D1a/T-D1b (lib/chat/branches.test.mjs, real SQLite).** **Roma 1186 (22:39): «Продолжай есть токены». 23:40 — D1 DONE in the workshop ab44608 (T-D1a, T-D1b green on real SQLite, the command's branch case in chat.test.mjs, prebuild RC=0). NEXT: D2 — the Mini App doors (GET branches of a level, POST a branch state by the person) and the screens of mock round 2 (tiles on the trunk, a branch's own screen with «Закрыть», a closed one with «Открыть снова»), proven on the b1 bench (logs/968-b1-bench).** **00:0x UTC 15 Dec — Roma re-logged Claude (a new account) and said «go to continue». D2 DONE in code (workshop 4b99e05, prebuild RC=0) and PROVEN ON THE BENCH (logs/968-d2-bench). The mock is live in code: B1 + D1 + D2 in the workshop on top of v0.3.292. NEXT: show Roma the d2 shots; then ONE card: release custom v0.3.293 (B1+D1+D2) + roll to the test element i9eon + T-A6/T-B1a/T-D2a live (no core build needed: the core's chat tool 1.1.0 is a tool source, 40449fdc; push the core to workbench). Then G0 in a clean window.** **D2 shots sent (1190–1194). i9eon is NATIVE (offer refused) → the live bench is «Рома 2» dqtfc (custom, last taken v0.3.285). Workshop 7f98e5f (tree manifest regenerated). Run card script logs/968-release-b1-d2.sh (release v0.3.293 + pin + workbench push + offer to dqtfc), card sent next. After his press: dqtfc's agent merges and reports → `template -- taken custom dqtfc v0.3.293`, push, deploy dqtfc, then T-A6/T-B1a/T-D2a live with ONE card to Roma (text + a photo to «Рома 2»'s bot about a matter).**

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma, the owner). Roma re-logged Claude today (the session's account e-mail
changed); the weekly limit was ~90 % on 13 Dec (reset 17 Dec 20:00): spend carefully, and run `npm run session -- context` if in doubt.

**968-A1, A2, A3 DONE (2026-12-14; T-A1a–c, T-A2a–d, T-A3a–d ✅, evidence in 968-main.md).** The laws: CLAUDE.md §3 (sealed
2d63600823fc), the element source §7 (`@C`). The custom template's workshop (v0.3.291, three commits, NOT released): eaffc4c the law +
`check:chat-store`; b372f27 `lib/chat/` store (a page at 100 000 messages p95 ≤ 0.42 ms; the diary 165–175 ms) + the Telegram Desk
sample moved; c962585 `npm run chat` (save/load/of-telegram) + the doors: core `GET /api/chat`, `/api/chat/file` (`nodeOnly`: the
element's own key, never a neighbour's pair key), Mini App `tg/api/chat` (GET, POST) and `tg/api/chat/file` (its admin), the open
media route refuses chat files. Whole template prebuild RC=0, check:types RC=0.
**The template release goes by ROMA'S PRESS, not mine** (skill release-template: on the owner's node the node's token gets 403 on
Fractera's repositories — `TEMPLATE_GITHUB_TOKEN="$(gh auth token)"` in his run card, pattern `logs/945-release-templates-and-core-build.sh`).
So ONE card later: release custom v0.3.292 + pin + the core build (967 + A4 + A5) — one press, his explicit yes to the build.
**968-A4 and A5 BUILT IN CODE (2026-12-14 20:40–21:20 UTC, Roma's «погнали» 1137 after the window reset); T-A4a–d, T-A5a–c ✅ with
evidence in 968-main.md.** Core: lib/agent-kit/memory/chat-keep.cjs (the writer: Stop async + SessionEnd, runs the element's
`scripts/chat.mjs save` AS the element via `asElement`), modes.cjs memoryHooks, hook-relay-run.cjs name `chat-keep` (+ the 818-3
transcript refusal), record.cjs reads `attachment.queued_command` (a DIARY HOLE found in a live log: every Telegram message sent
while an agent worked was lost), notice-talk.cjs storePage/talkFile, notice-door.ts talkFileAction, the route's `talkFile`,
reminder-window.cjs (cursor `c`, pictures via the core). Tests: test:chat-keep 12/12, test:notice-chat 6/6 (both in prebuild),
tg-app 27/27, notices 16/16, tsc RC=0. Template workshop 6789ad8 (on top of A1–A3): `projects reply --open` keeps its answer
(keepReply) and prints «chat <id>», read by the core's turn rule; template prebuild RC=0. A5 corrected before code: no kept chat →
the diary, never `general` (the store holds only new talk during «alongside»).
**Core commit 81d97eb7; workshop 6789ad8 + 2789734 (the tree manifest — the release regenerates it and would have STOPPED on the stale one;
34 template tests green with the clock 3 days ahead). The run card script is written: `logs/968-release-template-and-core-build.sh`
(bash -n ok, no local tag v0.3.292, gh signed in). The card bfcb89b9 went out and was DROPPED on Roma's 1142 (20:57 UTC): «как можем
уходить на сборку если я ещё не видел чат который ты хочешь в итоге сделать … Реальный живой чат будет существовать в проектах? И чат
без возможности создания новых сообщений будет существовать в уведомлениях если пользователи нажимают на кнопку подробнее верно?»
My answer: the live chat (B1, ai-elements, attachments, branches D2) is NOT built — only its foundation; yes to both places (the live
chat with input in the element's Mini App Projects, per matter; read-only in the Pult's 967 window). My miss: the 967 bubble with a
picture (A5) was never shown — memory mock-before-release. His «Да» 1144 → the mock was made and sent (logs/968-mocks: s1-all,
s2-vasya, s3-pult-967 + the sources; the live chat is the REAL ai-elements parts bundled by esbuild with the core's live CSS, the 967
window is the real page.cjs on the bench `npm run tg-app:preview`, which now carries a picture line and a talkFile stub). Findings: the
library has no large photo (grid = 96-px squares, list = 48-px rows) → B1 extends `_tools/chat` with an inline photo; B1/D2 need NO
core build (template + tool:take). Roma 1149 «Превосходно» + branches of any depth (yes: an event's parent is any event of the file);
the run card 671d3762 re-sent (release + build, waits for his press). Roma 1151: THE MATTER'S CHAT IS ITS ONE SOURCE OF TRUTH — branch
states at every level, the chronology moves into the chat (his words and my model in 968-main.md «The chat is the matter's ONE source
of truth»); mock round 2 sent (logs/968-mocks/round2) and APPROVED — Roma 1156 (21:30 UTC): «Вот теперь это действительно потрясающий
красиво». The window was 53 % (525 K), reset by my choice before the re-plan.**
**968 RE-PLANNED (2026-12-14 ~21:45 UTC, fresh window after the reset):** 968-main.md now holds the model (a closed list of `data-*`
parts with zod `dataSchemas`; the index `chat_branches`, `chat_steps`, 4 columns of `chat_chats`, rebuilt by `reindexChat`), phases B
(B1 read-only chat screen, B2, B3 the input WITH the executor — §3 forbids a new path into the face), D (D1 store, D2 the mock live,
D3), the new G (G0 law in a clean window, G1 writes → parts through a `threads.mjs` facade, G2 import on first touch + `--all`, G3
readers, G4 retire the old tables) and the order A6 → B1 → D1 → D2 → G0–G3 → C+B3 → B2 → D3 → G4 → E → F, with T-B/T-D/T-G checklists.
**Roma 1162 (21:45 UTC):** «как у нас в архитектуре запланировано размещение маршрутов для артефактов? … оптимальной … или имеет смысл переработать прямо сейчас чтобы модель никогда не могла промахнуться с чтением и записью интуитивно без лишних запросов» → researched (our artifacts.mjs + Vercel Chat's Document/createDocument/editDocument/updateDocument), G1a added to 968-main.md with T-G1c/T-G1d. Roma 1165–1166 (21:59): no «Артефакты» section; «не уверен что это должно быть частью Telegram мини app … проекты могут быть публичными … публичным либо приватным это хороший pattern» → my answer 1167: an artifact is a page of the element's SITE `/<lang>/artifacts/<id>` (+ `/v/<n>`), a «Приватный / Публичный» switch (+ «показывать в поиске», off), the matter's chat stays private; my fifth «miss» withdrawn (a matter never moves). OPEN QUESTION to him: the switch per artifact or per whole project (my leaning: per artifact). Roma 1168–1169 (22:04): «…app/[lang]/artifacts/<id>, верно? … статические страницы … встроенные виджеты … динамический код … Стандартизирует эту часть»; «… в соответствующем месте нужно ставить readme.md для агента …» → the standard written into G1a (`(publicLayer)/artifacts/[...slug]`, a line in check-routes' closed list, cached per version, islands `artifacts/_widgets/dynamic/` by a ```widget <name>``` block, two README.md), my answer 1170. Roma 1171 (22:07): «это потребует внесении изменения в несколько навыков которые описывают дерево архитектуры верно?» → yes, the list in G1a (8 template skills + the element's instruction + check-routes, check-tree), all in the same release; my answer 1172. **THE PLAN ACCEPTED — Roma 1173 (22:11): «Ну что стартуем …»; card 9a8e1b30 closed done. The run card (release v0.3.292 + the core build, `logs/968-release-template-and-core-build.sh`, preconditions re-checked 22:15: workshop clean at 2789734, no tag on GitHub) re-sent as card c49c1d0a (22:17 UTC, --run + --check tag:custom:v0.3.292); after the build: B1 in the workshop on top of v0.3.292 (interface skills first), T-A6 when he names a test element. Fuel at 22:11: 7-day 43 % (resets 20 Dec 11:00 UTC, the new account), 5-hour 72 %.** Old line: his yes on the plan card 9a8e1b30 (21:50 UTC, after the summary 1160 in Telegram); I dropped the run card 671d3762 so the plan card shows
(one per asker) — RE-SEND the run card right after his plan answer (script `logs/968-release-template-and-core-build.sh`, unchanged).
After the yes: B1 in the workshop — load `interface-design`, `use-primitives`, `use-shadcn` first (the hook refuses interface files
otherwise); `tool:take chat`, then `chat-photo` in its own file. **If woken by the core build's end instead:** skill core-build-return,
`npm run where`, the release/pin lines of `logs/run-*.log`, then T-A6 (a test element must take v0.3.292 first — ask him which).**
**NEXT ACTION — 968-A6, the live proof, which needs ONE press by Roma:** release custom v0.3.292 (workshop eaffc4c, b372f27, c962585,
6789ad8) + pin + rollout to the custom elements + the core build (967 + A4 + A5). Load skills `before-a-build` and `release-template`
first; write the run card script on the pattern of `logs/945-release-templates-and-core-build.sh` (`TEMPLATE_GITHUB_TOKEN="$(gh auth
token)"`); ask «Ухожу на сборку, 15–20 минут — можно?» in the same card; nothing builds before his explicit yes. Then T-A6a/b on a test
element (Roma writes text + a photo about a matter; its chat holds one message with both; the Pult's feed shows them; «ищу…» absent).
- **Facts paid for it (do not measure again):** the data door takes ONE statement per call (template lib/db/remote-client.ts, no
  transaction) → parts as JSON in the message row; the official Telegram plugin (0.0.7 installed; repo's latest change 2026-08-13)
  passes no topic, quote or edit, and handles no `edited_message`; a channel off the Anthropic allowlist runs only under
  `--dangerously-load-development-channels` (code.claude.com/docs/en/channels) → no own plugin copy in production; Telegram topics
  in private bot chats: Bot API 9.3 (31 Dec 2025) … 10.5 (22 Nov 2026); the AI SDK harness keys a session by the chat
  (07-ui.mdx:99–130), its Claude Code adapter needs a Vercel cloud sandbox; vercel-labs/ai-sdk-persistence-db has NO licence; today's
  element deletion clears no store (zkya7's `memory-zkya7` is left behind).
- **Cards dropped so the 968 card shows** (one card per asker): a1c9a771 (962-5b «Что нового» plan), aa30309f (965 version line),
  be8fa4f0 (966 plan — now phase C of 968), b0009012 (the first 968 card, outdated by the rewrite). Re-ask one at a time after his
  968 answer: 965 first, then 962-5b.

**967 — the reminder's screen in the Pult is BUILT IN CODE and waits only for Roma's explicit yes to the core build** (asked 1079 and
1093, no answer yet; he moved to the architecture). On af8fba79: prebuild RC=0, tsc RC=0, tg-app.test 27/27, notices.test 16/16.
- The screen: a fixed header, a feed of the element's Telegram talk from the node's diary (opened where the matter was talked about,
  10 at a time up and down), a 2×2 grid Desktop · Telegram Mini App / Отложить · Выполнено, and a sheet of six times.
- Everything is in pre-steps/2026-12-14-notice-card-four-buttons.md: the history, the state and the live-proof plan.
- Before the build: ask «Ухожу на сборку, 15–20 минут — можно?» and wait for his word. Decided 16:18 (in the 968 plan): 967 rides in
  the MVP's build (968-6), one build instead of two; if he wants 967 sooner, build it on his word alone.
- After the build: the live proof, then a Fractera release (1.3.44) so fractera.ai gets it; aifa.dev is still behind.

**Released today:** Fractera 1.3.43 = Fractera main = fork main = 1551ff9a (964: skill-classes.test judged a person's own skill;
fractera.ai's update had rolled back on it). fractera.ai is now ON 1.3.43 (per its main agent's letter). aifa.dev is not updated yet.
lib/node/creator-fixed.json has both fixes marked and rides the next release.

**Open threads, each with its intake (pre-steps/2026-12-14-*):**
- **965, the version line in the Mini Apps.** The last mock is at 1039: under the title «v1.3.43 — обновлено» in green or
  «— есть обновления» in orange, the status line renamed «данные 10:41». Waits for his yes.
- **966, the proactivity hole.** Runnable matters are not run, and parallel matters mix in one window, which is proven in bridge.cjs
  deliver(). The design talk is recorded; it is planned AFTER 968, because a per-matter executor needs `loadChat(matter)`.
- **The letter for fractera.ai's main agent** about the chronology of «Личный штаб»: sent to Roma to forward, no answer yet.
- **fractera.ai's task** (buttons open the matter; `app: own` matters never reach the node). Its requirement 1 is half done by 967
  (startapp); requirement 2 is open.
- **From before:** 961 (a proactive task checks the person's time and distance conflicts — read the Telegram live-location docs first),
  956 (the hand-over letter form), i9eon is disposable (Roma's press), the checklist l30c6cc7e step 3 (offer the new custom template to
  born elements, on Roma's word). Debt: the main agent's skill listing is 38419 of 38500, so shorten descriptions before a new core skill.

**Clues paid today:**
- Fractera's mailbox: the creator pulls with `require('./lib/node/creator-inbox.cjs').ask(root,'pull')`; `creator inbox status` shows
  only this node's own (off) mailbox. My first answer to Roma was wrong because I looked there.
- In zsh, `$F` with spaces is not split, so list the paths.
- In the Pult (`lib/node/tg-app/*.cjs`): SOURCE is String.raw, so no backtick inside it; never assign `innerHTML` (tg-app.test), use
  `replaceChildren()`; never name a thing «block» (the words guard); prefix your classes (`.opt` and `.row` collided).
- The core's build refuses a require by a computed path, so require relative to the code, never from `root`.
- A .mjs imported in TS takes its JSDoc defaults as types (`notice = null` became `null`), so cast at the call.
- Run tsc before a build: prebuild does not type-check, and it caught a TS2322 that would have failed the build.
- `page-window.cjs` is near 250 lines, so a new window gets its own module (reminder-window.cjs, the lag-window.cjs pattern).
- The diary's vector ids hash the row's text (embed.cjs rowId), so pass the rows unchanged to recall.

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

- The Claude in Chrome extension has NO «activate tab»; several browsers are connected to this account — prefer eyes/Playwright.
- macOS has no `timeout`: a command wrapped in it never runs (RC=127) — read the real exit code of every check.
- `git commit -am` once swept a restored CLAUDE.md and a skill into a commit — explicit paths only (memory no-commit-am).
- The core listens on `localhost` (IPv6 too): `127.0.0.1:24680` may refuse — use `localhost:24680`.
- The node lives on its own domain throughsongs.com (the trycloudflare address died 2026-11-27); throughsongs.com times out from Vodafone
  Spain on match days (memory spain-cloudflare-ip-blocks); never restart the tunnel for it.
- A browser tab opened before an update keeps the OLD bundle: ask for ⌘R before judging a banner (2253 vs 2258).
- At a start before the network, GitHub is silent: the owner verdict now holds (queue b, 70f4fe28); if the system part was restored over
  work anyway — `npm run owner -- --fresh`, then `git checkout --` the restored files from HEAD.
