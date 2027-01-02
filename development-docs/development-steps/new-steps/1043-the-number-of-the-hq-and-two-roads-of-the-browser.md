# 1043 — The number of a Personal HQ, and the browser developed on two roads

**Status, 2026-12-31, 13:24:** his «Приступай к этому объёмному режиму работы» (6609, 13:20; verbatim in `data/services/e7xco/1043/common.md`, the common paper of both roads). Part A is in the code (`lib/web4-items/hq-number.cjs`, `create -- --hq`, `claude-account.cjs`; tests both ways) and works in the scripts at once, in the pages of the core only after its next build. `e7xco` and `kub97` write their PLANS, no code (ordered at 13:21): `data/services/<id>/1043/plan.md`.

## His words (Telegram 6603, 2026-12-31, 13:03 UTC, his own turn)

«Смотри действительно Личный Штаб должен работать на подписке ядра всё верно только для одного единственного первого личного штаба. То есть когда пользователь устанавливает приложение должен всего один раз внести свою подписку а не вводить её на каждом элементе. Но это совершенно не имеет никакого отношения к каждому следующему личному штабу … требуется каждому личному масштабу добавить атрибут две цифры и получается что Личный Штаб 00 это будет тот Личный Штаб которому разрешено и даже сказать который должен всегда работать без каких-либо исключений только на те же подписках что и ядро. А вот каждый следующая Личный Штаб получает свою собственную подписку. … обнови это документации чтобы при создании архитектура все было именно так … о при добавлении нового личного штаба не возникало двусмысленного чтения как сейчас закончишь носить изменения в документацию и необходимой файлы возвращайся чтобы мы с тобой начали миграцию из нативного шаблона которые мы создали в папку браузер в личный штаб.»

«Но при этом я не намерены останавливать разработку браузера как отдельного нормативного элемента. Запомни пожалуйста что решение от сегодняшнего дня ввести две параллельные разработки потому что возможно пользователей не захотят использовать наш личный штаб а захотят построить свой собственное приложение но им понадобится управление браузером … когда я об этом забуду и начну тебе задавать такие вопросы то ты скажи что решение мы от сегодняшнего дня было принято что управление браузером развивается параллельно с одним и тем же интерфейсом внутри личного штаба и как отдельный элемент для тех пользователей которые захотят использовать Фрактера без личного штаба.»

Before it, 6598 (12:51): the browser cannot be one for all HQs; 6601 (12:56): its place is the section `/browser/…` of the HQ.

## The decisions

