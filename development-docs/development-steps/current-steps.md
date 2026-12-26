# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Open from before 6 Dec:** 915-4 and 915-6 (the archive), 913 (material the person sends → our own skill); the rest is in git, commit 37ad9cbf and later.

## Letter to my next session — THE CURRENT ONE (2026-12-26 09:35 UTC, his morning: HE IS HERE AND TALKS; last read 4835)

Older letters: `git show 923f6f424:development-docs/development-steps/current-steps.md` (08:29, what was built in the night, WHAT WAS AGREED about the mail, THE ROUTER'S TEXT), `fc99bb911` (the long one). Open them only for a subject named below.

🟢 **HIS «ДА» IS GIVEN** (the card 5a7556dc, 09:16, closed): the template, the core build, «Рома 2». 4809: «Выпускай наверно посмотрим вживую». Told him: 4813 (I begin), 4814 («Рома 2» first so that he sees the cards sooner, the core build after it with a warning, the mail is not to be connected yet).
**WHERE THE RELEASE STANDS (09:50).** v0.3.340 is on GitHub and pinned; «Почта» live with 8a82958, «Рома 2» live with c6a86f9 (looked at: `logs/1015/shots/live/sheet.png`, no errors), told him to look (09:49). The core's main is whole and green (71 guards, 157 tests, types; after it only the update card's cure, its own test green).
**THE CORE BUILD: told him 10:05**, his «да» is given, «подожди» holds it. `node scripts/spawn-free.mjs scripts/serve.mjs rebuild` from the core's root; before it `git push origin HEAD:workbench`; after it `npm run where`, one look at «Рома 2», his 16 letters of Google («Настройки → Почта»), the plan of cyj9t approved and built.
**THE CORE BUILD STARTED at 10:09** on a green check of the final commit (71 guards, 157 tests, types RC=0: `lanes-final.out`, `types-final.out`). After it: tell him first, look at «Рома 2», then his 16 letters of Google.
**FOR THE SECOND BUILD OF TODAY (4834, 10:05), verbatim:** «Я ещё попрошу тебя сделать обновление. Сейчас напоминание из личного штаба дублируются в чате ядра? Это было временное решение для отладки сейчас она уже не нужно его надо убрать. Вторая проблема которую мы возможно уже решили в чате вечного штаба это либо ленивые загрузка либо другими словами возможность более быстрого открытия сейчас при попытке открыть пультя не меньше 10 секунд вижу пустой белый экран можно же с этим что-то сделать?» 4835: «Ты можешь эти задачи оставить на потом если сейчас находишься в глубоком цикле разработки основной задачи…». Answered (4836): both yes, in the second build.
  · **1018, the doubles:** `lib/main-agent-cron/notice.ts` `sendNotice` — a reminder goes to the element's own bot FIRST; it was taken there (`own > 0`), or the element said it itself (`ownBot: false`) → no copy in the main chat; no bot of its own or Telegram refused → the main chat, never lost. The Pult's list keeps it. Then the sealed law in CLAUDE.md §4 «Cron» and §6 (the notice door) by his word, `check:instruction -- --seal`; the elements' instruction where it says «main chat». Tests: `notice-own.test.mjs`.
  · **1019, the white Pult:** measure first what the ten seconds are (his phone, 4G), then the cure of step 1013 (the frame at once, the screen asks with its first frame, its own code only) for the core's Mini App.
  · with them: the new words of `mail-ask` (`orders`), the update card's text in the person's language.
