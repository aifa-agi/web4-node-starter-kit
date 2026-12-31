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