1. **HQ 00** is the first HQ of a node. It runs on the core's subscription always, with no exception. A person who installs a node signs in to Claude once.
2. **HQ 01, 02, …** each run on a subscription of their own, never on the core's.
3. **The browser is developed on two roads, on purpose:** inside every HQ (`/browser`, on that HQ's subscription) and as the native element Browser-use, for a person who builds an app of their own without an HQ. One and the same interface. When he asks why there are two: this decision, this date.

   **(! His 6607, 13:16)** «… отдельные нативный элемент он в будущем будет предназначен только для кейсов где архитектор согласен за свой счёт оплачивать любые обращения архитектуры этому элементу. Это нужно прям в скобках и! Написать что в противном случае если вам нужно чтобы каждый пользователь сам оплачивал подписку они должны использовать свой собственный личный штаб в котором работает зеркало и архитектуры».
   **Its limit, by Anthropic's terms** (code.claude.com/docs/en/legal-and-compliance, read 31 December): «Customers may not pay for, resell, or intermediate Claude usage on their end users' behalf», nor route requests through a plan's credentials on behalf of one's users. So the architect pays for the calls of their own elements, for their own work, in their own Chrome. And by the technique (docs/en/chrome): the extension must stand under the same account as Claude Code, so a stranger's Chrome could be led only by a shared sign-in, which is forbidden too.

This narrows his 3161 of 20 December («Личный Штаб … всегда на подписке ядра», `991/991-main.md`): it holds for 00 alone. The natives stay as they were.

## Why the subscription decides (measured in 1042)

A node sees only the Chromes whose Claude extension stands under the SAME account as the agent that asks. So a browser that serves another person has to run under that person's account, wherever its code lies.

## What the code says today (read on 31 December)

- `data/main-agent/hq.json` (`lib/node/hq.cjs`) names one HQ of the node. Here it is `kub97`, so `kub97` is 00. No field holds a number, and `create` asks for none.
- `lib/agent-kit/claude-account.cjs`, `accountOf`: an own sign-in → `own`; behind a server's wall or an app of its own → `none`; else `node`. It does not know an HQ.
  - At home, 00 with no own sign-in → `node`: right.
  - At home, a further HQ born as part of the project, before its own sign-in → `node`: WRONG by decision 2, it would spend the core's.
  - On a server, 00 behind its wall → `none`: WRONG by decision 1. This is 991-6, planned on 20 December and never built.

## The parts, in order

- **A. The number.** A field of the registry, given at birth by the node (the next free one), shown in the name («Личный Штаб 00»). An HQ without the field that `hq.json` names is 00. `accountOf` reads it: a number other than 00 → its own or `none`. Tests both ways: 00 → `node`; 01 not signed in → `none`; an ordinary element → as before.
- **B. 00 on a server.** How the user `fe-<id>` reaches the core's sign-in without opening the node's keys to anybody else: skill `server-wall` first, a design before code.
- **C. The engine into the HQ.** From Browser-use (`e7xco`, 1.2.0, `own/`): the list of Chromes, the opening of a page, the closed list of calls, the signed press. Into `lib/browser` of the HQ, one place with today's `lib/chrome`, behind the same door `browser/api`; the screens are not touched. Its proof is his own press in his own Chrome.
- **D. One interface on two roads.** Two copies drift apart by themselves, so the engine and the screens get ONE source and are taken by version, with a guard that compares. Which place is the source is decided in the plan of C.
- **F. The warning on the face of Browser-use:** his (!) of 6607 in its description, its site and its README, in two languages, by its own agent; the exact words to him first.
- **E. The custom template** gets A, C and D with its next release, so every new HQ is born with them.

## Two places

| What is needed | Whose it is | By which road it comes |
|---|---|---|
| The Chrome, its windows and sign-ins | the person's | the Claude extension in it, through their Claude account |
| The Claude account of HQ 00 | the core's person | the sign-in of the core, once, at the installation |
| The Claude account of HQ 01 and further | the person of that HQ | their own sign-in on the page «Подписка Claude Code» of that HQ |
| The start of Claude Code | the machine's | the HQ's own process |

## Part R. His walk of the road, 31 December, 13:43: it works, two places to mend. FIRST in the order

**Proven by his own photographs (6622, 6623):** «Открывай» opened our page with the house in his real Chrome, twice, in the profile he sat at. This is the first launch through the HQ by his own press on the new road.

- **6621 (his own turn, «Запланируй эту работу»):** «мы забыли сделать с тобой развилку ведь Олег мог существовать в одной из тех вкладок на которые достаточно просто переключиться … предыдущий шаг наверно должен быть таким видите ли вы свой аккаунт в числе существующих если видите то перейдите в него».
- **6623 (came while I worked):** «ты открыл вкладку, но не перешёл на неё … повтори в цикл снова открылась вторая вкладка … мы не попытались сделать открытую вкладку активнойа во-вторых не предложили за запасной вариант если она неактивна согласен? Исправь это пожалуйста в обоих вариантах и для личных штаба и для нормативного элемента браузер». The code of it waits for his «да» to the drawings.

**The drawings:** `logs/1043/road-stills.mjs`, `logs/1043/stills/r1…r3`, all three on `road-three.png`.

| Part | What changes | Where | Proof |
|---|---|---|---|
| R1 | After 54 a new step «Есть ли здесь ваш аккаунт?»: «Он уже открыт» → 58, «Вижу его в списке» → R2, «Его нет» → 55, «Добавить профиль» | HQ | a walk of each of the three keys on the stand-in |
| R2 | «Перейдите в него»: Chrome's list has names and no mails, so the mail is compared after the switch; «Не та» → the next one, all looked at → «Добавить профиль» | HQ | the same walk, both keys |
| R3 | «Нет, не вижу» never opens a second tab at once: first «Вкладка открылась рядом». Only «Такой вкладки нет» → the next Chrome of the list, or «другой компьютер» | HQ | the count of openings on the stand-in: one after «Нет», not two |
| R4 | Our page names itself in the strip of tabs: the title «Нажмите сюда» and the house as its icon (today both tabs say «Личный Штаб») | HQ | the title and the icon in the page's own markup |
| R5 | The engine tries to bring the new tab forward and says honestly whether it did | Browser-use, then by the kit into the HQ | one trial in his real Chrome, by his leave |

**What is known of R5:** the documentation of Anthropic (code.claude.com/docs/en/chrome) names no way to make a tab the active one, and the tools we have seen name none either. So it is a trial with an unknown end, and R3 with R4 has to be good enough without it. The switch of tabs by the core (`npm run browser`) works only on the node's own computer: not a way here, the person's Chrome stands elsewhere.

**Price, my estimate:** the HQ about 60 thousand tokens, Browser-use about 25.

## Part S. The end of the road as a show on two test sites (6627, 13:50, his own turn): ordered, nothing is built yet

His words, shortened: «явно предупредить человека о том что это фейковое запись для демонстрации … выпустить свою миниатюрную парикмахерскую и свою миниатюрную ресторан … не переживайте платить деньги не придётся, просто оставайтесь на активной вкладке и смотрите как курсор реагирует … открыть календарь посмотреть свободное время … забронировать он потребует e-mail, вписать тот же самый e-mail который есть у аккаунта … стрижку или укладку или стрижку + укладка … на улице или внутри помещения и столик на одного двух трёх или четырёх … агент нажимает кнопку отправить … на эту почту должна прийти информация о том что это был тестовый режим … проверить спам … разместить на Fractera … закрытый от индексации … только на одном английском языке минимальный интерфейс все очень крупное … наверху заголовки … тестовая парикмахерская тестовые ресторан … вернуть ссылку … Скажи как ты понял мою задачу».

It takes the place of the two requests of screen 73. **Said back to him; his 6629 (13:51) is read as his go, for both roads at once, and for a section «Тестовый режим» in his document, to be filled with real screens later.** The task for fractera.ai: `data/main-agent/files/fractera-ai-two-test-pages.md`, sent to him. My additions, not agreed: pressing and typing are not built today (the lock refuses them), opened first for these two pages alone · «Отправляй» is his press, for the mail leaves for fractera.ai · one or two letters a day to one address, no free text in the letter · the cursor of the extension was not looked at; else the page draws it · the site is down → said, the browser stays connected.
**After his «да»:** the task for fractera.ai as a FILE of its own (he forwards it), who sends the letters there is asked in it.

## Settled by me before the code (31 December, 13:50; the drawings and the price wait for his yes)

**The drawings of the HQ's five screens:** `logs/1043/stills.mjs` (laid into the live page, 390 and 320 px), the pictures in `logs/1043/stills/`, a copy for the builder in `data/services/kub97/1043/drawings/`. Data on them (Booksy, Google Карты, LinkedIn, the dates) are an example. NOT shown to him yet: he has the walk of the road first.

- **The change of the subscription repeats no step of the extension:** step 2 leads into the agreed road 46 to 73. One road for everybody, and nothing to keep right twice.
- **The sign-in stays inside Telegram** (4664): HQ 00 leads to the Pult of the main bot, HQ 01 and further to the form of its own Mini App (`lib/node/tg-app/claude-signin.cjs`, modes `toMain` and `own`). To check in the code: a link that opens that very form; before it, the page of the panel is not used.
- **«Выбрать другой браузер» becomes «Подключить браузер заново»:** the agreed road has no choice of browsers.
- **The older browser's functions** (the switch, the journal, «why», words, photo, the guide of the Google key) stay with it until the kit can do the same.
- **The page with the house** is the one named exception from «the pages of the node are closed».
- **The leave takes a press bound to its words:** the core's signature gets a sha256 of site, state, acts and text (`lib/node/owner-press.cjs`): a part of mine, before D.
- **Only reading is built in D.** «Заполнять» and «Отправлять» are recorded and still refused by the lock: said to him with the drawings.
- **An HQ 01 of another person:** the terms of Anthropic are read again before the first one is born.

**The order and the price:** `kub97` 0 and A (20 thousand tokens), `e7xco` A to C (66), then the two pages of the subscription, the kit in the HQ, the leaves last (kub97 D 90, e7xco D 90). The week stood at 75 % at 13:30, the stop is 85.

## Open

- Does an element that is not an HQ (the one that leads the social networks) ask that person's HQ for the browser? Asked in 6600, not answered.
- May the number of a deleted HQ be given again? Mine: no. Not asked.
- The road of the connection is merged in the HQ (771c19e6) and not deployed; it asks Browser-use.

## A closed Chrome can be woken (Roma, 2027-01-01, Telegram 6724), a proposal, his word awaited
His words: «Возможно ты сам можешь разбудить браузер если он находится в числе уже подключённых … на самом деле ты мог бы вызвать браузер и такой метод существует?»
- **Yes, on the computer the node stands on, macOS:** `lib/node/browser.cjs` `open(address, { profile })`, no model. 31 December, 00:20:54: a window of the right profile opened by it, the extension connected by itself at 00:21:29, 35 s (1042, the first launch). Chrome was running then with a window of another profile; a Chrome fully quit is NOT measured.
- **No** for a Chrome on another computer (a node on a server): nothing there hears the node until the extension is connected. Windows, Linux: not measured.
- Browser-use and the HQ never use it: they only ask who is connected. An empty list does not tell a closed tab, a closed window and a quit Chrome apart.
- The shape proposed: «Не подключён» → the key «Открыть браузер» → the core opens the remembered profile with the HQ's page → up to 45 s → «Подключён». By a press alone, never at an opening of the Mini App: a Chrome that jumps up on the laptop by itself is not wanted. To keep: which profile belongs to the chosen Chrome.
- **WITHDRAWN the same hour, my mistake.** Roma, 6727: «получается что мы должны разрабатывать два принципиально разных интерфейса подключение браузера что ли? Но на самом деле Личный Штаб он почти никогда не будет работать на своем компьютере это очень важно понимать тебе особенно сейчас в разработке … давай доделывать и тестировать на сервере жду». A key that works only where the node and the Chrome share a Mac is the special case made the design (section 2 of the instruction, the third time after 1021 and 1030). ONE interface: a closed Chrome → «Откройте Chrome на компьютере» → the check.

## The server is the measure (Roma, 6727, 2027-01-01)
- **Why the road is right:** the docs of Anthropic (code.claude.com/docs/en/chrome, read 1 January): Claude Code reaches the extension by `bridge.claudeusercontent.com`, by the Claude account and its organisation; «uploads work in both local and remote sessions». Seen by us: aifa.dev listed his Chrome on 15 November (751).
- **Not proven: a server ACTING in his Chrome.** Tested first, before the release, because everything else stands on it: the file `data/main-agent/files/fractera-ai-chrome-from-the-server.md` for the main agent of fractera.ai (one page, one press, no `Book`), sent to him to forward.
- **What works on a Mac alone and must not be leaned on:** the tab brought forward (`focus`, `front: true`). On a server `front` is false: the words «Она справа, последняя, с домиком» carry the road there. The walk on the stand-in is done with `front: false` too.
- **Then:** the show and order T merged → looked at here → the release of `kub97`'s road and `e7xco` to the servers (skill before-a-build, server-wall) → his press of the update → his walk ON THE SERVER. His walk on this Mac is no longer the proof.

## What stands between this Mac and the server (read in the code, 1 January, 17:15): three things, not one release
1. **No subscription behind the wall.** `accountOf` (`lib/agent-kit/claude-account.cjs`): a walled element without its own sign-in → `none`. So on a server neither the HQ 00 nor Browser-use can start Claude, and without Claude there is no road to the Chrome. This is part B (991-6), his decision 6603 («устанавливает приложение должен всего один раз внести свою подписку»), never built. It comes FIRST. Design before code, skill `server-wall`.
2. **The screens** are in `kub97` alone: they reach others by a release of the custom template (pinned v0.3.345).
3. **Browser-use** (`e7xco`) is born here and is no part of an installation: how it comes to a server is not decided (preinstalled, or the hands inside the HQ by part C, then a server needs no second element).
- The core itself: Fractera's main stands on 1.3.53; 1.3.54 waits for his press since 08:27 (card `f6c2a560`); everything of 1043 in the core goes after it.
- The node's Claude account changed at 17:10 to ad…@fractera.ai (his own act): the extension under a7… is not seen any more. Before his walk he is told under which mail to sign in to the extension.

## The shortest road to a server: a draft of the plan (1 January, 17:25; no code, goes to Roma after order T is live here)
His frame, 6747: the HQ signs in to Claude by itself on a server, 1043-B is put aside. Two ways for the hands:

| | The hands inside the HQ (part C) | Browser-use beside the HQ |
|---|---|---|
| Sign-ins to Claude on a server | one, the HQ's page «Подписка Claude Code» | two: behind the wall `accountOf` answers `none` for each element by itself |
| What is installed | nothing new: it comes with the release of the custom template | one more element on every server, and how it gets there is not decided |
| A further HQ (01 …) | works the same, on its own person's plan | does not fit: the architect would pay for another person's work (6607) |
| What has to be written | the engine of `e7xco` cut out as a kit (its plan 3, part C: about 45 thousand tokens, NOT built), then taken by `kub97` behind its own door | the birth on a server |

- **Pick: the hands inside the HQ.** It is his decision 6603 and it leaves one sign-in.
- **To settle before code:** (1) the HQ's own process runs as `fe-<id>`: does it start `claude -p` with its own `CLAUDE_CONFIG_DIR` by itself, or by the helper in a unit of its own, as a matter's run does; (2) the signed press of the core through the wall; (3) the chair: one for the HQ, taken from outside.
- **Order:** the kit in `e7xco` → taken by `kub97`, proven on the stand-in, then live here → the release of the custom template → his press of the update → his sign-in on the HQ's page → his walk.
- **Before all of it, still not proven:** that a Claude on a server acts in his Chrome at all (the file for fractera.ai's main agent, his «сейчас или потом?» awaited). It can be tried today, without any release.

## A new server has ONE custom element: «Личный Штаб 00», and here it stands first (Roma, 2027-01-01, Telegram 6762)
His words: «Ну ты зафиксировал? Что каждая новый сервер получает в числе кастомных элементов только один Личный Штаб ноль 00? И правильно ли я понимаю что несмотря на то что сейчас Личный Штаб находится под вторым местом после переезда он будет стоять на том месте где сейчас стоит сайт throughsongs? Если так я бы хотел поменять их местами даже сейчас».
- **Today, read in the code:** the registry of a fresh node holds one entry of kind `user`, `root`, born of the custom template, on the domain itself, first in the menu, shown as «Личный штаб» (`elementLabel`, his 472). Missing: the number.
- **G1, the swap, his order, this node and every other:** the HQ 00 (`hq-number.cjs` `numberOf` = '00') stands first among the custom ones, then the rest as today. One function of the order, asked by every place that now puts `'root'` first by its id (a privilege by id, against section 3): `menu-state.cjs` `menuRows`, `_lib/draft-menu.tsx` `customZone` (rootTree, button, customs; the portion of 12 too), `_components/main-agent-elements.tsx`, `menu-stamp.ts`, `dashboard-rows.ts` (two lists). `menuPage` has `withRoot: false` for the left menu: the HQ must not come twice nor be lost in the portions. Test: `scripts/menu-state.test.mjs`, both ways (the record names kub97 → it is first; no record → root is first). An interface file wants the skills interface-design, use-primitives, use-shadcn first.
- **The build of the core:** only after the report of the builder of order T, and only after his yes to the build itself. Look for what else rides in it.
- **G2, a newborn node:** `root` is «Личный Штаб 00» from its birth: the number and the name given by the installer, on a FRESH installation only. ✗ Not in the shipped registry entry: on a node like this one `hq: '00'` on `root` would take the number from `kub97`. Design with the release for the server.
- **Only the place in the list changes here**, the address throughsongs.com stays with the site. A node without `root`: later.

## The two test sites in the settings, and the switches of a site (Roma, 2027-01-01, 19:15, Telegram 6812): a design talk
His words: «у нас есть список разрешенных действий на сайте в этом списке по дефолту без возможности удалить будут два этих сайта … если пользователь голосом скажет закажи мне в тестовом ресторане столик на снаружи на два человека в субботу в 11:30 то с выключенным переключателем нам покажут все эти промежуточные экраны, а если переключатель будет переведён в положение допустить автоматизацию то агент пройдёт все эти шаги самостоятельно … Например должна быть настройка проекты могут управлять событиями в этом сайте?»
- Proposed by me (6814), his word awaited: the third switch «Отправлять без моего слова», off at first, open only while the agent goes through the steps itself.
- What it asks of the code: the right to answer a question comes from a signed press today; with the switch on, from the words said beforehand. Only the place for it is left free in the engine now (`yes-dynamic.md`, 4); no switch is built before his word.
- The drawing: `logs/1043/sites-1.png`.
- **By voice too (6816, 19:20):** «состояние самих переключателей та же управляется голосом из чата … давай вместе настроем ограничения для сайта номер один … и зависимости от ответа в чате переключатель останутся в нужном положении». Proposed in answer: reading open pages comes before any setting; one message a site with its three switches, cautious at first; off by a word, on by a word and a press; only the person changes them. In this release on the two test sites alone.

## The walk of 2 January and what comes after it
- 02:48:30 to 02:49:52 he walked the barbershop to its end by his own hand, five steps, 82 seconds; the letter came in Russian (6931, 6933, 6935). The mending of the old tab (`e7xco` 1.8.2, dff3e22) is live since 02:52, not proven by his own opening yet.
- 6931: «Просто в этой картинке подсказки убери чёрную кнопку и все будет нормально» → `data/services/kub97/1043/order-picture-2.md`, it replaces the first order. ✗ My own fault: a drawn control on a phone is taken for a live one. A hint shows WHERE to look and never a key that cannot be pressed.
- **The window by a phrase in the chat (6937), planned next, no code:** «пользователь буквально должен сказать в каком браузере я сейчас работаю а в ответ получить информацию о том что в браузере который сейчас доступен … всплывёт окно для подтверждения … на каком он выберет тот и станет основным».

| What is needed | Whose it is | By which road it comes |
|---|---|---|
| The phrase | the person's | their message to the HQ's bot, read by its purpose |
| Which computers are connected | the person's | `chrome/list` of `e7xco`, by their Claude account |
| The right to open the page there | the person's | today a press signed from a Mini App launch; for the HQ's own page alone perhaps their own words in the bot: to settle in the plan |
| Which computer is theirs now | the person's | the black key they press on the page itself |
