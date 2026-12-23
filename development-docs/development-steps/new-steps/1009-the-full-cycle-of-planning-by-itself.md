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

## Where it stands — 23 Dec 18:12 (this part is rewritten in place)

**The contract of both halves is one file:** `data/services/s1f03/1009/TASK.md` (section 7 — part 1 accepted, what may be moved, what a proposal's numbers must carry).

**Geochron, part 1 — LIVE since 17:25, 65de79c:** `ask` → `asked { fits, against, leaveBy, free, assumed }`, `pairs`, the door `kinds` (27), `place` with `kind: true`, our curve. Its 26 pairs hold; my hidden forty (`node logs/1009/pairs-40.mjs`): 39, none from apart to together. So 4067's «по теории ли?» is an honest yes.
**Geochron, part 2 `propose` — LIVE since 18:08, 9423c09** (`1009/REPORT-2.md`: ten points for the cabin). The live engine on the bench's day (`node logs/1009/propose-live.mjs`): the shelf 17:00 → 10:15, 48 min of road for 83, one trip for three; the podcast into the road to the airport; two calls while the master is waited for. MY WORD TO IT, not sent yet: agreed about the Tuesday (11:40); part 3 = the papers + home between two far hours in the thread itself, by a new field of the call, so that «Карта дня» and `road.before` say one thing. Give it after 21:20.
**The still went to him 18:09 (4082, 4083), «строю именно так, если не скажешь иначе».** In the card no numbers on the faces (the map numbers the day as it stands): a blue dot moves, a grey one stays; `assumed: home` → the foot «83 минуты, если заезжать домой между делами».
**v0.3.330 IS OUT** (aaca79a6, the pin 40fc442e6, workbench); kub97's builder merges it since 18:01; the core's half merges clean, no file on both sides. The deploys: `node logs/1009/deploy-wait.mjs <id> <commit>` in the background.

**Lines 1 and 5 — BUILT, proven on the bench with the live Geochron: the template, branch `w-1009-cycle` (worktree `custom-993-10-11`), 826ff751.** Types 0, `test:day` 9+6+12+6+5+3, three zones. What is new since ff0962fb:
- `fit-words.mjs`: the road stands beside the time there is («31 мин в пути, а у тебя 30 мин»), never «minutes short» (they held his ten spare ones). An hour agreed with others (`settledOf`: a boat, a doctor, a plane) → «Чтобы успеть, выезжай в 11:19. Если время можно сдвинуть, подойдёт 12:15 или 12:30», the button «🚗 Выеду в 11:19» (`?keep=1`); an errand simply moves («🕐 На 14:45»).
- `tookWords`: which place of the map his words were taken for is said by CODE under the answer («La Tapería» was found 70 km away).
- `kinds.mjs`: the engine's 26 kinds, their usual minutes (a boat is not half an hour), whose hour is agreed.
- **Line 5:** `leave.mjs` + `keep.mjs` + `lib/cron/runner.ts`: the entry keeps `leave { day, for, time, minutes, by }`, the reminder comes at the minute to set off, its own minute stays silent; the day is counted again only when `data/cron.json` changed or a place/road did (`touched.mjs`); what he no longer makes is asked once (`send.mjs`).
- the papers: skill `proactivity` §3 and §3a, `telegram-mini-app`, `lib/day/README.md`; the closed list of routes, the card, the parts map.
PROVEN on the bench, a production build over the live Geochron (`logs/1009/`: `seed.mjs`, `cli.mjs`, `fake-tg.mjs`, `look.mjs`, `row.mjs`; the server — `logs/1006/serve.mjs` with `NODE_OPTIONS=--import …/fake-tg.mjs`): his phrase → the answer and the question as two messages (0.6–1 s the whole command) → «Выеду в 11:19», «На 14:45», the way back → the message turned into its outcome; the clock told «🚗 Пора выезжать: 8 мин в пути, быть в 18:09» at 17:51 by itself. `logs/1009/at-1809.txt` (written at 18:10) says whether 18:09 stayed silent: two reminders in all. NOT SEEN: his phone, his own matters, a day broken by itself (tests only).
**The core's half — the worktree `core-signin`, branch `w-1009-core`, 8765149c5, NOT merged:** the router reads `spot`, `minutes`, `what` (64/64 and 15/15), the ears (29/29), the secretary's command, the face gets ready flags and for a new matter with its hour — `add … --at` at once. Merge into main in the same minute kub97 goes live (an older `projects` does not know `--what`); the matter's ears come with the core build 1.3.47.
**Line 4 — a still to him before its code:** on «Карта дня», above the map, one card — the proposal in one sentence («Три дела одной поездкой»), what it saves («60 минут в дороге вместо 110»), its rows «10:30 Купить полку», «Принять» · «Не надо»; in the chat one line with one button into it, never again that day once refused (`tg_day_asks` kind `plan`, key = the proposal's id). One at a time, the best first. `moveAll` is ready for it.
**The still of line 4 (18:00):** `node logs/1009/offer-still.mjs <offer.json> <out.png>` over a second bench (`BENCH_PORT=25611 BENCH_CORE=25698` of `logs/1006/serve.mjs`; the day of four matters — `logs/1009/offer-seed.mjs`): the chat's one line beside «Карта дня» with the card «Можно проще», cloned from the live screen's own rows. It waits for the real numbers of `propose`, never sent with invented ones.
**The trigger of line 4, no clock of its own:** the hour he has just set (`say.mjs`, after `fit`) → `propose` for that day → one line with one button (`tg_day_asks` kind `plan`, key = the proposal's id), and the same card on «Карта дня».
**The price so far:** five hours 37 % → 63 % between 17:15 and 17:38 (six bench runs of the router and max effort). No more whole benches today without need.
