# 972 — a matter's start is the person's choice: «В работу / Позже / Обсудить» in a one-message window of the Mini App

Status: PLANNED; Roma's «В работу» (1440) to the three choices, his shape (1446, 1456) and «Да … вынесли решение в Telegram мини
приложение?» (1459) to the screens; told him (1460) the plan of five substeps is written and work starts in a fresh window.
Mocks: `logs/972-start-choice/` — start-choice.png (his first idea), sheet.png (the window, 3 states), many.png (his phrase, 4 screens).
Address: the custom template's workshop (main → one release with the held v0.3.301 line fix), the core's shared skill source only
(`lib/instructions/skills/…/proactivity/SKILL.src.md` → `npm run instruction:element -- templates`); NO core build; live on «Рома 2».

## 1. Retelling and decisions (his words verbatim)

- **The hole (1435, 16:13):** «пользователь кидал шесть задач. Агент простаивает ресурс есть, а задача такие что ну нужно просто делать
  и по какой-то причине они отложены в запуск на завтра». Found: `add` sets tomorrow 10:00 (914, his 3748 — a safety check); `why:
  'step'` exists in the dispatcher (template `lib/matters/dispatch.mjs` WHY, core `lib/agent-kit/matter-run.cjs`) but NOTHING sends it.
- **1437:** «при заведении дела нужно проанализировать и проконсультироваться с пользователем … Кнопки: в работу, в план, диалог …
  первое сразу же запускают в работу вторая … выпадающие список который мы уже делали 30 минут час … завтра через неделю».
- **1440:** «именно так я это и видел. В работу». **The blocker (my check):** the official Telegram plugin (server.ts l. 738) answers and
  drops every inline press but its own `perm:*`; one poller per bot → nobody hears an inline press. **1446:** «вывести Telegram
  приложение в котором нет ничего кроме этого одного единственного сообщения … Мне кажется это простое и понятное решение» = web_app
  buttons opening a one-message window. **1465** (doubt) → checked the primary source: Claude Code channels are a research preview,
  only allowlisted channels register; a forked plugin needs `--dangerously-load-development-channels` (dev only) → B waits for Anthropic.
- **1442 (several troubles in one phrase):** «Нужно сходить в магазин купить хлеб молоко сметану, да обратном пути заехать в типографию
  заказать буклеты и посмотреть что там барахлит в машине». **1456:** «ты здесь увидел один ответ и два дела … для каждого из ответов …
  кнопку … уточнить подробности? Пользователь нажимает … открываются окно в нём переработанный Самаре этого вопроса и три варианта ответа
  если пользователь выбирает позже то добавляются ещё эти ответы». **1459:** «Да это как раз тот вариант …».
- **I assume that** the buttons say his words «В работу / Позже / Обсудить» (asked in 1458, his «Да» 1459 to the screens); the six
  times are the 967-1 list (core `lib/node/tg-app/words.cjs` laterBack); the agent marks its recommended choice (blue).
- **I assume that** a list of errands (bread, milk) is no matter: a line with a place reminder (918, `near.mjs`), no button.

## 2. What is reused

`projects reply` (web_app buttons — `telegram.mjs` sendWithButtons/sendCard; 971's card); the Mini App (`tg/`, its ticket and
`adminOfMiniApp`, `fromOwnPage` for a press — `tg/api/artifact/route.ts`); `runMatter` (dispatch.mjs) and the core's runner (`step`
already accepted); the clock (`lib/projects/clock.mjs`: planNext/armNow, `--work` = the executor wakes); the matter's summary
(`setSummary`, tg_nodes.summary); place reminders (`lib/projects/near.mjs`); the matter's screen with its field (B3).

## 3. Limits

A press is the person's (only `fromOwnPage` + the ticket, never an agent's command); one slot per element (a busy executor → queue);
«only agents talk to agents» (the window calls its own element's door; the door calls `runMatter` — the core starts the element's OWN
agent); the person's act is never a chat line; texts through the dictionaries (en, ru); interface skills before every .tsx; no core build.

## 4. Observable results

1. A new matter's answer in Telegram carries «<emoji> <title> — уточнить» (one per matter, ≤3); the list of errands a line, no button.
2. The button opens a window with ONE message: the matter retold (what I do without you · what I need from you) and the three choices,
   the recommended one in blue; «Позже» adds the six times; a choice closes the window.
3. «В работу» → the core's log `[matters] <el>: <matter> started (step)` within seconds (or `queued`); «Позже · через час» → a clock
   entry in work mode an hour ahead; «Обсудить» → the matter's screen with its field.

## 5–6. Substeps

| # | Result | Where |
|---|---|---|
| 972-1 | the answer at a matter's birth: `reply --choice` → «— уточнить» web_app buttons; the retold text + recommendation kept | template projects.mjs, telegram.mjs |
| 972-2 | the one-message window (page under `tg/`): retold text, three choices, six times, closes itself | template Mini App |
| 972-3 | the door `tg/api/choice`: work → runMatter(why 'step'), later → the work-mode clock entry, talk → the matter's screen | template |
| 972-4 | the agents know it: the skills proactivity (shared source in the core) + telegram-mini-app; several troubles → split, the list a place reminder | core skill source → templates |
| 972-5 | one release (with v0.3.301's line fix), «Рома 2» takes it, live: his phrase of 1442 → the screens of many.png; his screenshot | release, dqtfc |
| 972-7 | one card per matter, the picture at every next step, the badge of an artifact (remarks 3, 5, 6, 7) - committed 3c70ea5 | template |
| 972-8 | an element stays on Sonnet · medium until the person chooses (remark 8) - rides in the release of 972-7 | template `.claude/launch-model.txt`, two pickers |
