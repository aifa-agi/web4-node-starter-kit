# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Open from before 6 Dec:** 915-4 and 915-6 (the archive), 913 (material the person sends → our own skill); the rest is in git, commit 37ad9cbf and later.

## Letter to my next session — THE CURRENT ONE (2027-01-02, 03:02: HE WALKED THE WHOLE ROAD; THE HINT WITHOUT THE KEY AND THE PERMISSIONS OF SITES GO LIVE NEXT; THE LIMIT IS NEAR)

Rewritten at 03:02. The fuller letter before it, with every word of his evening: `git show 9fe6bcd42:development-docs/development-steps/current-steps.md`. The steps: `new-steps/1043-the-number-of-the-hq-and-two-roads-of-the-browser.md`, `new-steps/1045-the-mail-on-the-new-native-template.md`.

**LIVE:** `e7xco` 1.8.3 (37c9732, built 03:35:52 UTC) · `kub97` 6948e338 (built 03:20:16 UTC).

**THE LIMIT FIRST: 79 % of five hours at 02:58, it was 68 % at 02:46; the reset is at 06:30, the week 19 %** (`npm run where` prints it). My own window of 265 thousand at max effort ate most of it. So: a small window, several acts in one call, no long reading. The hint and its deploy go first. `rxknt` was told to finish part 1, commit and rest until my word after 06:35. My own work on the starter goes on after 06:35 too. He is told of the rest of the mail in the next message.

**0. HE PASSED, 02:48:30 to 02:49:52, by his own hand:** the barbershop, five steps, 82 seconds, «Готово. Это был тест…», the letter came in Russian. His words:
- 6931 (02:50): «карточка которую ты показываешь имеет картинку на которой нарисована кнопка а я её принял настоящую кнопку и пытался на неё нажимать … Просто в этой картинке подсказки убери чёрную кнопку и все будет нормально».
- 6933 (02:53): «кроме того что экран … рисует фальшивую кнопку все остальные процессы отработали без претензий … с этого места у тебя будут все экраны для того чтобы: – отредактировать документацию на нативном шаблоне браузер, – перенести всю сделанную работы по активации браузера в нативный шаблон – перейти к доработке ограничений сайта на личном штабе».
- 6934, 6935: does the letter go out in all nine languages, and in which one would it come to a Spanish interface? Answered in 6939: in Spanish, by the language of the page, which the HQ opens by the profile. Checked: 18 addresses answer 200, the page sends `lang` to `/api/test-booking`. NOT checked: the letters of the other eight languages; promised to put that check into the task for the server.
- 6937 (02:56), the phrase in the common chat: see 2.
- 6942 (03:04): by his own hand, `/pt/test-barbershop`, the same mail, «письмо не пришло», the page said «o e-mail não foi enviado». Read from the records: with his mail the booking had already ended twice that day (01:55, 02:49), my own limit is two letters a day to one address; the door answers `{"sent":false}` without a reason. 6944: he has asked the server too. Answered 6947 with the file for the server `data/main-agent/files/fractera-ai-letter-limit.md` (the reason from its journal, the reason on the page in nine languages, the eight letters). The true reason is NOT proven until the server says it. **6949 (03:07): «Да всё верно забудь это не твоя работа сервер сам починит» → off my list, the letters of the other languages with it; not asked about again.**
Told him in 6932: the old tab of the house is mended since 02:52, not proven by his own opening yet → at his next opening read `node/browser` in `logs/web4-out.log` (ok, or not-found for six seconds at most) and which house tab is in front.

