# 1006 — The day in three screens: «План», «Дела», «Карта дня»

**His words.** 2026-12-18, Telegram 2508, 2510, 2525, 2538 («Согласовано»), 2548; 2026-12-23: 3916 (the thread, «+2», «В чат»), 3935 (the calendar beside
«Сегодня», «завтра» in words, a new opening — today again), 3945 («эти три экрана мы должны решить в рамках этого цикла»), **3955 «Да это то что нужно»** —
to «Строим все три?» with three pictures. His words of 3851 (the finder) wait next to it, not in it.

**The pictures are the task:** `logs/996/day-stills-3/trio-{1-plan,2-dela,3-karta}.png`, `1-segodnya … 4-pustoy-den.png`, `logs/996/day-stills-2/` (a stop opened, a
matter moved). Their code is real and stands on the template's branch `w-984-day` (worktree `custom-993-10-11`): `tg-day.client.tsx` (the head of a group,
the bar of a screen, the calendar), `tg-dial.client.tsx` (the clock over the scale), `widget-dynamic-tg-day/` — `board` («Дела»), `moment` («План»),
`thread` + `beside` («Карта дня»), `lib/day-words.mjs`, `components/ui/calendar.tsx` (react-day-picker 10), the map part's many roads and numbered pins, the quote
in a matter's chat. OUT before a release: `tg/day-mock/`, `DAY_STILL`/`WORDS_STILL` on the home.

**One day, one door.** `tg/api/day?d=YYYY-MM-DD` → `{ now, matters, timeless, planned }`: `matters` in the shape of `DayMatter` (id, title, path, from, to, leave?,
itself, done, tone, place?, chat), `timeless` — of this day with no time, `planned` — the days of the month that hold something. No model. Sources: the
next steps of open matters, the calendar's entries, what is done today, an agent's run going on now (`itself`).

## Substeps (each: its proof named, one negative) — 1 DONE 7d4bdd3a · 2 DONE 1ef95a83 · 3 and 4 DONE de869f63, 12ecb13b · 5 DONE v0.3.328 (f3d49104) · 6 DONE 26877fcb, v0.3.329 (1a61a00b) waits for one press · 7 and 8 left; branch `w-1006-day`
1. **A next step with a time AND a place AND its minutes** — today it is one or the other: the store, `npm run projects -- next … --at … --place … --minutes …`
   (none → 30, said as assumed), the reminder by place beside the one by time, the secretary's words and the skills. *Neg.:* a step with only a time works as
   before; a place not yet his is asked, never assumed.
2. **The door of the day** with its tests on a real folder: a day of matters, an empty one, a day past, midnight and the change of clocks, 200 matters.
   *Neg.:* a stranger gets 401; a closed matter is not in it; another owner's matter never.
3. **The home** on the real door: the tiles' lines of any day, the dots, an empty day → «Запланировать этот день» → the chat with the day quoted.
4. **«Дела» and «План»** on the real door. The faces of «План» are the screens that exist (the matter's chat, its artifact, the road to its place); a face the
   matter has not is quiet. «Выполнено» — the door that closes a step today. *Proof:* `logs/996/day-stills-3/press-7.mjs` on real matters, a phone's width, a
   day of one matter and of thirty. *Neg.:* the needle where nothing is → «Свободно», the next matter named.
5. **The release v0.3.328** together with 1003 (late minutes) and 1004-1 (the day theme only); kub97 takes it, its deploy — with his word.
6. **«Карта дня»** — Geochron's door `POST /api/day` (its part 1, given to it 2026-12-23 11:09, the task in `data/services/s1f03/…`): the thread, «leave by», red
   where he does not make it. With Geochron off or without a map the screen says so and shows the order without roads.
7. **What goes together** (Geochron's part 2, 180–350 thousand tokens, inside his yes): the suggestions of a stop's «+N» and of a free half-hour.
8. **A day that breaks by itself** — one line in the HQ's chat, once.
