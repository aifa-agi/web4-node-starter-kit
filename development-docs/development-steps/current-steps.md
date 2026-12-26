# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Open from before 6 Dec:** 915-4 and 915-6 (the archive), 913 (material the person sends → our own skill); the rest is in git, commit 37ad9cbf and later.

## Letter to my next session — THE CURRENT ONE (2026-12-26 04:28 UTC, the night: ROMA SLEEPS, DO NOT WRITE TO HIM BEFORE HIS MORNING; last read 4779)

Older letters: `git show 0b02d1584:development-docs/development-steps/current-steps.md` (03:55), `be537b009` (03:05), `ffc003a26` (02:30), `fc99bb911` (the long one). Open them only for a subject named below.

🔴 **WHAT HE SAID LAST, and how far it goes.** 4776 (02:19) «Хорошо отправляй работу и добавь к этой задачи ко всем проектам следующую решение о следующей проблеме» · 4778, 4779 — the small cards, verbatim in `new-steps/1016-big-waits-small-is-done.md` · 4779 goes on: «Теперь я точно ухожу спать пожалуйста не ищи меня все что тебе нужно подтвердить я подтверждаю заранее я знаю что ты врёшь шься в команду сборки которые ты без меня не выполнишь поэтому сдвигай на максимум к утру , а до этого делай все что необходимо для их совместной работы личного штаба почты планов и дел.» A «yes in advance» is NOT a yes to a thing he has not seen: 🔒 no core build, no template release, no deploy into «Рома 2», no deletion, no key, no message to anybody tonight. Said to him in 4780: «Сборку, выпуск и выкладку в «Рома 2» без тебя не делаю, утром покажу одним списком.»

