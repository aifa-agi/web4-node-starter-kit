# 1009 — The full cycle of planning, by itself: the HQ and Geochron work as one

**Ordered:** Roma, 2026-12-23 16:50, Telegram 4069 (verbatim): «Переведи себя на максимальный режим размышления и переходи к полноценному завершению полного цикла планирования. Возможно нужно сбросить контекст и поставить себе
задачу. Ведь мы много много много времени работаем над тем чтобы поставить это решение и каждый раз ты пытаешься мне выглядеть какой-то костыль наполовину готовую мы можем уже сейчас пройти полный цикл разработки и закрыть взаимодействия
планировщика и Геохрон? Или все ещё нет? И ещё Геохрон презентации показывает нам React Flow инструмент для ручного планирования и группировки задач можем ли мы в первой версии выпустить режим автономной без этого инструмента? … Жду результат».
4065: «Три дня плотной работы … никаких признаков того что у нас есть прогресс». 4067: does planning use Geochron in full, what does it return, does it group by Wickens?

**The goal, one sentence:** he says a matter in his own words → it is set where he can really be, with what it goes together with, and he learns by himself when to leave and what broke; no tool of hand-planning.

**Measured 23 Dec 16:48:** `countDay` (template `lib/maps/engine.mjs`) has ONE caller, `lib/day/ways.mjs` — the screens. The secretary sets a time without asking. Geochron's `POST /api/day` is live: thread, leaveBy, spare, short,
fits, tightest, next, beside (NOT judged). Its remaining parts: `data/services/s1f03/984/plan-of-the-day.md` — 2 «what goes together», 3 «fewer trips», 4 «his hand», 5 `check`/`confirm`.

| # | What he gets | Whose | Proof · negative |
|---|---|---|---|
| 1 | A matter with a time and a place is asked of Geochron BEFORE it is set: «не успеете: не хватает 22 минуты, свободно 15:30» — the check in the script `npm run projects -- next`, never left to the light model's memory | custom template | a real phrase → the refusal and a free time · Geochron asleep, no map, no home, no place → set as today and said so |
| 2 | «Подкаст в дорогу», «звонок не за рулём» — Wickens' resources; the loads judged on HIS real matters, not only on the 26 pairs its own hand wrote | s1f03, part 2 | pairs he can check himself · an unknown activity is «not judged», never guessed |
| 3 | «Три дела одной поездкой: 60 минут вместо 110» and the four groups | s1f03, part 3 | the same call twice — the same plan · nothing to save → no proposal |
| 4 | The proposal in the HQ: on «Карта дня» and one line in its chat, «Принять» / «Не надо»; accepted → the project moves its own matter. Geochron only proposes | custom template | accepted → the calendar changed, seen on the screen · refused → never offered again that day |
| 5 | A day that breaks by itself (late, a matter grew, moved): one line, once — 1006-8 | custom template | a broken day → one message · two counts → still one |

**Not in the first version:** React Flow and every tool of hand-planning, traffic, buses, two-sided `confirm`. The landing must not promise as working what is not here: check its words when 2–4 are live.
**To decide by myself, not to ask:** the order of building (1 and 2 at the same time, by different hands), the thresholds. To ask: money, a publication, «разверни», the core build.
**Rules of the work:** a still of the proposal (4) to him before its code; each finished part goes to his phone at once, never kept for a big deploy (4065); every part tried on his own matters of kub97, read-only.