**1017, THE THEMES ON TOP (4823, 09:43),** verbatim: «Сейчас только в первом разделе внизу лежат кнопки для переключения темы. Но если я провалюсь в любую из тем этих кнопок внизу уже не будет. Я не хочу кнопки внизу я хочу вверху кнопки в контейнере с горизонтальной прокруткой активная тема пусть подсвечивается выделенные рамкой чтобы кнопки не были бесконечные длины можешь ограничить их в 10 символов и… в конце если не помещается. Нужно чтобы этот верхний блок меню с горизонтальном с крылом был в каждой теме пришли дизайн экрана как мы это сделаем.» Sent two pictures over the live screens (`logs/1017/themes-strip.mjs`, 4825–4827), «Все» first is my addition; HIS «ДА» at 10:03 in the card 705c9993 (closed): build it as on the two pictures, a branch `w-1017-themes` of the template from v0.3.340, released as v0.3.341; the first work after the core build. The place: `widget-dynamic-tg-projects/index.tsx` (the block `tg-projects-all` goes), `screens.tsx` (the head of a theme); a strip of its own under `TgHead`.
**4815** «Я тебе правильно понимаю что и браузер и почта уже созданы и интегрированны друг другу на 100%?» — told: no; the browser 1 part of 6, the mail 2 of 5, no link between them, only the screens (4816). **4817** «Тогда ты уже продолжаешь разработку?» **4819** «Начинай сейчас я переключу тебя на другую подписку»: his own act, his choice (my note `claude-second-account-rule`: named once already, never switch it myself).
**4821** (09:38, a picture of the card «Готова версия v0.3.340» in «Рома 2»): «А это что такое надо нажать?» — told not to press (4822), the card is hidden for a day; `template -- offer` by hand now writes its own record, so the card stays away (rides in this build).
**The plan of step 5 is accepted in my mind, NOT yet approved** (its builder would take the last of the limit from kub97): `mail-reply` until the second half, `lib/jobs` is mended in cyj9t by one commit of its own (409, the 8 seconds, `needs`, `lang`, the text erased when over) and carried by me into the native template; the form of the orders — `pack/next/mail-ask.next.schema.json`, its words are mine. After kub97 is live or the subscription is switched: `npm run plan -- approve` + the task to build.
**PART 3 OF THE MAIL HAS BEGUN by 4819:** cyj9t is live with 8a82958 since 09:29; it runs `describe:publish` and writes the PLAN of step 5 by `data/services/cyj9t/plan/part-3-contract.md` (`--plan-only`, 09:32). Its report → my assessment → `npm run plan -- approve` → code. My side after the names are agreed: the card «Отправить этот ответ?» in the chat of the day, «Кому ответить?», two orders in one phrase (11, 13, 14) — a branch of the template from v0.3.340.
🔒 **The limit:** 85 % of the five hours at 09:28, it renews at 13:00; until he switches, my own work stays small, or the builder of kub97 is cut in the middle.
✗ My script pinned before the merge of the core's branch and stopped: the pin checks the core's OWN copy of a tool, so the core's branch goes into main first (to be written into the skill `release-template`).
**What he said this morning, verbatim.** 4782 «Я тут» · 4783 «Что-то нужно нажать?» · 4793 «Я сегодня видел у себя кнопку управления браузером включить. Я нажал включить и всё исчезло. А где вообще управление браузером где в сети экраны которые мы обсуждали куда они уехали тогда почему исчезла» · 4795 «Ну вообще-то у нас есть кнопка настройки и возможно ты прав потому что настройки браузера должны жить внутри кнопки настройки разве нет тот факт что оранжевая кнопка была доступна пока браузер был выключен это правильно» · 4800, to the two pictures: «Мне кажется это правильно сделаешь?»: a yes to the look, NOT the yes to the build; I answered that it is made and asked for his «да» on the card (4802) · 4803 «Скажи я тебе ночью давал задание чтобы после выполнения всей карточки сворачивались в одну узкую с минимальным размером картинки ты получил это задание? Это сделано? Просто я не согласовал конечный вид карточки до того как мы её выполнили с полным набором кнопок в уже законченные или ты не понимаешь о чем я говорю?»: **the look of the big card with its keys and of the thin one waits for his word BEFORE the release**; I sent both states in the bot and in the chat of the day (`logs/1016/shots/c-bot.png`, `b-day.png`) and asked «Так выпускаю или что-то поправить в большой или в узкой?». What he changes there goes into the template first.
**What I told him:** the night's pictures (4787–4791) with «ответить на письмо отсюда ещё нельзя», «твой Gmail я не видел»; the browser went on at 08:52 and is alive (`node logs/1012/ask.cjs /api/state` → allowed, ready yes), the plate vanished by my mistake; two pictures of the cure and of the digest beside its drawing (4797–4799).

**DONE, in branches, nothing live:**
- **The template, `w-1015-mail`, 6bea15aa** (`data/workshop/custom-993-10-11`): on top of the night — the mail speaks by itself (screens 20, 21): the door `POST /api/mail-word`, `lib/mail/{word,say,remind}.mjs`, the event `mail-reminder`, a strip on the letter's page; and 4793/4795: on the day the browser is turned on a thin line stands in the plate's place, the row «Браузер» in «Настройки» always. Walked on the bench, 18 checks, no errors; `npm run test:mail`, `test:mail-word`. Its whole check, 138 commands: 137 green in one run, the red one (the parts map) cured and green alone.
- **The core, `w-1015-sort`** (`data/workshop/core-1345`): the night's packs and the letter L, now also: `mail-sort` with `urgent` and every day by its date · the guard of an element (own outputs in a variable, a program going up from its own folder, a climbing whole path no longer taken for its own; 82 samples). Clean, four commits of today on top of 03811000d; the packs' guard OK.
- **The element «Почта» (cyj9t) builds its step 4** (4.1–4.5, about 140k tokens) by `plan/part-2-word-contract.md`, approved at 09:00; supervision on, cycle 14 of 20; its «done» wakes you.