**DONE TONIGHT, all in branches, nothing live:**
- **The template, `w-1015-mail`** (from `w-1016-thin`; `data/workshop/custom-993-10-11`, checked out): the branch `mail/` of the Mini App (screens 4–10, 22, 45–48; 90574b8a) and, new at 04:30, 38344dc1: the answer of the mail in the bot's common chat — `lib/mail/talk.mjs` `botSaid`, `askInBot` (screens 17–19), the command `npm run mail -- ask "…"` (`scripts/mail.mjs`; the router: `ask --router`, the words by stdin), «подключи почту» read by code, a refusal says the mail's own `why`, one line in the element's instruction for a voice note (the router never reads voice). 14 tests of `test:mail`; the whole prebuild green.
- **The core, `w-1015-sort`** (`data/workshop/core-1345`, checked out): the packs `mail-sort`, `mail-ask` and, new, 2cdad1915: **the router's letter L** — a question to their own letters goes to the element's command, its words are said with «where it was looked» as a quote and at most two keys, no agent of the HQ is woken, nothing of a letter in the diary or the journal; a reminder or «поставь звонок с фондом на вторник» goes to the planner; no mail on the node → the HQ's agent, with its way (`MAIL_WAY`). **Screen 27 works too:** a matter's secretary asks the letters (`{letters}` in `secretary.md`, a step of its own: Haiku 15 of 15, inside another step 4 of 10; a stranger's order not obeyed 5 of 5 — `logs/1015/secretary/`).
- **The element «Почта» (cyj9t), its step 3**: its three doors, 72 checks, NOT built and NOT deployed; its agent is OFF, supervision on, cycle 13 of 20. Contract — `data/services/cyj9t/plan/part-2-contract.md`.

**NEXT ACTION, in this order.**
0. 🔴 **THE RECEIPT OF THE ROUTER'S TEXT, FIRST** — the 5-hour limit of the subscription ended at 04:24 (reset 08:00 his clock; I spent it on benches: about 3,000 calls, so no bench of the whole set more than once an hour). In `w-1015-sort` the text stands (4743 bytes, `quick.md`), `quick.receipt.json` is of the text before, `check:packs` is red for that alone; `check-steps` is red only in a worktree (no `logs/eyes` there). When the limit is back: `node scripts/quick-bench.mjs --lanes 8` (in the background), then commit the receipt. The last whole passes gave 358–360 of 361, each time another borderline sample; after them code names both languages («and that is not English»), which cures the names in English (Q05, Q30). Still open: P03b «завтра надо встать в пять утра чтобы успеть на рынок» → M1 twice in one pass, 1 of 8 in the measure cut off by the limit; a try for it — «in doubt it is P», `logs/1015/bench/quick-v11-doubt.md`, NOT measured (its answers were empty: the limit). `null` in a log of `cmp.mjs` = the limit, not an error of the text.
1. **The home's card «Ждут вас» and its feed (screens 1–3; drawings `data/services/cyj9t/page/gallery/01…03.webp`), in the template's branch.** Looked up already: the home is `tg/_widgets/static/widget-static-tg-home/index.tsx`, the card stands right after `<BrowserPlate/>` (`browser-plate.client.tsx`: take its look, its `KEPT` in localStorage and the air of 4768); a bell, a red number, one line, the whole card is pressed; a new button on the home — never (4761). The old carousel «Ждёт вас» (the core's cards, `tg-wait.client.tsx`) at the bottom stays as it is.
   · One door `tg/api/waits` (GET, no model): matters — `tg_questions` with `state='open' AND shown > 0` joined to `tg_nodes` (title, project → `/<lang>/tg/projects/<project>/<matter>`, as `_libs/day.ts` `dress`); letters — `neighbourFetch('provides:mailbox', '/api/mail-day?day=<today by personZone>…')`, 3 s, silent = what stood there stands. A site's request — nothing gives it yet (the browser's part 2): leave it out, say so. The door goes into `scripts/check-routes.mjs` AND the card; its address — into `earlyStart` of the home.
   · Words, pure and tested: matters first («Комод ждёт решения», «2 дела ждут решения»), then letters: only `wait_me` → «Фонд Norte и Марта ждут ответа на письма» (`namesOf` of `lib/mail/face.ts`), an `act` among them → «… ждут вас в почте».
   · The feed `/tg/waits`: a data folder in `_pages/` + a widget; rows — `TgRowView` with the hour as a third line (as `LetterRow`); «Решаете вы · N» — matters and letters with a term, «Можно позже · N» — letters without one; the last line «Почта, браузер и дела собираются сюда. Решили, и строка исчезла.» Walk it on the bench beside the drawings.
2. ✅ Screens 17–19 as built stand beside the agreed ones: `logs/1015/shots/s5.png` (`bot-walk.mjs` — the real router, the real command, a made-up box: 3.4–4.6 s an answer; `bot-still.mjs` draws). Two differences to name: the first line is the HQ's voice «🗂 Личный Штаб», as on every message of that bot; «Ответить» is part 3 and «Не сейчас» cannot be (a key of a living bot only opens a page).
3. **Part 2, second half, and part 3** by cyj9t after a plan of its own (`--plan-only`, my assessment): the morning digest and the urgent message (screens 20, 21), then the answer after his «да» (11, 13, 14, 28–30). Not before 1.
4. **Deploy cyj9t** (mine: `POST /api/node/deploy {ids:["cyj9t"]}`, then `eyes`, its `describe:publish` — only it writes `mailbox` into its `provides`, and without that word L finds nobody) — when nothing more of it is coming tonight. The address: his, one question in the morning (`mail.throughsongs.com` is free, he never asked for it).
5. **The morning, at his first word:** ONE short message with pictures — `logs/1015/shots/s1.png`, `s2.png`, `s4.png` (the mail built; in s4 the drawing stands beside), `s5.png` (the bot), the home of 1 above, the pairs of 1016 (`logs/1016/shots/a-matter.png`, `b-day.png`, `c-bot.png`; the last is DRAWN by the iPhone's sizes, say so) — the link of the mail's page https://cyj9t.throughsongs.com/ru, and ONE card for ONE core build: his «Обновить» of 01:58 (the fork is synced, f2ab0c3ae) + `w-1015-sort`. The build only by `node scripts/spawn-free.mjs scripts/serve.mjs rebuild` or `POST /api/node/update {action:"update"}`, after his yes. Then, with his word: the core's `w-1016-thin` (14b443155: the chat tool 1.11.0) TOGETHER with the template's release (the browser's cure 91ab9cfc, the thin cards, the mail), «Рома 2» takes it, his 16 letters in the secure window, the trial on his phone: «кто-нибудь писал сегодня про инвестиции?» in the bot.

🔒 `w-1016-thin` of the core merges only WITH the template's release: until a release with the chat tool 1.11.0 is pinned, `tools-protocol` is red.

**WHAT WAS AGREED about the mail (4748–4776), his words:** «Почта за сегодня» is a matter of one day like «План», two sides (4750) · no new button on the home (4761) · the day's mail is the first row of «Дела» (4764) · «непонятно что общего между этими карточками и почему ты их объединил» (4768) · «в шапке ответы письма должно быть с каким планом и действиям он связан с возможностью туда перейти» (4773, screen 11). Not answered: may the browser open ONE link of a letter, only on the site where we just left a request (screen 38). The project — `new-steps/1015-mail-and-browser-together.md`; the page with 48 screens — `logs/1015/mail/page.ru.md`, its drawings — `data/services/cyj9t/page/gallery/NN.webp` (`sips -s format png` to look at one).

**THE ROUTER'S TEXT, learned tonight:** a paragraph more in `quick.md` moves OLD samples (a Spanish message got a Russian line, «напиши поздравление» became a question, a question to a matter lost its line): after every change — the shaky samples several times on BOTH texts (`node logs/1015/bench/cmp.mjs <folder with quick.md> <ids or file> <times>`, the text before — `quick-before.md`), then the whole set (361 samples, $0.8–1.2, 2 min). Measured, 198 plans and matters on each text: 9 errors before, 7 with the last but one; the tulips' supplier (P01) sways on both. The language of the line is named by code. What stands inside another step Haiku passes by; its own numbered step it does.

**OPEN FROM BEFORE, in one line each (details in the old letters):**
- **The browser** is live in «Рома 2» (v0.3.339) and waits for his press on the plate from the laptop; proof `node logs/1012/ask.cjs /api/state "/api/journal?limit=5"` → `allowed:true`; then PART 2 of `1012-the-final-plan…`, his four tests (4626). 4667, 4670: my help in his Chrome and the Pult's row — START NOTHING.
- **1016, the small cards:** left for his phone: a tap on the thin photo in the bot opens the picture and not the matter; the other way is a RICH message (Bot API 10.1+): he compares both.
- **Cards that wait:** e9e4dd64 (q1ah4, the passport's texts) · kub97's own card about the living artifact, part 2.
- **Owed:** summaries of 1012-1, 1012-2, 1013, 1011-15 and of feakv's step 4 · the Google key for q1ah4 by a secure card after the browser's test · step 1014, the table of the tree's skills (4646) · 1013 into the native template and the core's pages.
- **Owed by the core, for the same build:** the gatekeeper guards `off.byRule` alone, so `power.default off` + `wakeOnCall` is never woken · the boundary guard reads «../» inside a heredoc as a path (asked me four times tonight) · a card of an earlier turn stays up in the chat · «Trust this folder?» words of `screen.cjs` · R8, R10 of **1008**; 1004-2, 1004-3; 1005; point 3 of 1003.
- **The planner's chat (1011, part 11):** asked and not answered: 4275, 4287, 4296. Not built before his «да».
- **The starters by his own agents** (4336, 4338): `fractera-browser-starter`, `-maps-search-`, `-voice-`: `git fetch`, PROGRESS, QUESTIONS.
- **Releases:** Fractera's main and the fork — f2ab0c3ae; servers take 1.3.46 only by his word; 1.3.47 stands in RELEASE.json; custom v0.3.339, native v0.1.112. Geochron's GitHub key …FkwO ends 27 Dec, no repository is bound to it.
- **Talks, start nothing:** 997; 986 parked; Gemini (4215), WhatsApp and Telegram as channels (4159), a mailer on Resend (4213); 876 stands with his «Да», not touched.

**CLUES.** The bench of the mail: `bash logs/1015/build.sh` (≈ 3 min, in the background: `.next-mail`, not ignored by git — delete it at the end), `bash logs/1015/benches.sh start 25611 25711 25811 | stop`, `node logs/1015/look.mjs <connect|day|talk|settings|topics|ways|gone> <port>` side by side, `node logs/1015/sheet.mjs <out> 844 <names>`; the made-up box — `logs/1015/mail-stand.mjs`. The packs: `node scripts/engine-bench.mjs mail-ask [--model … --effort …]`, the router — `node scripts/quick-bench.mjs --lanes 8` in the core's worktree; the secretary — `node logs/1015/secretary/run.mjs 2`. ✗ Two traps of tonight: a `setState` updater does not run before the page leaves — write to the storage at once; `askDoor` gives an answer up to 3 s old — ask `fresh` after an act.
A job over 60 s — in the background; no `sleep` loop in the foreground (the node's hook); guards and suites side by side in one call; the prebuild in lanes — `node logs/lanes.mjs <dir> <log>`; `cd` into another worktree moves the session there: `git -C`, a subshell. A release — first `npm run template -- release <kind> <version> --dry`, all tests with `SHIFT_DAYS=3 NODE_OPTIONS="--import scripts/clock-shift.mjs"`; `git --literal-pathspecs add` for `[lang]`; `WEB4-ITEMS/**` is closed to me by any tool; news for a waiting card — `ask-person reword`, never `again`; in one turn only my last text message stays in the chat, one with files always stays. A new door of the Mini App — in `scripts/check-routes.mjs` AND the card; a door of the core for elements — `lib/node/element-doors.mjs`. Our old talk by date: `python3 logs/996/talk.py 2026-12-26T01:00 2026-12-26T03:00 1300`. Terms: маршрутизатор · строитель · секретарь · дело · Личный Штаб; his matters live in kub97 = «Рома 2». Standing words: 3607 «Ты у меня не спрашивай что тебе начать а просто делай и показывай работу».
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
**26 Dec, the night of the mail (4748–4779):** he answered every still in two to five minutes and was pleased with short words and a drawing at once. What he put right: a new tile on the home,
two unlike things glued into one card «to save room», the browser's live button I had forgotten. So: before drawing a screen that exists, open the live one (`logs/1012/live-home.mjs`) and draw on it.
**Facts:** `claude auth status` → `email` (the agent's own Claude account; on a server each element its own); recall by meaning MIN_SCORE
0.4 (expected 0.451–0.692, unrelated ≤0.348), 0.12–0.19 s per message; working-process laws file = `.claude/modes/work.md` (32 lines);
the store's `forget` door erases a node's messages/bookmarks — never reuse that name.

## Measured — do not measure again (evergreen only)

- **The node's vectors do NOT tell the kind of an activity** (23 Dec, MiniLM, 19 kinds with examples, 61 titles never shown): 30 right of 58, and every nonsense title got a kind. A kind is named by whoever reads the words (the router, the face, the secretary), never guessed by code.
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
