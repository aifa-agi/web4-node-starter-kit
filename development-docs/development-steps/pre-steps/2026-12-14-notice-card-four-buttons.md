# Intake — a reminder's card in the Pult gets four buttons (Roma, Telegram 1064, 2026-12-14 15:06 UTC)

Recorded for work, not started. Belongs with step 966 (the proactivity hole) and the fractera.ai task «buttons open the matter»
(`2026-12-14-from-fractera-ai-buttons-to-the-matter-and-owners.md`, requirement 1).

## His words, verbatim

> «Одновременно зафиксируй для работы подобное уведомление которые нам приходит в карточку мало полезно. По сути у меня есть только
> возможность нажать кнопку чтобы что на самом деле даже не понимаю к чему приводят это действие а это длинная строка которую вводит
> пользователя в какой-то Детур приложения вообще полная чушь и ахинеи. Я считаю что такая карточка должна внутри иметь четыре кнопки:
> – узнать подробнее: возвращаюсь достаточно полный контекст что писал пользователь что ответил модель и короткий итог потому что по
> такой строчке вспомнить контекст разговора невозможно.
> – Перейти в проект: кнопка которая открывает проект внутри раздела хронология.
> – Кнопка отложить: раскрывает список: отложить на 30 минут, на 01:00, на 04:00, на один день, на одну неделю, на один месяц.
> – Кнопка выполнено закрывай текущую карточку»

## What he saw (his screenshot, fractera.ai's main bot Mini App, 15:02)

«⏰ Напоминание · Личный штаб · 14:00». The title «Узнать у ядра, кто «Дизайн», и подключить Google Analytics с тегами» is repeated
as the first body line. Below it, the matter's name and a bare URL `https://tinhp.fractera.ai/en/tg/projects/product/fractera/mxn…`
that is cut off, in English, and opens in a browser behind sign-in. The only button is «Понятно».

## The four buttons (his order)

1. **Подробнее.** Unfolds enough context to remember the conversation: what the person wrote, what the model answered, a short summary.
   It is read from the matter's file in its element (the element's `projects -- brief <id>`). The notice text alone cannot hold it.
2. **Перейти в проект.** Opens that matter in its element's Mini App, on the «Хронология» section. This is the fractera.ai task's
   requirement 1. The way checked on the primary source (core.telegram.org/bots/webapps) is `t.me/<element bot>?startapp=<id>`: it
   opens the element bot's main Mini App in the current chat, with the id in `start_param`. It needs «Main Mini App» set in BotFather
   for that bot.
3. **Отложить.** Unfolds: 30 min · 1 h · 4 h · 1 day · 1 week · 1 month. It moves the matter's calendar entry in its element. The
   element already has «Другое время» on its chronology card (his first screenshot today), so the card calls the same act through an
   element door. The core never writes an element's calendar itself.
4. **Выполнено.** Closes the current card. Open question below.

## Where it lives now (core, read 2026-12-14)

- `lib/main-agent-cron/notice.ts`: the notice door. It keeps the words for the Pult's «Уведомления» until «Понятно» (893-2). A
  project element's notice goes to the main chat and to its own Mini App, and «Понятно» in either closes both (one store).
- `app/api/node/tg-app/route.ts:124`: «Понятно» on a notice (893-5, 947-2).
- `lib/node/notices.cjs` (the store), `lib/node/tg-app/page.cjs` + `page-window.cjs` (the Pult's window).
- The element side, a born custom element: its own Mini App's notice window. Its matter, clock and «Другое время» are in the custom
  template, `lib/projects/clock.mjs`.

## Open, to ask Roma before the plan

- «Выполнено» closes only the card, or also marks the matter's step done in its file (and switches off its calendar entry)?
- The same four buttons in the element's own bot (its Mini App's notice window), or only in the main bot's Pult?

## Rules that apply

