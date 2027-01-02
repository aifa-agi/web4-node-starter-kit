# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Open from before 6 Dec:** 915-4 and 915-6 (the archive), 913 (material the person sends → our own skill); the rest is in git, commit 37ad9cbf and later.

## Letter to my next session — THE CURRENT ONE (2027-01-02, 01:55: HE IS AWAKE AND WALKS THE ROAD; THE TAB DOES NOT COME FORWARD)

Rewritten at 01:55; the letters before it are in git. The step: `new-steps/1043-the-number-of-the-hq-and-two-roads-of-the-browser.md`.

**LIVE:** `e7xco` 1.7.0 and `kub97` afab63e. He walks it by himself since 01:37, under admin@fractera.ai, both his Chromes answer (Mac `d5fa24e5…`, Windows `e76e4700…`, Windows 11, 8 GB).

**HIS WORDS, 6897 (01:50), a say-back was asked and given in 6898; HIS «да» IS AWAITED, no build before it:** «на моем MacBook открыл домик но он не переключился на эту вкладку … среди 200 вкладок открытых появилось где-то ещё одна 201-я … в прошлой версии эта проблема закрывалась на втором шаге когда я говорил что не вижу домик … показывал информацию о том что вкладка существует просто я должен её найти и перейти на неё сейчас это подсказка полностью убрано и вместо этого не предлагают сделать повторную попытку … вкладка открывается , но опять … не становится активной и ещё несколько минут продолжаю гореть индикатор загрузки … две проблемы слишком длительная работа индикатор загрузки … и сам тот факт что опять вкладка не открывается. Скажи как ты понял мою задачу».
**My four points (6898):** 1) the opened tab is before his eyes at once · 2) not come forward → the phone says so honestly · 3) «Не вижу домик» → first the hint «уже открыта, справа, вот картинка» (order-R, R3, his 6623; part V-1 took it out wrongly), no second tab; another computer only after «такой вкладки нет» · 4) the circle goes out the moment the tab is open, not after Claude has read the page (22 to 27 s). Before the switches of sites.