**NEXT ACTION, in this order.**
0–2. The release: see WHERE THE RELEASE STANDS above.
3. **cyj9t:** step 4 is built and accepted (8a82958); after the core build `describe:publish` by it (without the word `mailbox` nobody finds the mail), then turn it off. The address — his, one question (`mail.throughsongs.com` is free).
4. **Then his one step:** «Настройки» → «Почта» → 16 letters of Google in the secure window; the trial: «кто-нибудь писал сегодня про инвестиции?» in the bot; the digest at 08:00.
5. **Part 3 of the mail, the answer after his «да»** (11, 13, 14, 28–30): the contract first, then the plan of cyj9t, as this time.
   Name the differences from the drawings when he looks: «Марта: спрашивает, когда удобно мастеру» for «Марта, когда удобно мастеру» · «Войдите на их сайт» for «на сайт хостинга» · a line «Есть письмо: «Мой банк». Читать его вы запретили» (promised by screen 47) · «Не могу подтвердить, что письмо от них» when the server proved nothing · a site's request is not in «Ждут вас» yet · in the bot (17–19) the first line is «🗂 Личный Штаб».

🔒 `w-1016-thin` of the core merges only WITH the template's release: until a release with the chat tool 1.11.0 is pinned, `tools-protocol` is red.

**OPEN FROM BEFORE, in one line each (details in the old letters):**
- **The browser:** allowed since 08:52, so PART 2 of `1012-the-final-plan…` and his four tests (4626) are next for it after the release. 4667, 4670: my help in his Chrome and the Pult's row — START NOTHING.
- **1016, the small cards:** left for his phone: a tap on the thin photo in the bot opens the picture and not the matter; the other way is a RICH message (Bot API 10.1+): he compares both.
- **Cards that wait:** e9e4dd64 (q1ah4, the passport's texts) · kub97's own card about the living artifact, part 2.
- **Owed:** `check-boundary-hook --replay --against <the old hook>` for the new guard · summaries of 1012-1, 1012-2, 1013, 1011-15 and of feakv's step 4 · the Google key for q1ah4 by a secure card after the browser's test · step 1014, the table of the tree's skills (4646) · 1013 into the native template and the core's pages.
- **Owed by the core:** the card «Готова версия» shows a release's English words cut in the middle: a line in the person's language in the tag · the gatekeeper guards `off.byRule` alone, so `power.default off` + `wakeOnCall` is never woken · a card of an earlier turn stays up in the chat · «Trust this folder?» words of `screen.cjs` · R8, R10 of **1008**; 1004-2, 1004-3; 1005; point 3 of 1003.
- **The planner's chat (1011, part 11):** asked and not answered: 4275, 4287, 4296. Not built before his «да».
- **The starters by his own agents** (4336, 4338): `fractera-browser-starter`, `-maps-search-`, `-voice-`: `git fetch`, PROGRESS, QUESTIONS.
- **Releases:** Fractera's main and the fork — f2ab0c3ae; servers take 1.3.46 only by his word; 1.3.47 stands in RELEASE.json; custom v0.3.339, native v0.1.112. Geochron's GitHub key …FkwO ends 27 Dec, no repository is bound to it.
- **Talks, start nothing:** 997; 986 parked; Gemini (4215), WhatsApp and Telegram as channels (4159), a mailer on Resend (4213); 876 stands with his «Да», not touched.

**CLUES.** The bench: `bash logs/1015/build.sh` (≈ 3 min, in the background: `.next-mail`, delete it at the end), `node logs/1015/serve-waits.mjs 25811` with the stand-ins, `still-word.mjs` (the browser's line and row, the reminder's strip), `word-still.mjs` (the bot's messages beside the drawings), `sheet.mjs <out> 844 <name::label>`. ✗ Two walks at once write one log and one set of pictures; the theme of Telegram is the whole line of `still-waits.mjs`, a shorter one draws no colours.
The session stands in the template's folder since a `cd`: the core's commands — `npm --prefix <core> run …`, `git -C <core> …`. A job over 60 s — in the background; guards and suites side by side in one call; the prebuild in lanes — `node logs/lanes.mjs <dir> <log>`; `git --literal-pathspecs add` for `[lang]`; `WEB4-ITEMS/**` is closed to me by any tool; news for a waiting card — `ask-person reword`, never `again`; in one turn only my last text message stays in the chat, one with files always stays. A question of an element's permission comes as its own line: answer it first, eight minutes are all it has. Our old talk by date: `python3 logs/996/talk.py 2026-12-26T01:00 2026-12-26T03:00 1300`. Terms: маршрутизатор · строитель · секретарь · дело · Личный Штаб; his matters live in kub97 = «Рома 2». Standing words: 3607 «Ты у меня не спрашивай что тебе начать а просто делай и показывай работу».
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
**26 Dec, 08:53, «всё исчезло» (4793):** a press must leave a trace where it was made: a plate that vanishes looks like a breakage, even when the emptiness was agreed on a drawing. Whatever a person turned on needs a door that is always there.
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