**1. DONE: the hint and the permissions of sites are LIVE**, kub97 6948e338, built 03:20:16 (the check 826 s, the deploy 500 s); the new words are in what the live pages serve, the drawn screen itself not seen by eye (`npm run eyes` only when he is away from his Chrome).
- He was told at 03:24 how to try: `/browser` → «Разрешения по сайтам» → «Ресторан, тест» → «Проходить шаги самому», then the phrase to the bot; said as not walked: his real Chrome, English, rare screens. At his walk read `requests/ended/<day>/kub97`.
- **6955 (03:28): «Экран настроек работает прохождение не работает».** He turned all three switches on and sent the wish at 03:26 (Sunday, 11:00, two, non-smoking: understood right). `chrome/list` was refused twice (03:27:11, 03:27:34: `claude_silent`, «not asked»: Haiku ended without calling its tool; once before on 1 January, 20:03), the third (03:27:49) was fine, no show was opened. The mending went to `e7xco` at 03:31: `1043/order-list-again.md` (one second run by itself, the closing words into the record, ten real lists), 1.8.3. **Reported 03:35: 37c9732, 1.8.3, the cause not found (20 real lists in a row without a miss), the second run seen only with the stand-in; LIVE since 03:35:52 (1.8.3); he was told at 03:37 to send the phrase again. WAITS FOR HIS SECOND TRY.** Was: `sh logs/1043/live-one.sh e7xco 24702` when nothing runs in `requests/now/kub97` → write him that he may try (told: 15 to 20 minutes, 6958 or so). His walk is followed by `node logs/1043/walk-watch.mjs <ISO from> <minutes>` in the background.
- **6960 (03:44, a photo): he typed the phrase into the COMMON CHAT of the Mini App (03:42).** Its router knows only projects: it made the matter «Столик в ресторане» (tomorrow, 11:00) and asked how long and when. The booking is known only to the agent in the talk with the bot (skill `book-on-a-site`). Told him (6961): send it as a plain message to the bot; promised ONE plan after 06:30 for the common chat: the wish to book AND the window by a phrase, 2(a); the core build is asked apart. His matter is not touched.
- **6962 (03:45): «был вызван режим планировщика … правильно задал первый вопрос сколько времени я проведу в ресторане но очевидно что при втором вопросе у нас сломалась последовательность … мы зашли в тупик или … состыковки?»** Answered 6963: a missing bridge. The planner took out the act «Забронировать столик» and asked WHEN to do it. Proposed: 1) how long → the event stands in the day; 2) in the place of «Когда?» the HQ books in the browser at once by the permissions (the third switch, «Проекты могут записывать здесь»); 3) the outcome comes into the matter. **Asked: is this order right? It shapes the plan of 2(a)**; whether a project's wish already has its road in the code of the HQ is to be read in that plan.
- **WAITS FOR HIS WORD:** an optional question he said nothing about: stop and ask as today, or pass over and say it in the summary (my leaning).
- `kub97` has ended its turn; the next task of it is 2(a).

**2. HIS ORDER AFTER THAT, told him in 6939, each with a plan before the code, after 06:35:**
(a) **The window by a phrase in the chat** (6937): «обновлённая инструкция для общего чата чтобы он умел вызывать окно для выбора браузера то есть пользователь буквально должен сказать в каком браузере я сейчас работаю а в ответ получить информацию о том что в браузере который сейчас доступен … всплывёт окно для подтверждения то самое которое у нас всплывает в момент подключения браузера и пользователь может увидеть нескольких браузерах или на нескольких компьютерах и на каком он выберет тот и станет основным … Мне кажется мы ставили это задачу если нет планируешь разработку». It was never ordered (looked through the orders and the memory). My reading, told him: the house opens on every connected computer, where he presses the black key, that browser becomes the main one. To settle in the plan: he wants no second press on the phone, but `/api/node/press` is signed only from a Mini App launch → may the HQ's own page alone be opened by the person's own words in the bot? `chrome/list` needs no press, so the answer can name the computers at once. «Открыть на всех» is led by the server already. The phrase is read by its purpose in any language (the quick router of the HQ). `--plan-only` to `kub97`, the press to `e7xco`.
  **To (a), since 6960:** the same plan carries the wish to book from the common chat: the router of the core (`lib/instructions/element-v2/router.md`, its schema and bench: no desk for it today, `element` names «the browser», `new` names «an order») and the hand in the HQ that takes it; «закажи столик» must work in both places.
(b) The guide of Browser-use (`e7xco`) with the real screens of the connection and the show. (c) The connection itself moves into Browser-use (his 6593, 6603): a plan to him first.

