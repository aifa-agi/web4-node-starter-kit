# 1011 — A matter of the day is talked over by a planner, in the general chat

**A design talk, nothing is built and nothing is ordered** (his 4110: «Накапливаю вопросы я буду показывать тебе дальше идеи» — in 4105). A plan is written only when he says so.

## His words (verbatim)
- **4105, 24 Dec 07:25, with five screenshots:** «Передаю тебе первый реальный запрос и начинаю описывать наш потенциальный промах хочу с тобой это обсудить: – я буквально начал диалог в ленте общего чата личного штаба который не относится ни к проекту ни к строительству а явно относятся к планированию. Это не отменяет необходимость создание проекта однако очевидным должен вызвать новую сущность в чат которая определяю что речь прежде всего идёт о продуктах магазин нужно провести со мной диалог на тему планирование что-то вроде: о давай запланируем это ты в какой-то конкретный магазин хочешь сходить или пока не определился. Накапливаю вопросы я буду показывать тебе дальше идеи»
- **4110:** «Также имеет смысл спросить есть ли у меня цель оказаться в магазине в какой-то конкретное время или платформа должна спланировать подходящее. Нужно ли создавать сущность которого мы переписываемся с фокусом планирование в большей степени чем проектирование я точно не уверен но логически как будто бы это другого рода задачи но может быть это просто инструкция? Проблема в том что если ты инструкции дешёвая модель её может пропустить.»

## The live case behind it («Рома 2», 24 Dec 07:14, message 258)
«Сегодня до обеда успеть закупить продукты на праздник» → the router: `new`, handed to the face; the face made the matter «Продукты на праздник» (Питание › Список покупок), chose the reminder 10:00 by itself and asked for the list of goods. Neither the shop nor the hour was asked: the day shows the matter «без времени», «Карта дня» — «ехать некуда».
**Why:** the hour is asked by code only for a matter whose hour others set (`settledOf`, the template's `lib/day/say.mjs:37`: a doctor, a boat, a plane); an errand is not among them. A matter with neither a place nor a kind never reaches Geochron's `propose` (`lib/day/offer.mjs:35`).

## My answer (4111)
An entity for him — «🗓 Планировщик», a voice of its own in the general chat; inside, the questions are asked by CODE: the router already reads the kind, the place, the hour and the minutes; what is missing for a plan is asked one at a time with buttons (where · when, or «Подбери сам» — Geochron's `free` · its answer with «Принять»). No further model: a rule buried in an instruction was missed by Haiku 0/2, as its own step 7/7 (21 Dec); his own 3486 — the action is a script's. The matter is made quietly.
**My one question to him:** the matter's card at once, as now, or once the hour and the place are agreed? My leaning — the second.