Mock first: a 390-px screenshot from the real markup goes to Roma before any release (memory «mock-before-release»). Rows are TgRow
and there is one blue primary button per screen, so the four buttons need their layout agreed in the mock. The secure way to the
element's data is its own door with the node key (i2i). A notice of an `app: own` element never reaches the Pult (the fractera.ai
task's requirement 2).

## How it went (moved from current-steps.md, 2026-12-14 16:15 UTC)

**967 — a reminder's card gets four buttons (Roma 1064, 14 Dec 15:06 UTC), recorded for work:** «Подробнее» (his words, the model's answer, a summary — from the matter's file) · «Перейти в проект» (the matter in its element's «Хронология»; = fractera.ai requirement 1, startapp) · «Отложить» (30 min · 1 h · 4 h · 1 day · 1 week · 1 month — the element's «Другое время» through its door) · «Выполнено» (closes the card). Intake pre-steps/2026-12-14-notice-card-four-buttons.md. Asked: does «Выполнено» also close the matter's step?
Roma 1066: «если это не очень сложно то выполни это сейчас … в ближайшие 30 минут». Told him (1067): whole — no; stage 1 in the core now. 967-1 DONE in code (commit below): reminder card — words without a bare address (plainText), «Подробнее» (only what the card hides), «Отложить» 30m·1h·4h·1d·1w·1mo → the core's calendar (reminders.mjs addReminder `notice`{from,who}; runner brings it back under the element's name; lib/node/tg-app/notice-door.ts, action `snooze`), «Выполнено» (= seen). Other notice kinds keep «Понятно». notices.test 12/12. Mock 390 from the real page (tg-app:preview sample reminder). Roma 1072 (15:15): «что по поводу этой строки бестолковой … добавилось две кнопки: Desktop, Telegram мини app» — the bare link line removed everywhere (it had moved into «Подробнее» — my miss); rows «Desktop» (web_app_open_link) and «Telegram Mini App» (web_app_open_tg_link /<element bot>?startapp=<matter id>; no Main Mini App → the bot's chat, core.telegram.org/api/links); «Подробнее» hidden until stage 2. tsc caught notice-door.ts TS2322 (fixed, tsc RC=0). notices.test 13/13. Prebuild on 7f8dda95 RED: the words guard (a param named «block») → renamed (mark), prebuild rerun. Roma 1075: «Подробнее» must show how the dialog went — «имитацию … в виде чата карточка слева карточка справа … нету этих данных … или … нескольких функций?». Facts: the node's diary data/node/memory/episodes/<YYYY-MM>.jsonl {t, agent, session, who person|agent, via telegram|terminal|core, text} — 6130 lines in Dec, element talks included (zkya7 48 telegram). Mock 1076: real zkya7 slice 1 Dec 16:02–16:15 as bubbles (person right, agent left, 5-line clamp), «Что решили» on top (written by me in the chronology's form). Design: the element records the session + time into the matter at `projects add` (exact slice) — template; until then the core searches the element's diary by meaning. Not checked: the diary of walled elements on a server. Asked: build «Подробнее» like the mock? Roma 1080 (15:24) — the architecture: «четыре кнопки зафиксированы в нижней части экрана лучше в сетке два на два. Все остальные часть … контейнер с вертикальной прокруткой и ленивой загрузкой … примерно 10 последних сообщений … вверх … индикатор загрузки сервер возвращает ещё 10». My fill (mock arch-a/arch-b, 1081): fixed header (kind · element · time, title) + pinned «📌 Что решили» (stage 2, from the matter's chronology; absent until then); the feed (10 newest, up → spinner → 10 more, position kept, day separators, «Начало разговора»); fixed 2×2 grid Desktop · Telegram Mini App / Отложить · Выполнено (only «Выполнено» blue; no matter link → only the bottom row); «Отложить» → a bottom sheet of 6 times + «Отмена». Door action `talk` {id, before} → 10 lines {t, who, text} + more, from the node's diary, this element only, person/agent words (no core lines), no model. Anchor: stage 1 meaning search in the element's diary, else the lines before the notice; stage 2 the matter records its session+time. An `app: own` element's talk is refused (the architect never reads another owner's talk). The stage-1 window code (b6fab4d6) gets this layout before the one build. Roma 1082: «обычное сообщение … в формате Telegram компактные и красивые … сообщения от терминала это жуткая свалка» → the feed shows ONLY via=telegram lines (Dec: 59 element telegram lines, terminal 384 of work notes); a matter talked only in the terminal → the feed says so in words. Roma 1086 «Да» (15:31) to the design. BUILT in code: lib/node/notice-talk.cjs (diary rows of that agent, via telegram, person/agent; anchor by recall.recallBest → findings; first page ends with the anchor's answer; before/after pages of 10; own app refused; static requires — BUNDLE_REQUIRES), notice-door.ts talkAction + route action `talk`, lib/node/tg-app/reminder-window.cjs (fixed header, lazy feed both ways, day separators, «Начало разговора», 2×2 grid, sheet of 6 + «Отмена»), words (laterTitle, talkStart, talkEmpty, talkOwn, talkFail, you), preview stub answers `talk`. notices.test 16/16 (talk on a synthetic diary). Bench 390: 10 → 12 on scroll up, no console errors. Real diary check: zkya7 «документ Fractera + Claude» → found, page ends 16:13, newer below. Roma 1087 asked: with 100 topics can plain functions show only related messages? Answer 1088: half-solved — the node names a message's matter at write time (came-from exact, the agent's `projects <id>` exact, threads.cjs ~4/5 measured 912-4) but never stores it; storing a matter id in the diary row makes the feed a filter. Asked: add it to this build (+1–2 h, core only)? Prebuild GREEN on af8fba79 (tg-app.test had refused innerHTML='' → replaceChildren). Roma 1094: «стандартный чат … идентификатор чата плюс идентификатор сообщений плюс … частей … ai sdk … эталонный … 0% 50% или 100%?» → 1095: ~20%; the reference verified in node_modules/ai 7.0.89 (persistence guide, UIMessage/FileUIPart); the diary-tag NOT built; intake 968 chat store = pre-steps/2026-12-14-968-chat-store.md. Proposed: build the 967 screen now (its feed source swaps to the chat store later), plan 968 for his yes. Roma 1096: scale? ready engines? «рядом построить новую архитектуру потом постепенно переключиться»; → 1097 (measured: a feed page 165–175 ms reading the whole diary, ~12 MB/month): critical at scale, build alongside with dual write, the law + a guard. Asked: fix the law and start 968? Roma 1098 (Drizzle? feed + semantic search «два года назад») → 1099; 1100 (Drizzle per element? summaries to deep memory?) → 1101: no Drizzle — chat_messages beside THREAD_TABLES in the element's «Данные» space; three layers (chats · vectors · deep memory facts at milestones). Waits: «фиксируем так?» → 968 plan; and the build yes for 967.
Stage 2: «Перейти в проект» (startapp + BotFather Main Mini App), real «Подробнее» and the element's own calendar move (template).

## State at 16:15 UTC

- **Built in code, not built into the core.** Commits cf71de8b, 7f8dda95, b6fab4d6, a5d87cd7, af8fba79. On af8fba79: prebuild RC=0,
  tsc RC=0, tg-app.test 27/27, notices.test 16/16.
- **Waits for Roma's explicit yes to the core build** (asked 1079, 1093; never build without it).
- **After the build, the live proof.**
  - A core reminder with `notice`{from: an element with a bot} a minute ahead fires, and the Pult shows the screen.
  - «Отложить 30 минут» → an entry in the core calendar → it comes back under the element's name.
  - The feed on a real element (dqtfc or zkya7 rows).
  - Roma's phone is the final proof: Telegram signs the Pult.
- **The feed's source is the diary, a bridge only.** It swaps to the chat store in 968, and the UI and the door's contract
  (`talk` {id, before|after} → lines, more, newer) stay.
