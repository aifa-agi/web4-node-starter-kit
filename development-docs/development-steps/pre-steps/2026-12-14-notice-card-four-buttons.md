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
