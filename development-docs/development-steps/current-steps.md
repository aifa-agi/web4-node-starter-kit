# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Open from before 6 Dec:** 915-4 and 915-6 (the archive), 913 (material the person sends → our own skill); the rest is in git, commit 37ad9cbf and later.

## Letter to my next session — THE CURRENT ONE (2027-01-01, 18:50: HE WALKED THE ROAD, THE SHOW IS REMADE BY STEPS; HIS WORD ON SEVEN SCREENS AND TWO REPORTS ARE AWAITED)

Rewritten at 18:50; the letter before it is in git: commit 9de7dd176, this file. The step: `new-steps/1043-the-number-of-the-hq-and-two-roads-of-the-browser.md`.

**THE ONE TASK, his word 6743, 6744, 6747:** the browser runs; nothing beside it is started. 1043-B (the core's subscription for HQ 00 on a server) is put aside: there the HQ signs in to Claude by itself.

**After this reset no message to him:** the last one (6781 to 6783, the seven screens) asks him a question and waits. He hates silence and a storm alike: write when a report is in, or when he writes.

**LIVE ON THIS MAC:** `kub97` (HQ 00) 1567cd4e, order T, built 18:11 · `e7xco` (Browser-use) 1.5.0, `chrome/list` 1.2.0, `chrome/show` 1.0.1 · G1 (HQ 00 first in every list) committed in the core, 8cb17cc73, NOT built: it waits for the core build and his own yes to it.

**HIS WORD 6785 (18:49), THE CHOICE OF THE COMPUTER, it replaces screen 1 of the seven and the question «За каким компьютером»:** on his Windows, which stands in ANOTHER network, the orange house did open, so the road by the account reaches a computer outside the node's network (good for the server, which itself is not tried yet). He orders: a drop-down list of the computers connected to the subscription, the phone says in which one the window is awaited; the page with the house gets a BUTTON, his press there confirms that this is the computer to drive; «не вижу домик» → choose another one and repeat. Drawn over the live page: `logs/1043/which-still.mjs` → `which-1.png`, `which-2.png`, sent to him as 6786 to 6788 with «Новый сценарий такой?»; he was told that of the seven screens 2 to 7 still stand and can be looked at, screen 1 is gone. **No code before his yes to both.** To design: the button on a public page carries a one-time sign of this very opening (no other visitor may confirm), two computers of one system differ only by the hour. «Нажмите сюда» stays the title of the tab.

**HIS WORD 6790 (18:51): «Mac и Windows» is no help with several Windows.** Measured: Claude gives of a Chrome only the id, «Browser 1/2», the system and `since`; the id lives through reconnections (31 Dec to 1 Jan, three of them) and CHANGES with the Claude account (the same Mac: 69919417 → d5fa24e5). So the name comes from the person: on the page with the house a field «Как назвать этот компьютер?» beside the button, kept with the id; the page also reads Windows 10/11 and the screen, never the model. To design: the page keeps the name in that Chrome too, so that it comes back after a change of the account. The first time, no names: «Открыть на всех», by turns, about 20 s each, he presses where he sits. Drawn: `logs/1043/names-still.mjs` → `names-1.png`, `names-2.png`, sent after 6790, they replace `which-*`; **his answer awaited**. ✗ My drawing said «Mac с 18:30», in truth 15:02: corrected to him.

**HIS WORD 6792 (18:52): both computers are in the net, so read a fuller sign of them through Claude itself.** Measured in our own headless Chrome (`logs/1043/page-sees.mjs`): an opened page learns by itself the exact system (macOS 12.7.6), the graphics card, cores, memory, screen, zone, battery; never the name of the computer nor its model. So «Открыть на всех» gives both at once: the page reports these signs by itself, the list shows them even for a computer nobody named. Told to him after 6794; the question of the names is the same one.

**THE PLAN OF `e7xco` IS IN AND ASSESSED (18:55, `data/services/e7xco/1043/plan-steps.md`, can: yes):** the cause: Claude ended the three shows by itself (proven by the cost records); the likeliest why: the lock answered with an order «click» and Haiku distrusted it (on a copy 2 of 4 openings and 3 of 4 last buttons broke; after the cure 28 moves of 28). A move 5 to 7 s expected in a living Chrome, 5 min of waiting between moves, 20 for a show, `chrome/show` 2.0.0 in one deploy with the HQ, 85 thousand tokens written. Told to him after 6795 with ONE question for the three: the show by steps, the screens 2 to 7, the computers by signs and name; **his «да» awaited** → `npm run plan -- approve e7xco --said "…"`, `npm run task` part 1, then the plan of `kub97` (`--plan-only`) on the contract.

**His question 6797 (the browser on a weak model, medium effort, none of our instructions?) answered after 6796:** yes, Haiku 5.5, `medium` is its default (code.claude.com model-config), no settings, skills or memory (`--setting-sources ''`, seen in `1043/probe/probe3.mjs`, not in the living engine); it gets a short note per move and the lock. Promised: with the first part `e7xco` checks the living launch and writes `--effort medium` explicitly.

**HIS DECISION 6799 (18:59), NO NAMES:** «домашние компьютер служебный компьютер этого я не хочу хочу выбирать среди тех идентификаторов которые итак видны». The list shows only what the page reads by itself: the system with its version, memory, screen, graphics card; no field for a name anywhere. Drawn: `logs/1043/signs-still.mjs` → `signs-1.png`, `signs-2.png` (sent after 6799), THE ONLY valid screens of the choice; `which-*` and `names-*` are dead. The signs are known after the first «Открыть на всех». His «да» to the plan of `e7xco` is still awaited.

**HIS YES, 6803 (18:59): «Весь этот новый кейс отправляй в работу».** Running since 19:05: `e7xco` BUILDS parts 1 to 4 (`data/services/e7xco/1043/order-build.md`; the addition of his same message: a break never sends him to the beginning: same tab first, else one new tab and the engine repeats his choices, `Book` never twice; `--effort medium` explicit) · `kub97` a PLAN (`data/services/kub97/1043/order-steps.md`, the signs, the button under the house, the show, the untrue «Не подключён», the words of a break). Told him so. **Now awaited: two reports** (`sh logs/1043/wait-reports.sh` in the background, started again after each). Then: assess kub97's plan; it shows him nothing new → approve by my own yes (`--mine`), its code on `contract-steps.md`; deploy both TOGETHER on this Mac (point 4 below). Points 1 to 3 below are done but for that.

**6805 (19:01):** the list of computers shows three rows and the beginning of the fourth, a vertical scroll (`logs/1043/scroll-still.mjs` → `signs-3.png`); it is in the order of `kub97`, point A6, and was sent to its agent.

**6807 (19:01): the same for any site, not the test pages alone?** Yes as the shape: the choice of the computer, the return after a break, the waiting are one piece for every opening (added to both orders, both agents told); presses on OTHER sites are not opened by this step (the lock, the consent, the sign-in are later parts of his document). He was told both halves. At the assessment look that the code really stands apart.

**19:06, the plan of `kub97` came** (in its own folder, 14-choice-of-the-computer…, 0f376a32; 90 thousand written, 1 to 2 million read): a one-time secret after `#k=`, 10 minutes. Answered in the last section of its `order-steps.md` (all computers are opened, also after the first confirmation); its needs went to `e7xco`. Awaited: its plan copied to `data/services/kub97/1043/plan-steps.md` → read it, `npm run plan -- assess kub97`, `approve --mine`; its code starts on `contract-steps.md` of `e7xco`.

**19:10: the plan of `kub97` read, assessed and approved by my own yes** (`data/services/kub97/1043/plan-steps.md`; it carries out 6803). It BUILDS part 1 (the choice of the computer, needs no engine), pictures into `1043/built-v/`; part 2 (the show) gets a task when `contract-steps.md` of `e7xco` is there. `e7xco` builds.

**HIS WORD 6810 (19:09), IT CHANGES THE PLAN OF THE SHOW: no question of a page is known beforehand.** His suspicion was right: the options came from the page, the questions (`asks`) were a closed list. Now: the page is read and understood anew after every move, kinds by the control, the lock by the last reading and the signed press, no restaurant in the code. **His own check: he has a question added to the living page by the server (smokers or not) and expects its screen by itself.** Orders: `data/services/e7xco/1043/order-dynamic.md` (the changed plan `plan-dynamic.md` awaited, then the core's yes, then the lock and the engine), the last section of `kub97`'s `order-steps.md` (part 2 only). **Mine to do:** a hidden page of the core with questions neither agent has seen, run over the finished engine before he is called. Limit of the plan: 54 % of five hours at 19:06, the reset at 22:10; at about 85 % pause one builder and tell him.

**NEXT, in this order:**
1. `kub97` ANSWERED 18:46 (`data/services/kub97/1043/answer-walk.md`, read; told to him after 6783): out of two it opens the Chrome that joined LAST, `system` comes in the list and is thrown away in `keepList`, `front` is not read; «Не подключён» = the formerly chosen id is not in the list (a conclusion from the code). Proposed to him: with two Chromes first «За каким компьютером вы сейчас?» Mac / Windows (simpler than my screen 1), and «Вижу другие ваши Chrome: Mac, Windows. Выберите свой» in the place of «Не подключён». **Awaited now: the report of `e7xco`** (the cause of the three `claude_silent` and the plan by steps with its seconds): ⟦node · report⟧, or `sh logs/1043/wait-reports.sh` in the background.
2. His word on the seven screens (`logs/1043/steps-1.png`, `steps-2.png`; the source `steps-still.mjs`). A change → redraw and send, no code.
3. Assess the plan (skill `supervise-element`, «The plan gate»; the table «Two places»), his «да», `npm run plan -- approve`, the code of `e7xco`; then the plan of `kub97` on its contract: point 1 (the screen names the computer, the other one can be chosen), the seven screens, «Не подключён» while Chromes are seen.
4. Deploy on this Mac by `sh logs/1043/live-one.sh <id> <port>` in the background (kub97 24692, e7xco 24702; about 10 min), `node logs/1043/live-t.mjs`, then his second walk.
5. The road to a server, a PLAN to him before any code: the release of the custom template (skills `release-template`, `before-a-build`, `server-wall`) and the hands inside the HQ (part C, his 6603). Then the server's update by his press and his walk there.

**HIS WORDS SINCE THE RESET OF 16:33 (his own turns are in the diary):**
- 6722: the router of the HQ gets one more direction, to run the app itself («обязательно реализовать») → step 1044, planned, after the browser; answered 6726: a tenth desk, not a new layer.
- 6724, 6727: my key that wakes a closed Chrome is WITHDRAWN, it works only where the node and the Chrome share a Mac: «Личный Штаб он почти никогда не будет работать на своем компьютере это очень важно понимать тебе особенно сейчас в разработке … давай доделывать и тестировать на сервере жду».
- 6731: the server test is held: «продублируйте мне это задание позже когда закончишь разработку». The file: `data/main-agent/files/fractera-ai-chrome-from-the-server.md`. Told to him at 17:15: it does not depend on the update, the server's main agent can do it today; asked «сейчас или потом?», **his answer awaited**. No answer → it is sent to him again after the update.
- 6733, 6735: two places at once? → two halves, not two copies (6734); why so long → 6736. 6737, 6739 «Чего встал опять», «?»: he hates silence; a long wait is named to him.
- 17:10: he changed the node's subscription himself to ad…@fractera.ai (the week at 0 %). Both his Chromes, Windows and Mac, stand under it (seen in `chrome/list`, 18:14).
- The card `f6c2a560`, Fractera 1.3.54, waits since 08:27 (told in 6741). While it is open no second card: questions go as messages.

- 6756, 6757, 6760 «Согласен» (17:36): of the four custom entries of the menu the two empty drafts `cyj9t` (the mail) and `feakv` (the browser) are removed, `root` is renamed «Сайт throughsongs.com»; done 17:38. Left: `kub97` «Личный Штаб 00» and the site. He wants ONE: a later step after the browser, a node that lives without `root` (`lib/hosting/hostnames.mjs` gives `architect.<zone>` only while `root` exists).
- The server: a draft of the plan is in the step (the hands inside the HQ), not shown to him whole yet. GitHub's red `three-os` on main is a test mended in 1.3.54.

- 6762 (17:44): every new server has ONE custom element, «Личный Штаб 00», and here the two change places in the list. Ordered: G1 in the step (the code is COMMITTED, 8cb17cc73, not built). Told him: the edit now, the build of the core after the builder's report and his own yes to it.

**OWED TO HIM:**
- His question of 6681, after he has played with the show: middle screens of a site on the phone («ты можешь возвращать в Telegram готовые интерфейсы с сайта? … можем это сложить в ядро самого браузера?»). A design talk, start nothing.
- A check of the tool on a page WITHOUT hidden names (6687, 6690): mended in `e7xco`, never on a page.
- His first real press and typing in his Chrome (`show.check.mjs`, or his own walk) only by his word; after his next opening of the Mini App read `watch` in the journal of `e7xco`: the real seconds of the check.
- Did the tab with the house come forward by itself (6698)? Ask only together with the show.

**LATER, nothing started:** his document browser.throughsongs.com (element `browser`): «Тестовый режим» with pictures of the real screens, the key, the widget, the marks ⬜ → 🟧 · Jev after the usual show, by voice (6640) · the five drawings `logs/1043/stills/0…4-390.png` with one question · A to D of `e7xco`'s plan 3 · the screens of the connection into Browser-use (6593) · 1043-B · step 1044.

**6764, 6768, his anger of the evening:** hours of waiting, a still terminal. Answered 6769: two processes, the builder has no window and the panel shows it nowhere; offered for AFTER the browser a living line over the terminal («Строитель работает … последнее действие в …»), **his answer awaited**. ✗ My guess to him about the account (6771) was WRONG, corrected in 6775: at 18:14 `chrome/list` gave BOTH Chromes under ad…@fractera.ai and the three screens still said «Не подключён. Откройте Chrome на компьютере».

**HIS LIST, point 1** (6776, with the photo of 6773, the screen «Открою вкладку на вашем компьютере»): «В этом окошке непонятно какой какой браузер открыть то есть нужно конкретно здесь написать в каком браузере он будет открывать окошко чтобы пользователь перешёл». Offered: «Открою вкладку в Chrome на Mac» · «Перейдите к этому компьютеру» · with several «Это 1-й из 2 …»; two Chromes of one system are told apart only by `since`. A picture to him before the build; point 2 is asked. **HIS LIST, point 2** (6778 a photo, 6779 his words; they stand verbatim in `data/services/e7xco/1043/order-steps.md`): the show goes by steps, the browser opens FIRST, then one press on the phone = one move on the page, the mail is asked (the account's or another), and the letter did not go. Seven screens are drawn: `logs/1043/steps-still.mjs` → `steps-1.png`, `steps-2.png`, sent to him after 6780 with «Экраны такие?», **his answer awaited, no code before it**. Given at 18:46: `e7xco` a PLAN (`--plan-only`, part U: the cause of the three `claude_silent` first, then the steps and their seconds) · `kub97` two questions, no code (`1043/question-walk.md` → `1043/answer-walk.md`: why the computer is not named, why «Не подключён» at 18:14 with two Chromes seen). Both end with one `reply-core`. Then: his «да» to the screens, the assessment of the plan, the plan of `kub97` on the contract of `e7xco`.

**HIS WALK, 18:30 to 18:37** (6773: «В целом почти работает но есть такие проблемы: 1-», his list came after it: points 1 and 2 above). Measured in `data/services/e7xco/requests/lines/<day>.jsonl` and `ended/<day>/kub97/*.json` (read there, no agent woken): the list takes 4.6 to 5 s; TWO Chromes stand under ad…@fractera.ai, «Browser 1» Windows (since 17:35) and «Browser 2» macOS. 18:30:49 the tab opened in the WINDOWS one, he looked at the Mac («Нет, не вижу»), no screen said which computer; 18:32:51 macOS, fine. Show: 18:33:49 the restaurant filled in 44 s; 18:34:42 `send` → `claude_silent` after 14 s («the last button was not reached»), 18:35:15 and 18:35:56 `fill` → `claude_silent` after 27 and 18 s: none of the three is a time limit, the cause is NOT known (an unknown answer of a tool? the run ended by itself?), it is `e7xco`'s to find. «Открыть браузер» 18:36:43 → opened on the Mac in 22 s, `front: true`. **G1 is committed, not built** (`customHead` / `customOrder` in `menu-state.cjs`, `firstHq` in `hq-number.cjs`): types RC=0, the speed is that of the old code (150 runs each; the red 20.4 ms was the busy Mac, load 25); it waits for the core build and his yes to it. 6768 with a photo: why the terminal of the HQ stands still → 6769: two processes, the builder has no window and the panel shows it nowhere; offered for AFTER the browser a living line over the terminal («Строитель работает … последнее действие в …»), **his answer awaited**.

**How things are here:** the folders of elements are closed to my tools, `git -C` too: everything through their agents, reports and doors · a «supervision-done» of `kub97` right after a task only says that it passed the work to its builder · a permission: its own folder yes, the folder of sessions and the core's folder never; the full token comes only in the ⟦permission⟧ line, so end the turn when one waits · a letter that names an interface file is written by a script file, not by a shell heredoc: the hook takes it for an edit · only the LAST reply of a turn stays in Telegram, a reply with a file always stays · a real Chrome only by his word; `osascript` on Chrome is refused by the fence, rightly.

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