**3. THE MAIL (step 1045; his «Разрешаю» 02:17, 6916 «в параллель»).** `rxknt` «Почта, новая»: its plan assessed «partly» and approved 02:51, parts 1 and 2 given 02:51, made-up mailboxes alone; its permissions so far are all in its own folder (a relative import inside a replaced text is a false alarm: read the whole call, allow). **Part 1 is done, 2c231e3 (03:08)**: the set 36 of 37, the red one is the 50 ms limit of `lock.test` under load (52), green alone. Part 2 is half done, unproven, in its `git stash`; its own letter stands in its `current-step.md`; its agent is closed at 03:10. After 06:35: a fresh session, «part 2, go on by your letter». It counts 22 codes for `own/refusals.json`, not 16.
**The starter's v0.2.3**, clone `data/workshop/fractera-native-item-starter`: **`who` is DONE, bc462b0** (18 of 18, four spoiled copies red). LEFT, the decisions:
- **Refusals of our own**: ONE file `own/refusals.json` for the element: code → `{ status, whose, taken, means, todo, hand?, retryAfter? }`, a code of the common table refused by `read.mjs`; `own.mjs` writes it into `own/index.mjs`, `createRequests({ refusals })` lays it beside the table. Who reads `REFUSALS` and must see the joined one: `refusals.mjs` (`refusal`, `refusalOf`), `envelope.mjs` `viewOf`, `totals.mjs` (`refusalsOf`, `handsOf`), `keeper.mjs:122`, `requests.mjs` (`refused`, `contract`), `own.mjs` `cardOf`, `lib/site/facts.mjs`, `lib/site/texts.ts`, `tool-try.mjs`. New words in `guide/how-it-works/refusals.md`. `rxknt` was told this shape.
- **`own/checks.json`**: a list of lines, only `own/….mjs`, joined in `checksOf` of `scripts/prebuild.mjs`; `--released` leaves tests out; a test of `own/` not on the list is named in one line, not refused. See whether `scripts/proofs-by-zone.mjs` of the core takes them.
- **`own/clock.mjs` with `tick()`**: called in `checkMinute` of `lib/cron/runner.ts` after `automationOn()`, never two at once, a throw is logged; through `own/index.mjs`.
- **`own/addresses/<name>.mjs`** → `/api/<name>`: a map of the method → the tool, the old body → the envelope, the answer → the old body. The asker is the key's (`knocks`). Names in `own/addresses/registry.json`, read by `lib/auth/doors.ts`. The old doors for the shape: `data/services/mail/move/tree/app/api/mail*`, `jobs`.
Then the release by the skill `release-template`, `own:version` and the whole prebuild; the tag goes by HIS press, a card then. Parts 3 to 6 of the mail wait for it.

**4. THE NEXT CORE BUILD, by his own yes, carries:** the pack `wish` (`data/services/kub97/1043/pack-wish.md`; `PACKS` of `lib/agent-kit/decide-run.cjs`, its files in `lib/instructions/element-v2/`; until then a wish typed into the browser window is not understood, a wish to the bot is) · G1, 8cb17cc73, HQ 00 first in every list · **his own Chrome named by its process number** in `lib/node/browser.cjs` (every script says `tell application "Google Chrome"`, so macOS picks any process of it; the road: the binary without `--headless`, `--user-data-dir`, `--remote-debugging-*`, addressed by JXA `Application(<pid>)`, more than one left → `rival-browser`; the proof needs a headless rival, so only when he does not walk) · the packs of the mail.