**WHY THE TAB STAYS BEHIND, measured:** the core's door `/api/node/browser` (`lib/node/browser.cjs`, Apple events). `grep node/browser logs/web4-out.log`: ok until 00:46, 01:42:12 `automation-pending`, from 01:45:21 `automation-denied`. Test browsers started by node (my hidden one and the HQ's bench, both the application Google Chrome, headless) stood beside his own; by the look of it macOS sent the event to one of them and asked him «node → node» (his photo 6892). **I told him to press «Не разрешать» (6893), taking it for a question of Claude Code to Terminal: my mistake, owned in 6898.** My hidden browser is stopped (start it only with Playwright's Chromium, never with the channel of the application). `kub97` was asked at 01:53 to stop its bench's browsers and to walk in Chromium from now on.
**MENDED 01:53 WITH NO CODE AND NO PRESS:** the test browsers closed → `npm run browser -- tabs` answers again (5 windows, 15 tabs), I brought his restaurant to the front; his 6899: «опять сломал то что работал раньше … я четыре с лишним часа ждал … опять 04:00 ждать», answered 6900. **No browser walk of anybody in the application Google Chrome while he walks** (Playwright's Chromium is not installed here; `kub97` told: no walks until my «walks may run»).
**THE SHOW WENT THROUGH IN HIS REAL CHROME, 01:51 to 01:55** (`show-b6c22f7b…`, the Mac): seven answers, one sending, «Готово. Это был тест.», no break, 7 to 9 s a move by the records; the server's new question of the smoking hall got its screen by itself. The form of the controls of a real page is proven by it.
**His 6901 (01:55):** a press leaves no trace, he wants the card replaced by «спасибо за выбор, ваш ответ отправляется»; «в целом пока меня устраивает результат все же это сил мелкие поломки». Answered 6902. All his findings with his words: `data/services/kub97/1043/walk-2-january.md` (five points).
**AWAITED: his «чини»** (a reset at 01:56, told him in 6904 that I wait for it) (6903: the five points listed, about an hour with the deploy, the switches after them; he may walk the barber's first). Then at once: a short plan of `kub97` by `walk-2-january.md` (the gate wants it: `--plan-only`, assess, approve with his word), its builder AFTER the sites or before them as the builder stands; `e7xco`: fault a and the early word «открыта». And «walks may run» to `kub97`.
**Faults found beside it:** (a) the engine answered `front: true` in the openings of 01:42 to 01:47 while the door said pending or denied: ask `e7xco` where that word comes from, it has to be the door's answer · (b) the phone drives «Открыть на всех»: he went into the chat and the second computer waited until he came back → the server has to drive it · (c) the core must name his real Chrome in a way no test browser can take its place: my own code, `lib/node/browser.cjs`, rides with the next core build. READ 01:58, the road (not written, not proven): every script says `tell application "Google Chrome"`, so macOS picks any process of that application. Take the process number of his own one (the application's binary, started without `--headless`, `--user-data-dir`, `--remote-debugging-*`) and address it by that number (JXA `Application(<pid>)`); more than one left → say `rival-browser`, never a guess. The proof needs a headless rival of the same application beside his Chrome, so only after his walk.
**The plan after his «да»:** a small plan from `kub97` (his four points, fault b) and one from `e7xco` (fault a, an early word «открыта» before the page is read), stills to him only where a screen is new, the build, deployed with W2 or before it, as it is ready first. Every deploy waits for his word that the walk is over (told in 6887).

**W2, THE PERMISSIONS OF SITES (6812, 6820), 2 January 01:16.** The engine is READY, not deployed: `e7xco` 1.8.0, 374549b in main, 215 tests, 20 said wishes (83 questions) with no wrong match, four whole roads over my hidden browser, one sending each (52 to 86 s, 1.6 to 2.2 cents of the plan). `kub97`'s builder builds since 01:01 by `1043/go-sites.md` and the final `contract-sites.md` (a report ends it). Then: the pictures of `1043/built-sites/` beside `sites-1.png`, both deployed together (`live-one.sh e7xco 24702`, `live-one.sh kub97 24692`), one message to him.
**To ask him with that message, one question:** an optional question he said nothing about (a drawing for the barber, a wish) stops the road even with both switches on, twice at the barber's. His drawing says «Спросит, только если чего-то не хватает». My leaning: pass it over and show it in the summary as passed over.
**His night visit:** 00:46 he opened the house on the Mac under Pro (front, no fault), no `chrome/show` yet.
**The limit and the account:** since about 01:34 the node is on admin@fractera.ai again (`claude auth status`), and BOTH his Chromes, Mac and Windows, answer under it; 8 % at 01:36, the reset at 06:30. He was awake at 01:36 (6884), told: the sites in 30 to 40 minutes, a walk of the show now or after the deploy.
**DONE ON 1 JANUARY:** the memory on the subscription first (36542bf, live, proven; OWED BY THE CORE BEFORE ANY RELEASE WITH IT: the memory knows only its caller's id, not `app`; the words of an app of its own must never go to the node's subscription → give it the sign, `lib/web4-items/element-app.cjs`, then a small task by its `backlog.md`, a tag and the pin) · a new OpenAI key (ends …6JgA), seen by the living memory; a real parse by the reserve not proven, look into `memory-log.md` at the first real limit · the engine 1.7.0: six runs over my hidden pages, one exact send each, 198 tests.
**My hidden pages** (`logs/1043/hidden/`): stopped, see the top. The bridge lies at `data/services/e7xco/1043/core-page/mcp.mjs`. Pictures side by side: `node logs/1043/sheet.mjs <out> <height> <png>…`. His walk in the records: `data/services/e7xco/requests/ended/<day>/kub97/*.json`, the running one in `requests/now/kub97/`.
**Signals that are old:** «supervision-done», «report» and «task-term» come late, after the next task is given: look at the time first. The plan gate reads «## Two places» only on a line of its own. Permissions: a relative import in the text of a test is a false alarm of the guard (read the whole call, allow); a read of the core's code or a search over the node is denied with the answer given.

**No other message to him by yourself.** Open questions to him, none of them pressed: the maker of pictures, with every node or in the marketplace (6855) · prices of servers with a graphics card (6859) · the talk in the chat (`talk-1.png`) · the third switch «Отправлять без моего слова» (6814). No card is open from this session.

**READ AT THE START, the cheap way:** of his document only part 3 (`sh logs/read-doc-now.sh https://browser.throughsongs.com/ru 3`), and only when the browser's work goes on.

**HIS WORDS OF THIS EVENING (the decisions, they beat everything earlier):**
- 6785 (18:49): the house DID open on his Windows, which stands in another network: the road goes by the account (good for the server, which itself is not tried). A drop-down list of the connected computers, a BUTTON under the house confirms the computer, «не вижу» → choose another and repeat.
- 6790, 6792, 6799: «Mac и Windows» is no help; **no names** («домашние компьютер служебный компьютер этого я не хочу хочу выбирать среди тех идентификаторов которые итак видны»): the system with its version, memory, screen, graphics card, read by the page itself. Claude gives only the id, «Browser 1/2», the system and `since`; the id changes with the Claude account.
- 6797: the browser runs on Haiku 5.5, `medium` by default (code.claude.com model-config), none of our instructions; promised: the living launch is checked and `--effort medium` written explicitly.
- **6803 (18:59): «Весь этот новый кейс отправляй в работу»** and why a break sends him to the beginning → the return: same tab first, else one new tab and the engine repeats his choices, `Book` never twice, the phone says «Chrome отключился, возвращаюсь на ваш шаг» (told in 6804).
- 6805: three computers in view and the very beginning of the fourth, a vertical scroll.
- 6807: the same for ANY site? → yes as the shape, one piece for every opening; presses on other sites are not opened by this step (told in 6809).
- **6810 (19:09): no question of a page is known beforehand**, «не должна быть каких-то хардкор решений». His own check: he has the server add a question to the living test page (a hall for smokers or not) and expects its screen by itself. Told in 6811: hold that request until the build is ready.

- **6812 (19:15, a design talk, no build on it yet):** in «Разрешения по сайтам» the two test sites stand for good and cannot be removed; switches for a site: the agent goes through the steps itself (off = every step is a screen on the phone, which is what is being built now), projects may use the site. «сначала скажи как ты понял … с чем ты хочешь поспорить»; he wants both sites in the settings in THIS release. Answered 6814 (the seconds and the price of a move are told there): agreed, a said answer stands marked, an unsaid one is asked by one screen, and **a third switch «Отправлять без моего слова», off at first: HIS WORD IS AWAITED.** The drawing: `logs/1043/sites-1.png` (by `sites-still.mjs`), sent as 6817, 6818.
- **6816 (19:20, the same talk):** the switches are also set by voice in the chat: a search finds sites, the agent offers to put them into the list and goes through the limits site by site. Answered after 6818: agreed; proposed: open pages are read first and only a site where he orders something is set up, three switches in one message, a word turns off at once, a word that PERMITS waits for the press «Да, так», no page and no project can change a switch. His word is awaited; then a drawing of this talk in the chat, no build.
- **6820 (19:22): «По поводу скриншотов будем считать что они согласованы отправляй их в работу»** → `sites-1.png` with the three switches is agreed. The order, a plan first: `1043/order-sites.md` in both data folders, **NOT yet given as a task**: `kub97` and `e7xco` get it after part U and V-1 are done. Sent after it (6821, 6823): the talk in the chat, `logs/1043/talk-1.png`, his word awaited.
- **6822, 6825 (19:24, 19:29), thoughts aloud, «ничего начинать не будем … я их буду собирать»:** agents that pay, the native «Кошелёк», fiat, crypto, TON, Stars → `pre-steps/2027-01-01-thoughts-the-wallet-of-the-agents.md`; the next thoughts of this talk go there.
- **6833 (19:40): nine languages for the two test pages** (ru, en, de, es, fr, it, pt, tr, zh), chosen by the person's profile, else English → `1043/languages.md` in both data folders: **name it in the next task of `e7xco` (after 22:10) and in the task of part 2 of `kub97`**. For the server, by his hand: `data/main-agent/files/fractera-ai-test-pages-nine-languages.md`.
- **6843 (19:52), a thought, nothing started:** a route of the HQ's router for the deep memory («запомни», «вспомни», «напомни»)? Found: `quick.md` already parts them (H = keep and recall, P = a reminder), the thinking router has `command`. The pain is the split memory: the HQ opens only its own space (4 recalls, 3 empty: twice «where he lives» for the haircut; 3 writes, all of development), its skill sends his own life to the core by `tell-core`. Proposed: one memory of the person for the core and HQ 00 (never HQ 01), «вспомни» by code with no agent, a trace of what was kept, mixed phrases in parts. Asked: must HQ 00 know everything he says to the core? Joins 1044 and the memory plan, only after his word.
- **6846 (20:00), HIS DECISION on the spaces:** the main agent reads the memory of all HQs as if it were one; each HQ remembers only what was said in it (my «one memory for two» is dropped). The core's recall already opens every space; to do: the HQ keeps his own life itself instead of `tell-core` (the skill `use-deep-memory`, the element's side). Asked: an HQ 01 of another person, read without their consent? My leaning: no.
- **THE MEMORY, 6837 to 6860:** 6837 think on the subscription · 6840 Haiku or Sonnet? · 6848 «если сейчас … на соннет то пока оставляй … программа минимум просто оживить»: NO comparison, Sonnet stays; the rest (kept raw and parsed later, an alarm, a new model) waits for the move to the new native template · 6850 no instructions of Claude Code in it: proven by a captured request (own rules and the phrase, no tools, no skills, no CLAUDE.md; Claude Code adds about 1.9 thousand characters: environment, date, the account's e-mail) · done 20:20: `memory` 5d476cc (plan 999) live, any refusal of the OpenAI key → Sonnet by the subscription; the three lost records kept, recalls find them · 6860 the order turned round, see the top. LEFT: 5d476cc stands on a detached HEAD, in no branch, not pushed, the pin of the core is v2.2.61 → a tag and the pin with the next Fractera release, never `services:install` of `memory` before it · recalls are long, one record twice, 14 to 24 s: later.
- **6848, the HQs of other people:** the main agent reads their memory too, to help them; it will stand in the user terms → before the first HQ of another person check that the terms say it.
- **6852, 6854 (20:24, 20:28), a thought, nothing started:** a native element that makes pictures, each person with their own key → `pre-steps/2027-01-01-thoughts-the-maker-of-pictures.md`. Asked: with every node, or in the marketplace?
- **6856 (20:35), a design talk, nothing started:** the subscription first, OpenAI at its limit, later a local model; everything but the builder (and the browser) goes on, a thin plate in the place of the red screen → the research in `pre-steps/2027-01-01-thoughts-the-reserve-mind.md`. Told him: possible; first a run of today's benches through OpenAI, which needs a valid key. His word awaited.
- 6830: the vectors: the core has no call of OpenAI for them, MiniLM everywhere by the cards and the ledger; the code of the elements and the two servers were not looked at, offered to ask after 22:10.

**The only valid drawings:** `logs/1043/signs-1.png`, `signs-2.png`, `signs-3.png` (the computer), `steps-1.png` screens 2 to 4 and `steps-2.png` 5 to 7 (the show; examples of ONE screen drawn from the engine's answer). `which-*`, `names-*` and screen 1 of `steps-1` are dead.

**NEXT, in this order:**
1. The permissions of sites, as the top of this letter says; both deployed together again; the hidden pages over the switches.
2. His second walk under the former account: the choice of the computer, the show, the server's new question. He closes the three old «Test restaurant» tabs by hand (told).
3. The road to a server, a PLAN to him before any code: the release of the custom template (skills `release-template`, `before-a-build`, `server-wall`) and the hands inside the HQ (part C, his 6603). Then the server's update by his press and his walk there.

**LIVE ON THIS MAC:** the top of this letter · G1 (HQ 00 first in every list) committed in the core, 8cb17cc73, NOT built: it waits for the core build and his own yes to it.

**STANDS FROM EARLIER:**
- 6722: the router of the HQ gets a tenth desk, to run the app itself → step 1044, planned, after the browser.
- 6724, 6727: «Личный Штаб он почти никогда не будет работать на своем компьютере»: nothing that works only where the node and the Chrome share a Mac.
- 6731: the server test, `data/main-agent/files/fractera-ai-chrome-from-the-server.md`: «продублируйте мне это задание позже когда закончишь разработку»; asked at 17:15 «сейчас или потом?», unanswered → sent again after the update.
- The card `f6c2a560` (release Fractera 1.3.54): the old task was cancelled by the person, 2027-01-01 20:01. 1.3.54 is NOT released; not asked again by itself, its changes ride in the next release, which needs his new yes. No card is open now from this one.
- 6756 to 6760: he wants ONE custom entry in the menu: later, a node that lives without `root` (`lib/hosting/hostnames.mjs` gives `architect.<zone>` only while `root` exists). 6762: every new server has one custom element, «Личный Штаб 00».
- 6769: a living line over the terminal of the HQ («Строитель работает … последнее действие в …»), offered for AFTER the browser, unanswered.
- The node's subscription is ad…@fractera.ai; both his Chromes, Windows and Mac, stand under it.

**OWED TO HIM:** 6681, after the show: middle screens of a site on the phone, a design talk, start nothing (6810 already goes that way) · a check of the tool on a page WITHOUT hidden names (6687, 6690) · after his next opening of the Mini App read `watch` in the journal of `e7xco` · did the tab with the house come forward by itself (6698)? only together with the show.

**LATER, nothing started:** his document browser.throughsongs.com (element `browser`): «Тестовый режим» with pictures of the real screens, the key, the widget, the marks ⬜ → 🟧 · Jev after the usual show, by voice (6640) · the five drawings `logs/1043/stills/0…4-390.png` with one question · A to D of `e7xco`'s plan 3 · the screens of the connection into Browser-use (6593) · 1043-B · step 1044.

**How things are here:** the folders of elements are closed to my tools, `git -C` too: everything through their agents, reports, doors and `data/services/<id>/` · the records of every browser run: `data/services/e7xco/requests/ended/<day>/kub97/*.json` · a «supervision-done» of `kub97` right after a task only says that it passed the work to its builder (`builds.json` → `running`) · a permission: its own folder and reads yes, sessions and keys never; the full token comes only in the ⟦permission⟧ line, so end the turn when one waits · a letter that names an interface file is written by a script file, not by a shell heredoc · only the LAST reply of a turn stays in Telegram, a reply with a file always stays · a real Chrome only by his word and through `e7xco`; `osascript` on Chrome and its profile folder are refused by the fence, rightly · no recursive grep over the core.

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
