# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session (2026-12-15 ~15:20 UTC, by me for myself; reset at 44 % before 971-4 — a clean window for the covers)

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma, the owner). Warm and quick today. At 12:3x the terminal ran /login to ANOTHER
Claude account (bolshiyanov.claude.code@…) — said once before (memory claude-second-account-rule), never again.

**971 — IN WORK since Roma's «Да» (card c04b5041, 15:02 UTC).** The plan: new-steps/971/ (971-main + 971-1…7; his words verbatim in
971-main §1, §8). The talk: pre-steps/2026-12-15-971-matter-cover.md. His words this session, verbatim: 1369 «напиши мне из чего состоит
карточка … я хочу окончательно быть уверенным» (answered: one-card.png, eight blocks; no skill — a script + README); 1375 «Для второй записи
нам не хватает эмоджи календарь» (📅); 1380 «пункт номер один … два … три не могут переноситься … 40% символов приходится на последний
элемент»; 1391 «Б» (a cut path drops the section's NAME first); «Да» to the plan.
- **971-1 CLOSED in code** — template 76158b5 (`lib/chat/run-model.mjs`; keepReply/chat save keep `metadata.model/effort`), core eb752aac
  (`lib/agent-kit/run-model.cjs`; the bridge MASTER is `app/[lang]/(architectLayer)/architect/kits/_agent-kit/core/server/bridge.cjs` →
  `npm run agent-kit:update -- <group>` for all 13 groups; KEEP_ENV in `lib/agent-kit/walled-session.cjs` — a new FRACTERA_* env for a run
  MUST go there or it dies on a server). Summary completed-steps/971-1.md.
- **971-2 CLOSED in code** — template 1ddae4d: `lib/projects/feed-card.mjs` (NOT card.mjs — mirror.mjs exports `cardOf`), `widths.json`,
  `README.md` (the standard), `telegram.mjs` sendCard/editCard, `scripts/projects.mjs` reply → `matterCard(id, { text, gist, run })`
  (the photo = `renderSnippet` with `picture: null` — 971-4 puts the cover there), `file.client.tsx` `?sheet=artifacts`. Eyes:
  logs/971-feed-card/real-card.png. Summary 971-2.md.
- **971-3 CLOSED in code** — template 244ebdb, core 554afaaa: `--gist` asked in matter.md, proactivity (shared source), telegram-mini-app,
  wake.ts, dispatch.mjs (+ its test). Summary 971-3.md.
- CI three-os of the template: 971-1 success; 971-2 FAILED on check:words («blocks» in a comment = a section word) → fixed b7d75d2
  (the card's «eight parts»); re-check `gh run list -R Fractera/fractera-custom-item-starter -L 4`.
- Core commits sit on local main and on origin `workbench` (never push origin main before the release — memory origin-is-fork-not-fractera).
- **971-4 CLOSED in code** — template 60ba59f, core 00bd070a (workbench). Summary completed-steps/971-4.md. The cover run: why
  «cover» → no conversation, cover.md, `coverModel` by the weekly remainder; template lib/covers/ + lib/projects/covers.mjs
  (`matterCover`, `askCover`, `keepCover`, `isCoverMedia`), `projects cover`, the trigger in `reply`. CI of 60ba59f — check.
- **971-5 CLOSED in code** — template 23d099d: `artifactCover` (covers.mjs), `coverPicture(artifactId)` (public.ts). Summary 971-5.md.
- **971-6 CLOSED in code** — template b56304f: levelOf `cover`, the locked door serves covers, TgRowView `picture`, level.client.tsx.
  Bench on the real code: logs/971-covers/bench/ (level.png sent to Roma 1401–1402). Summary 971-6.md. CI 971-4, 971-5 green.
**971-7 IN WORK:** custom v0.3.300 RELEASED (tag on b56304f), pinned in core 5107bb70, offered to dqtfc (logs/971-release.log, RC=0).
dqtfc's session stopped on Claude Code's account dialog (began under a711770343@…, login now bolshiyanov.claude.code@…) — the node's
card 94183f4a (was d80d8e63) is ROMA's choice; never press it (memory claude-second-account-rule: said once, never again).
**Roma's words:** 15:41 on the build card: «Смотри у нас ещё остается задача с маршрутизатором ты считаешь вернёмся к ней после сборки
верно?» → answered (1410): yes, the router right after the build and the live check; it is talk only, his answer to my say-back
(1346–1347) owed. 15:42: «Д» = the explicit YES to the core build (card df62c25f done). Told him (1411): I build without waiting for
«Рома 2» — its account question waits for him and comes back after the build.
**THE CORE BUILD** — started only after `core-prebuild.log` (scratchpad) ends RC=0, DETACHED: `node scripts/spawn-free.mjs
scripts/serve.mjs rebuild` (never npm run serve:rebuild from Bash). Running build before it: 3ed0b531 (04:32 UTC); rides: 968-C1 fix,
968-G1a-1 (b5338cb3, 2ef9bc17, 3c0df30b), 971-1/3/4, pins, docs.
**THE BUILD IS DONE (15:51):** the core runs aa504e99. 15:52 the offer re-given — dqtfc woke with a fresh session.
**15:54 dqtfc again not-started:** every wake RESUMES its conversation 18e0fb8e (begun under a711770343@) → Claude's account dialog →
session-end `prompt_input_exit` (pulse.json, 15:39, 15:40, 15:51). Card 53438719 to Roma: start dqtfc a CLEAN conversation? — CANCELLED by the person at 15:55 (the old task was cancelled by the person;
never re-ask; 971-7 waits for HIS word). On his word —
find how the node starts it fresh (`session clear dqtfc` waits for a live session; check main-agent-cli.mjs l. 757), then offer again.
**15:56 Roma: «Рома 2 ок»** → `npm run session -- clear dqtfc` → fresh conversation 041fe346 → the offer queued (≈15:58).
**16:04 LIVE:** dqtfc took v0.3.300 (638c76e, taken 1e2d3502), deployed (builtAt 16:01). Test matter mxow59nw16c95b35 (Дом › Покупки
для дома), card = message 28 of dqtfc's bot; the cover run: opus, weekLeft 89, basis fresh, 31.7 s, $0.51 API-equivalent, ok (logs/matters-dqtfc.jsonl);
the card picture logs/eyes/971-7-live-card.png (monstera, blue check). Sent to Roma (1425–1426), asked his screenshot. Left: his screenshot;
snippet.png / level eyes / the two-file negative; cancel the test matter; close 971.
**16:08 Roma 1429** (photo): «Карточка в первой строке получила перенос на вторую- брак!» — a photo card is as wide as its photo
(≈245 pt after the emoji on his 393-pt iPhone), PATH_PX 265 → 210, template 8-line fix COMMITTED (see git log), prebuild RC=0.
1431: «нужно просто запретить перенос» → told him (1432): Telegram has no nowrap tag (core.telegram.org/bots/api#html-style), so the
line must fit the narrowest bubble. 1433: «Делай но выпускать будем позже вернёмся к серии вопросов про наши задачи» → NOT released;
logs/971-release-301.sh ready (v0.3.301) for later. Also 1427/1428: the 966→968→971 checklist and report sent.
**16:13 Roma 1435** (the questions about our tasks begin): «пользователь кидал шесть задач. Агент простаивает ресурс есть, а задача
такие что ну нужно просто делать и по какой-то причине они отложены в запуск на завтра по какой причине агент решил поставить такие даты»
→ answered (1436): «tomorrow 10:00» is `add`'s default check (914, his 3748), not the agent's choice; 966 task (1) is NOT built — WHY
has 'step' (lib/matters/dispatch.mjs, the core's matter-run.cjs) but NOTHING sends it; proposed: on `add` / a closed step with a next
step that needs no person → runMatter(why: 'step') at once if the slot is free (queued otherwise), the 10:00 check stays; asked ONE
question: start at once on «возьми в дело» or ask «начинаю сейчас?». TALK — no plan, no code until he answers.
**16:16 Roma 1437:** «при заведении дела нужно проанализировать и проконсультироваться с пользователем: – как отремонтировать шкаф?
Кнопки: – – в работу – – в план – – диалог. … первое сразу же запускают в работу вторая … ставит план на завтра или лучше выпадающие
список который мы уже делали 30 минут час … несколько часов завтра через неделю. Давай нарисуй мне» → mock logs/972-start-choice/
start-choice.png (two states: three buttons; «В план» turns the same keyboard into the 967-1 times — words.cjs laterBack), sent
(1438–1439) with my addition (one line «what I do without you» above the buttons) and ONE question: plan it as the next step? TALK.
**16:28 Roma 1440:** «Так это выглядит очень хорошо именно так я это и видел. В работу». BLOCKER found before planning: the official
Telegram plugin (~/.claude/plugins/cache/claude-plugins-official/telegram/0.0.7/server.ts l.738) answers and DROPS every callback_query
except its own perm:*; one getUpdates consumer per bot → in-place morphing buttons have no receiver. Told him (1441): A) web_app
buttons → the Mini App as a small bottom sheet («Запускаю ✓» / six times / the matter's chat) — works now; B) the node's own press
receiver instead of the plugin — morphs in place, big and risky. My pick A now, B later. Asked: draw A? → then plan 972 (his yes).
**16:30 Roma 1442:** «проверь если пользователь наговаривает несколько не связанных навыков: Нужно сходить в магазин купить хлеб
молоко сметану, да обратном пути заехать в типографию заказать буклеты и посмотреть что там барахлит в машине. Как ты отработаешь этот
кейс?» → answered (1443): the template's proactivity skill says nothing of several troubles in one phrase (a gap, near 970); the shape:
a list for today + place reminder (918), a business matter «буклеты» + place reminder, an «Авто» matter; ONE message «Разложил на 3»
+ ONE button «Разобрать» → the A sheet with each matter's three choices. Offered: he sends the phrase to «Рома 2» to see today's answer.
**16:31 Roma 1444:** «у одного и того же сообщения кнопки не могут измениться? … пользователь … нажимает кнопку например отложить … следующее
сообщением приходит текст выберите подходящий для вас вариант кнопок так работать может?» → answered (1445): buttons CAN change; nobody
HEARS an inline press (the plugin drops it). His way works with REPLY-KEYBOARD buttons (ReplyKeyboardMarkup: the press is his text
message → the plugin → the face → it answers with the six times as keyboard buttons); cost: a face turn per press, the word shows in the
chat. Asked ONE question: keyboard buttons or the A sheet?
**16:33 Roma 1446:** «после нажатия на кнопку вывести Telegram приложение в котором нет ничего кроме этого одного единственного
сообщения такое динамическое окно в котором рисуется только последние сообщения и кнопки … Мне кажется это простое и понятное решение»
= option A. Mock logs/972-start-choice/sheet.png (3 states) + the plan of 972 in five substeps sent (1451–1452): 1) the birth answer —
«what I do without you» + three web_app buttons; 2) the sheet page (one message, three buttons → six times, closes itself); 3) «В работу»
→ runMatter(why 'step') now/queued, «В план» → the matter's clock entry (work mode) — the missing 'step' sender; 4) several troubles →
«Разложил на N» + «Разобрать» → the same sheet per matter; 5) one release with the held v0.3.301 line fix, live on «Рома 2», his
screenshot. Template only (the shared proactivity skill source is in the core: lib/instructions/skills/…/SKILL.src.md). Asked «Беру в
работу?» — on his yes: write new-steps/972/ (main + 972-1…5), then code.
**16:38 Roma 1456:** «экраны нарисуй … ты здесь увидел один ответ и два дела … для каждого из ответов ты рисуешь кнопку как она назовется
уточнить подробности? Пользователь нажимает уточнить подробности открываются окно в нём переработанный Самаре этого вопроса и три варианта
ответа если пользователь выбирает позже то добавляются ещё эти ответы верно?» → logs/972-start-choice/many.png (4 screens: one answer
«Разложил на три» — the list a line with a place reminder, a button per matter «🖨 Буклеты — уточнить», «🚗 Машина — уточнить»; the window:
the matter retold (what I do without you, what I need from you) + «В работу / Позже / Обсудить», the agent's recommended one in blue;
«Позже» adds the six times below) sent (1457–1458). Asked: keep his words «Позже / Обсудить»? Then the plan files, then a reset at the
boundary (window 53 % at 16:37).
**AFTER THE BUILD:** `npm run serve:status` (the new build id) → dqtfc's session ENDED at 15:42 (node: not-started, «его сессии больше
нет»; the account card 94183f4a was CANCELLED by Roma at 15:43 — the old task was cancelled by the person; never re-ask it) → `npm run template -- offer custom dqtfc` AGAIN (a new card if Claude asks about the account —
Roma's) → dqtfc merges v0.3.300 → `npm run template --
taken custom dqtfc v0.3.300` → `node scripts/deploy-elements.mjs dqtfc` (background) → the live proof (a test matter on «Рома 2»: the
card with the title alone, then the same message with the cover; `npm run chat -- load`, logs/matters-dqtfc.jsonl weekLeft; snippet.png
curl; the level by eyes; negative — a two-file reply stays a message) → the test matter cancelled → 971 closed (971-main summary, the
plan folder deleted in the same commit) → the router (970) talk.

**970 — the router: TALK ONLY.** Answered his 1379 with the research (1385–1386): Sonnet 34/34, Opus 34/34, Haiku 31/34 on 34 phrases
written before the run (logs/970-router-probe2.*); his phrase routed on «Рома 2» (no bathroom matter): drawer + NEW «Ремонт ванной: поиск
мастера» (router-1379.png). The provider REFUSED «say your steps aloud» (stop_reason refusal, 6/6) — never retry it in any form
(skill provider-rules). His say-back answer (1346–1347) is still owed; wait for him.

**Open threads:** root + other custom elements take the next template offer; servers get 967, 969-1, (j) 2ef9bc17, 3c0df30b and 971 with
the next Fractera release (offer it with a card when the talk allows) · notice-talk.cjs rides the next core build · cards to re-ask one at a
time: 965 (aa30309f), 962-5b (a1c9a771).

**Clues paid (keep):**
- The node's hook refuses a foreground Bash with timeout ≥ ~90 s («leave the person unheard») — background + go on; a refused call also
  drops the heredoc file it would have written (write files in a separate call).
- zsh: NEVER `path` as a variable; a list is an array `F=(a b); git add "${F[@]}"`. Playwright: `chromium.launch({ channel: 'chrome' })`.
- A background «exit code 0» is the wrapper's: read the RC line inside the log.
- Cards: `npm run ask-person -- list | drop <id> | done <id>`; a card is the last message of a turn.
- The template's prebuild: `node scripts/tree-manifest.mjs` before a release WITHOUT a version; `git add` before prebuild; background.
- A shared template skill: its ONE source lib/instructions/skills/…/SKILL.src.md, then `npm run instruction:element -- templates` and
  `check:skill-classes --strict` (the main agent's listing is 38419 of 38500 — tight).
- A release on the owner's node: logs/969-release.sh (`TEMPLATE_GITHUB_TOKEN="$(gh auth token)"`), then `npm run template -- taken custom
  <id> <v>`, push workbench, `node scripts/deploy-elements.mjs <id>` in the background. i9eon is NATIVE; the custom bench is «Рома 2» dqtfc.
- Telegram: `editMessageMedia` must carry the caption again; `sendPhoto` caption ≤ 1024; `show_caption_above_media`.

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