**5. STANDS, nothing of it pressed on him:**
- Not found yet, told him: he counts about 30 s between the questions of a site, the records say 7 to 9 s a move. Look at the next show: the engine beside the times of the HQ.
- Open questions: the maker of pictures, with every node or in the marketplace (6855) · prices of servers with a graphics card (6859) · the talk in the chat, `talk-1.png` (6816) · the third switch «Отправлять без моего слова» stands on the agreed `sites-1.png` · a living line over the terminal of the HQ (6769).
- The server: 6731 the test of Chrome from the server, `data/main-agent/files/fractera-ai-chrome-from-the-server.md`, «продублируйте мне это задание позже когда закончишь разработку» → sent again after the update (the letters are the server's own now, 6949) · 6810 his own check: the server adds a question to the living test page (a hall for smokers) and its screen must come by itself · the road to a server is a PLAN to him first (the release of the custom template, the hands inside the HQ, then his press).
- The card `f6c2a560` (release 1.3.54) was cancelled by him, not released: its changes ride in the next release, by his new yes. OWED BY THE CORE BEFORE ANY RELEASE: the memory knows only its caller's id, not `app`; the words of an app of its own must never go to the node's subscription → give it the sign (`lib/web4-items/element-app.cjs`). `memory` 5d476cc stands on a detached HEAD, no tag, no pin: never `services:install` of it before.
- His decisions of the memory (6840 to 6860): Sonnet by the subscription first, the key as the reserve; the main agent reads the memory of all HQs as one, each HQ keeps what was said in it, his own life too (the skill of the element must stop sending it to the core) · before the first HQ of another person check that the user terms say it (6848).
- **6950 (03:09): «правильно ли я понимаю что у нас сейчас крутится три процесса»**, the browser, the mail, the projects on OpenAI's model. Answered: two run; the third has neither code nor a plan, only the talk `pre-steps/2027-01-01-thoughts-the-reserve-mind.md`; the live proof of the memory's reserve (1001) is a plan alone. Asked him: «Написать на это план?» (the benches first, after the browser). WAITS FOR HIS WORD, nothing started.
- Thoughts, nothing started, each in `pre-steps/2027-01-01-thoughts-*.md`: the wallet (6822), the maker of pictures (6852), the reserve mind (6856). One more: a route of the memory in the HQ's router (6843).
- 6722 the tenth desk of the router → step 1044 · 6724 nothing that works only where the node and the Chrome share a Mac · 6756 ONE custom entry in the menu, later · 6762 a new server has one custom element, «Личный Штаб 00».
- Promised and not seen done: `--effort medium` written explicitly into the launch of the browser's Haiku (6797) → ask `e7xco` with its next task.
- LATER: his document browser.throughsongs.com (element `browser`, read by `sh logs/read-doc-now.sh https://browser.throughsongs.com/ru 3`): «Тестовый режим» with the real screens · Jev after the show (6640) · the five drawings `logs/1043/stills/0…4-390.png` · a check of the tool on a page without hidden names (6687).

**How things are here:** the folders of elements are closed to my tools, `git -C` too: everything through their agents, reports, doors and `data/services/<id>/`; a plan is read by asking for a copy into the data folder · the records of every browser run: `data/services/e7xco/requests/ended/<day>/kub97/*.json`, the running one in `requests/now/kub97/` · signals «supervision-done», «report», «task-term» come minutes late: look at the time first · a permission: its own folder and reads yes, sessions and keys never; the full token comes only in the ⟦permission⟧ line, so end the turn when one waits · a letter that names an interface file is written by a script file · only the LAST reply of a turn stays in Telegram · a real Chrome only by his word and through `e7xco` · no Chromium of Playwright here: walks go in the installed Google Chrome, headless, one at a time, closed after, only when he does not walk · no recursive grep over the core · test suites in parallel in one call, a check of mine about a minute long.
**No other message to him by yourself** than those named above.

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
**28 Dec evening (5723–5739):** I mended the wide thing first and let the small fault of the day stand, and the mail idle for three hours. Next time: the smallest act that puts his server right goes out the same hour, the systemic one is talked over
with him before it is built, what is NOT mended is said first, and work that depends on nothing starts at once. A wide phrase of mine («один упавший элемент») is asked back «в точности»: name the case it holds for.
**30 Dec, 01:33 (6152):** to his long question I gave six points, three objections and two drawings of a phone's three heights, at half past one: «Уже не смогу понять суть». A big question of his is answered by the road of ONE example in one drawing and one question; the rest lies in the document and comes by portions.
**30 Dec, 23:58, «ни разу … не преодолел барьер обычного запуска» (6422):** I called a thing able by its green tests. For him a thing can do only what it did at his own press. Before the word «умеет» read its journal; when he is hurt, say the fault, the reason by the records and what changes, no defence. He came back with «Я тоже выбираю второй».
**30 Dec, 02:01–02:18, half an hour after «Уже не смогу понять суть»:** he came back by himself and asked nine short questions; each got its answer in one to three minutes, a measured number and one drawing, and he moved my screen to a better place himself (the Pult). «Хороший экран», «ты сделал все идеально , в работу!». A drawing on his own screenshot was the thing that closed it.
**Facts:** `claude auth status` → `email` (the agent's own Claude account; on a server each element its own); recall by meaning MIN_SCORE
0.4 (expected 0.451–0.692, unrelated ≤0.348), 0.12–0.19 s per message; working-process laws file = `.claude/modes/work.md` (32 lines);
the store's `forget` door erases a node's messages/bookmarks — never reuse that name.

**26 Dec 13:31 (4939, my yes 4940), HIS STANDING ORDER, EVERY SESSION:** «ты пожалуйста смотри всегда этот документ после того как обновишь сессию прям запомни я именно для этого его и делаю». After this letter, before any work: `sh logs/read-doc-now.sh https://browser.throughsongs.com/ru 1` (then 2, 3) and `… https://mailbox.throughsongs.com/working-document 1` (then 2–5), all eight calls in one message: a part is what one call shows whole, the struck words are left out (without the number the output is cut to nothing); only the part being built if the work is one of them; the pictures only of the screens I build now, right before them; then the built screen beside the drawn one. **The price, measured 29 Dec: the eight parts are 215 KB, about 100 thousand tokens after every reset.** While the work is 1036, its own document is `1036-main.md`, `screens.md` and the thirteen stills; the eight parts are read when the work is the mail or the browser, or when he says so (he is told it in the message of 1036-1).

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
- Claude Code 2.1.353: `--effort` low|medium|high|xhigh|max (its help); the word «ultrathink» typed in a message raises the effort for ONE turn. Roma 3239/3241 named it for the router ladder: code → Sonnet → «не уверен» → one Opus max call (answered 3242).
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
