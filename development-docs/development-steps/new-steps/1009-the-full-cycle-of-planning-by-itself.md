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

## Where it stands — 23 Dec 17:20 (this part is rewritten in place)

**The contract of both halves is one file:** `data/services/s1f03/1009/TASK.md` (Geochron builds by it, the cabin is written against it): `ask` → `asked { fits, against, leaveBy, free }`, `pairs`, `propose` → `proposals`, the dictionary of
KINDS by a door, `place` with `kind: true`. Changed by me against Geochron's own plan: **the published model of Wickens** (2008, p. 451–452: demand 0–2 each + the four shared dimensions = 0…8; ours: ≤3 together, 4 a mark, ≥5 apart; two named
rules: a phone talk at the wheel, hard breath is the voice) instead of a formula of its own — it holds 26 of 26 (`1009/wickens-26.mjs`). So 4067 «по теории ли?» gets an honest yes once the 40 pairs hold.

**Found:** in kub97's real calendar NOT ONE entry has a place or minutes — `secretary.md` item 3 shows `next` without them and the router's `place` is only of what already happened. Without the upstream below every check is silent on his own matters.

**Line 1 — BUILT, not proven live: the template, branch `w-1009-cycle`, ff0962fb (types 0, 10 new tests green).** The hour is set as he said it (his time is his; no matter is lost), then the engine is asked and CODE says it:
- `lib/day/kinds.mjs` the ids · `pen.mjs` an entry keeps `what` · `day.mjs` rows carry it, a day with no minute carries place and minutes · `ways.mjs` `frameOf`.
- `fit.mjs` one matter against its day · `fit-words.mjs` the words · `say.mjs` `entrySaid` (every road goes through it), `takeSaid` (with the matter's `reply`), `saidNow` (a door, 5 s) · `asks.mjs` table `tg_day_asks` (time | plan; new → asked → taken | left | gone) · `move.mjs` `moveAll` (all or nothing; for the proposals too) · `answer.mjs` the press, back again, an old question ended.
- `scripts/projects.mjs`: `next`/`event` `--what`; `add … --at --place --minutes --what` born and planned at once; a NAMED place is found on his map by itself (`placeByName`; 19 phrases tried: «Леруа», «аэропорт», «Лос-Гигантес» right in 10–50 ms) and told; `reply` puts the line under the answer or sends the question as its own message.
- The window `tg/day/<id>[?to=]` (`widget-dynamic-tg-day-ask`), door `tg/api/day-ask`; `tg/api/next` answers `ask` → the picker opens that window; `tg/api/place` — a place marked later brings its road.
LEFT in line 1, in this order: (a) `test:day` in package.json; `test:projects`, `test:chat`, `test:maps`, the lanes; (b) Geochron's report → its real field names and kind ids into `fit.mjs`/`kinds.mjs`; (c) the bench (`logs/1006/seed.mjs`, `serve.mjs`) with a real phrase through `npm run projects -- add … --at`, the window looked at 390 px both ways; (d) the papers: skill `proactivity` §3 and §3a (rewrite, not add), `lib/projects/README.md`, the tg README; (e) **the core's half:** `lib/instructions/element-v2/router.{md,schema.json}` and `listener.*` read `spot` (where it WILL be), `minutes`, `what`; `route-hook.cjs` `attrsOf`/`timeOf` pass them beside `at` and `wall` (the template already takes them: `attrs.mjs cleanTime`), also for desk `new` in `readingOf`; `secretary.md` item 3 with `--place`, `--minutes`, `--what`; receipts and `locks.json` — `scripts/router-bench.mjs`; it rides in the core build 1.3.47 — his «да».
**Line 2 and `free`** — with Geochron since 17:00 (its clean window, high, plan approved till 25 Dec 17:00 UTC). It reports → `node logs/1009/pairs-40.mjs` (my forty verdicts, written before its loads, NEVER shown to it: ≥ 36 hold, none from apart to together) → deploy it (`POST /api/node/deploy {ids:["s1f03"]}`), `describe:publish`, then **line 3** (`propose`) in a clean window.
**Line 4 — a still to him before its code:** on «Карта дня», above the map, one card — the proposal in one sentence («Три дела одной поездкой»), what it saves («60 минут в дороге вместо 110»), its rows «10:30 Купить полку», «Принять» · «Не надо»; in the chat one line with one button into it, never again that day once refused (`tg_day_asks` kind `plan`, key = the proposal's id). One proposal at a time, the best first.
**Line 5:** `leaveBy` is known → the reminder of a matter with a road comes at the time to LEAVE, not at its start; the element's own minute, no new timer; the day counted again only when the calendar changed; a broken day — one line, once.

