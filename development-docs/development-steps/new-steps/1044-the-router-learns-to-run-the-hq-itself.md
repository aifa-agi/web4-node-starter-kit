# 1044. The router of «Личный Штаб» learns to run the HQ itself (PLANNED, not started; after the browser of 1043)

**His words** (Roma, 2027-01-01, Telegram 6722): «идея которую надо будет зафиксировать и обязательно реализовать … ещё один слой маршрутизации который будет управлять самим этим телеграмм
и не приложением … Личный Штаб должен понимать когда речь идёт о том чтобы создать проект а когда о том чтобы управлять приложением например … я забыл как вообще найти тот браузер в котором я
могу … настроить мою аналитику. Ну или просто скажет открой мой браузер на ноутбуке … вернуть в общий чат ту самую форму которая существует в интерфейсах настройки если она существует либо
просто выполним действие. Оценку этому и скажи стоит ли это сделать прямо сейчас или запланировать это отдельным шагом?»

## What is there today (read in `lib/instructions/element-v2/router.md`, `router.schema.json`)
Nine desks, one call of Sonnet, several parts in one message: `answer`, `matter`, `new`, `build`, `element`, `review`, `command` (the node's commands: remember, opus, context …), `face` (tells in words
how the HQ works), `ask`. None opens a screen of the HQ or moves its settings. «Driving the browser» is named in the description of `element`: «открой мой браузер» may go there wrongly (not run; the first case of the bench).

## The assessment of the core
- Worth it: the settings grow faster than a person remembers where they are.
- A tenth DESK, not a layer: the same call decides, no second model, no second wait.
- The desk names an act from a CLOSED list kept by code (id, what it is for in words, the screen, whether it only shows or changes). The list is taken from the HQ's own pages, so a new screen joins by its card.
- Shows or opens: done at once. Changes (a switch, a leave, a subscription): the form itself comes into the chat and the person moves it.
- The feed of the Mini App shows the real form, the same component as the page. Telegram's own chat cannot draw it: there a button opens that very form.
- Edge: «сделай кнопку в настройках» = build · «настрой мне аналитику сайта» = a matter · «где настройка браузера» = this desk · a wish with no screen = `face`, in words, never an invented form.

## Why a step of its own, after 1043
The router is the core's (a core build, its bench with every old case green again); the forms of the browser are being changed this week; the builder of the HQ is busy. The first two acts come ready from 1043: «открой мой браузер», «где мой браузер».

## Before the code
The list of the HQ's screens and switches from its own agent · one drawing: his phrase → the form in the feed · the cases of the bench with the expected answers · his «да».

## Two places
| What is needed | Whose it is | By which road it comes |
|---|---|---|
| The phrase and its language | the person's | their message to the HQ's bot, read by its purpose |
| The hour or the day a phrase names | the person's | the zone the HQ keeps of them, never the machine's |
| The settings and the screens that are turned or opened | the machine's | the HQ's own records, by its own doors |
