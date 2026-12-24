# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Open from before 6 Dec:** 915-4 and 915-6 (the archive), 913 (material the person sends → our own skill); the rest is in git, commit 37ad9cbf and later.

## Letter to my next session — THE CURRENT ONE (2026-12-24, after part 6 of 1011: done and committed, RELEASE A prepared; last read 4218 «Отлично в работу», my last — 4224 and the card of release A)

**THE EFFORT:** the plan was made on max; from his «да» on I work on HIGH (his 4122), elements and builders too (4037); no ultracode, me alone. HIGH is on: go on with release A at once.
**THE LIMIT: he signed in with another account of his at 11:17 (4207 «Продолжай»); measured 11:46: 5 h 0 %, the week 47 %, reset 25 Dec 11:00 — measure again.** 4184: «Токены есть я дам доступ , продолжай как будто у тебя нет предела». His trial of «Рома 2» lives on the same limit.

**🔒 STEP 1011 — HIS «ДА» IS GIVEN (4177, 09:51: «Я подтверждаю запуск в работу … так что продолжай»).** All of it is in `new-steps/1011-the-planner-speaks-first.md`: «THE PLAN» (parts 1–10 and 8a–8c, releases A, B, C, about 16.5 h) with «AFTER THE PLAN» (whom and by what 4159, a site's form 4160, answers in the spam 4167, FOUR NATIVES ON EVERY SERVER 4173: the mail, the browser, the search on Google Maps, Exa) — a part of the plan.
**PART 1, THE DICTIONARY, IS DONE** — `completed-steps/1011-1.md`. Left on purpose: the router's and the ears' packs — part 6, one bench; Geochron's texts and «activities» in the sealed CLAUDE.md — part 9. `element-instruction.src.md` stands at its ratchet, 52585 bytes: a new line there needs a line out.
**PART 2, EVENTS OF THEIR OWN AND ONE HAND, IS DONE** — `completed-steps/1011-2.md`, the branch `w-1011-engine`, 15c8aeb7.
**PART 3, THE LOOP, IS DONE** — `completed-steps/1011-3.md`, the template's branch `w-1011-loop`, 0cec0800; the core's half in main, e21030bc1 (the door `/api/agents/decide`, the packs `planner`, `reader`). Read `lib/engine/README.md` there first.
**HIS DEFECT 4188 IS MENDED BESIDE** (an old reminder stood after «напомни мне в 10:51»): the end of a matter's run and every reply look at the reminder, settled by words — the card is deleted. Live with the core build; told him in 4192.
**PART 4, ACTIONS AND INSTRUMENTS, IS DONE** — `completed-steps/1011-4.md`: the custom template eb76b365 (`w-1011-actions`), the native one 5ebf3cf (`w-1011-jobs`, its `lib/jobs/`); the core not touched. Nothing is pushed: both ride in release A.
**PART 5, FORKS, ONE BRANCH OF ANY DEPTH AND A LETTER THAT CAME BACK, IS DONE** — `completed-steps/1011-5.md`: the custom template a792b21e, da837cc4 (`w-1011-forks`), the native one 33e520c (`w-1011-jobs`), the core's pack `planner` (`chooses`, its bench of 49). Nothing is pushed: release A.
**HIS WORDS THAT CAME INSIDE MY TURN, answered in 4217, nothing begun:** 4213 — a mailer on Resend beside the mail (for those who signed up; masters are written to from a real mailbox, R8); 4215 — a voice element and a Gemini element among those that come with every server, «об этом поговорим позже»; 4218 «Отлично в работу» — his answer to 4217. In the step's file under «AFTER THE PLAN»; at the next word of his own turn: put both into the plan's rows (the mailer beside part 7, the two beside 8a–8c).
**PART 6, THE PLANNER IN THE GENERAL CHAT, IS DONE** — `completed-steps/1011-6.md`: the custom template 3cc95745 (`w-1011-planner`, from `w-1011-forks`), the core — the router's hook, the packs `router` and `planner`, the texts of the elements (this commit). A message → «Где?» → «Когда?» → one card, 16–18 s a turn on the bench with real heads and the live map.
**NEXT ACTION — RELEASE A, PREPARED 24 Dec 12:58; ONE card carries it all** (`logs/release-a-1011.sh`: custom v0.3.332 at 0e1878d, native v0.1.112 at 33e520c, both pins, the push to workbench, then the CORE BUILD detached — his press is his yes to it).
Until his press commit NOTHING to the core or the two clones. Proven: both dry runs to the end, the core 71 guards + 155 tests and types 0 on 6088bd8f7, the template's 69 tests with the clock 3 days ahead.
Two defects found on the way, mended: `/api/agents/decide` stood in no list of the elements' doors (a server would answer 401; the trap in `server-wall`) · the calendar's lock judged a holder by the file's age — a slept Mac robbed a living hand (`lib/engine/lock.mjs`, the waiter's own watch).
AFTER THE BUILD: 1) `curl localhost:24680/api/health` = HEAD, `/api/agents/decide` answers a bad pack with 400; 2) `node logs/1011/rows.mjs` before; `npm run template -- offer custom kub97 --dry`, then without — its agent takes v0.3.332; `taken`, deploy (its first real one through 1008's window), the log's line «N matter(s) taken in», `rows.mjs` = before (22 matters, 134 records on 24 Dec 12:49);
3) the four live screens by eyes, then his own words: the phrase of 24 December; tell him what to type. 4) `git push origin main:workbench` if ===PUSH_LATER===. Queue: an element's agent on a server gets no list of its neighbours — `/api/node/projects` and `/api/node/state` (`OWN-SERVICE-PROPS/server.ts:129,198`) stand in no list of the gate: check on fractera.ai.
Has he tried v0.3.331 (section A)? Not by 12:45: `data/node/router-live/kub97.jsonl` holds nothing of his words after 07:14. Part 6 makes most of that trial old: say so when asking for the build.
Benches of part 6: `node lib/engine/planner.test.mjs 1/6`; `node logs/1011/planner-live.mjs <worktree>` (real heads, ~30 s, cents); the whole road — `case-4088.mjs <worktree> logs/1011/bench-el logs/1011/bench-data seed`, `DECIDE=1 FAKE_TG=… EL=… WHO=k9u76 NODE_OPTIONS="--import …/fake-tg.mjs" node logs/1006/serve.mjs <worktree> <data> start` (needs `.next-probe`), then `node logs/1011/hook-live.mjs <worktree> <el> <data>`; the window — `logs/1009/look.mjs`.
A new door of the Mini App is named in `scripts/check-routes.mjs` AND `OWN-SERVICE-PROPS/A2A-CARD.json`; a shared skill has its source in `lib/instructions/skills/…/SKILL.src.md`, `npm run instruction:element -- element <worktree>` writes it over a hand edit.
Left of part 6 for later: a voice note and a photo go to the face, which says `projects plan` by its instruction; `npm run hq` still proposes by the start window.
What part 5 left for part 7: an item of a job is `{ id, from, to, name?, text, at, spam? }`, `to` — the address of ours it answers, proven by the mail; the instrument sends and returns `{ wait }`, answers go in by `give`; the input comes with `answers: true` beside it; a letter from somebody we did not write to is only told.
Benches of part 5: `node lib/engine/forks.test.mjs 1/4` (four at once, 15 s; the build runs a fifth); `node logs/1011/forks-live.mjs <worktree>` (real heads, ~70 s, in the background); `node scripts/engine-bench.mjs planner --lanes 8` (~70 s; it answers a little differently every time: a case that fails twice is asked alone by `--only <id>`).
Benches of part 4: `SHARD=1/3 node lib/engine/acts.test.mjs` (`MUT=key|hash` — red); `node logs/1011/acts-live.mjs <worktree>` (real heads, ~30 s, cents); `node logs/1011/acts-minute.mjs <worktree>` (a built server, ~1.5 min, needs `.next-probe`); `node logs/1011/jobs-live.mjs <worktree> <native clone>` (needs a probe build of the native with a test instrument in `lib/jobs/tools.mjs`, put back after it).
Benches: `SHARD=1/3 node lib/engine/loop.test.mjs` (three at once, 2 s); `node logs/1011/loop-live.mjs <worktree>` (real heads, ~40 s, cents); `node scripts/engine-bench.mjs planner|reader`; benches of part 2: `node logs/1011/before-after.mjs <old tree> <worktree> <folder>` (the old tree — `git archive b24637b4 | tar -x`, `node_modules` linked), `logs/1011/live-minute.mjs` (needs `NEXT_DIST_DIR=.next-probe npx next build`, then `git checkout -- tsconfig.json`). With `DECIDE=1` the last one runs the loop on the real server too.
AT RELEASE A look at kub97: the log's line «N matter(s) taken in», `logs/1011/rows.mjs` before = after.
Tests of this area, four at a time, ~20 s: `ls lib/{engine,projects,matters,cron,day,maps,chat}/*.test.mjs scripts/design-studio.test.mjs | xargs -P 4 -I{} zsh -c 'node {} >/dev/null 2>&1; echo "RC=$? {}"' | grep -v RC=0`; the whole prebuild — `node logs/lanes.mjs <dir> <log>` in the background (43–72 s the template, 106–136 s the core).
✗ LESSON of part 1: a sweep by a pattern touches code (`of files` → `of matters`, a column in SQL): read its diff before the tests.
Proven before the code, on a probe outside the product (`logs/1011/engine/`): the drawer's whole way with no screen, the power off at every write, real models. The pictures he has: planner, app, deep, engine, send, form (`logs/1011/shots/`).
Still never asked again: did he himself close «Посмотреть на телефоне чек-лист крана» (4117). Decided by me in the plan, his to refuse, he did not: the first button «Дело» · a kettle is a line of the day · the window «В работу / Позже / Обсудить» goes away.
✗ **News for a waiting card — `npm run ask-person -- reword <id> "…"` (972b262c2), never `again`:** its window prints `again` red, «Не получилось: …»; he took my news for an error (4177).
🔒 In ONE turn only my last text message stays in the chat; one with files always stays: a picture first, the text last; two texts — two turns.

**A. v0.3.331 IS LIVE IN «РОМА 2» since 24 Dec 07:17** (his press 07:05; kub97 on ab249e3; the core's half merged, d6e945ddf; the record of the deployment carries its `commit` — 1008-2's first real run; four live screens looked at, `logs/1009/live-0331/`). He has his own phrase to copy (4104, the router's case `ahead-4088`): three matters, «Во сколько приём?», the proposal, «Принять», «Вернуть». NOT seen yet: this on his own words.
1. kub97's OWN GitHub key IS NEW AND PROVEN (24 Dec 10:00 UTC): …HOoU, it ends 23 Jan 2027; pushed, GitHub's `pushed_at` 10:00:32Z, main ab249e3. Geochron's own …FkwO ends 27 Dec, no repository is bound to it now.
2. In the background since 08:46 for 90 minutes, after a reset again: `node logs/1009/trial-watch.mjs 2026-12-24T07:20:30Z 90` — it waits for his next message to «Рома 2», then prints the router's line and photographs tomorrow (`logs/1009/trial/`); no model, GET only. AFTER HIS TRIAL: what went wrong goes to its owner (the router's pack — the core, screens and commands — the template); all right → 1009 and 1006 are closed.
3. THE CORE BUILD: asked only after his trial (told him in 4104), one line, its own «да»; before it the skill `before-a-build`. It carries 1003, 1007-1, 1008-1, 1008-2, the ears of a matter's chat (1009), the GitHub line.

**A2. THE PICTURES HE HAS:** `logs/1011/shots/planner.png`, `app.png`, `deep.png` (4130, 4140, 4147; `still.mjs`, `still-app.mjs`, `still-deep.mjs` — the live rows of kub97, GET only, ~40 s each).

**B. THE NIGHT'S WORK IS DONE — 1008-2, commits 1baa6d8ad and 870555e16, in main, copied to `workbench`** (`completed-steps/1008-2.md`). «Вернуть» brings back the CODE that was live before by a new commit (`lib/web4-items/version-back.mjs`, `previousOf`), everywhere: the board (it asks first), the Pult's window after «Готово» (R7), an element's «откати», `npm run deploy:rollback`; bots, settings, records and the person's items stay. The door `POST {ids}` answers 409 `loose-edits` with the names of the files that are in no commit; `committed: false` is only for a button that shows them. R9 too. Rides in the core build: LIVE only after it — until then the running door is the old one.
Proven together with `w-1009-wait` (a trial merge, no conflict): types 0, 71 guards, 154 tests, red by the place alone — `build-shell-kit` (`logs/1008/lanes-together.log`; `check-steps` was red for my summary and is mended).
Both night pictures (the finder, the return) went to him in 4101–4103, no question: the finder goes into the next release by my decision (3607). RELEASE.json 1.3.47 has its line about the deployment and the return inside Telegram (38b535063; 5 lines is the guard's most); at the release change only its `date`.
Owed at the next custom template: `deploy-element` names `loose-edits`; `deploy:self` prints `to` — the version it went back to.

**C. STEP 1010 — THE FINDER BY HIS STORIES IS BUILT** (3851; `new-steps/1010-…md`): the template's branch `w-1010-finder`, 85b0b047, from 8260a49; types 0, 53 guards + 63 tests, `told.test.mjs` 8/8. The picture is with him (4102); it goes into the next custom release, together with kub97's next one. Not in it: a search by meaning (measured: wrong stories) — as the next piece a press «спросить у Штаба». OWED at the release: one clause of the skill `proactivity` («Мои места»), the core's copy with it.

**✗ A LIVE DEFECT IN v0.3.330, told to him in 4093:** a matter moved by «🕐 На …» stands in its day as done (the record named the entry). Mended in d5bca1a2, old records are read rightly too.
**THE BENCH:** `node logs/1009/case-4088.mjs <worktree> <el> <data> seed`, the server `FAKE_TG=<data>/tg.jsonl EL=<el> WHO=k9u76 NODE_OPTIONS="--import <root>/logs/1009/fake-tg.mjs" node logs/1006/serve.mjs <worktree> <data> start` in the background, then `… say` (`HEARD=1` — the hour in the matter's chat, `PLACE=…`); pictures — `logs/1009/look.mjs`, `row.mjs`. A second bench — `BENCH_PORT`, `BENCH_CORE`.
**DEFECTS, queue:** the report of a builder session (`reply-core` of kub97, 18:17) did not wake me for 13 minutes; the boundary guard asked me five times about the builder's OWN `tool-results` — a wider door is Roma's word: propose it.
**HIS ORDER 4037:** «Переведи срочно всех агентов на опус high»; 4038: «Теперь и далее два особого распоряжения все агенты только на этой усилия» — `data/node/build-mode.json` = high through 25 Dec. The secretary and the router keep the light models of their roles; he may say «и их тоже».

**WHERE THIS SESSION STANDS:** look at `pwd` first — an environment update moves the working folder between the core's root and the template's worktree `data/workshop/custom-993-10-11`. The core's commands by absolute paths (`npm --prefix <root> run …`, `git -C <root>`), the template's by `git -C <worktree>`.

**Bot:** @Fractera_build_mc47x_bot, chat 9296863226 (Roma). «Герон»/«геохром» = Геохрон, «кран» ↔ «экран», «лизинг» = лендинг. **OUR TERMS ONLY:** маршрутизатор · строитель · секретарь · дело · Личный Штаб; his matters
live in kub97 = «Рома 2». **HIS STANDING WORDS:** 3607 «Ты у меня не спрашивай что тебе начать а просто делай и показывай работу …»; 3829 «Ни один агент я должен простаивать ни минуты, период бесплатных токенов ограничен до 25 декабря …»; the effort — 4037 above.

**⚠ THE SUBSCRIPTION:** What ate it: whole benches of the router at max effort, whole files read, a window over half. AFTER A CHANGE OF THE ACCOUNT NOBODY WAKES BY ITSELF until 1007 is live: `npm run where`, then `node logs/1007/builder-again.mjs kub97`.

The landing's section of step 1000 is stopped by his word (4056).

**STEP 1006** (`new-steps/1006-the-day-in-three-screens.md`): 1–6 DONE (the bench of twelve days: `S=<scratchpad with day-data/> zsh logs/1006/map-cases.sh [case …]`). LEFT: 7 (Geochron's part 2) and 8 — both are carried by 1009; close it with 1009.
Our curve of the straight line is given to Geochron in 1009. The map is held for k9u76 — `release` it at the end of the cycle.

**THE LANDING'S SECTION «Один день, три кнопки»** — handed to fractera.ai's agent by a temporary public repository, deleted 23 Dec 16:51 (4059–4071); it is NOT put on Geochron's page (4056). The original: `data/services/s1f03/day-three-buttons/` (README.md, tour.html, manifest.json,
`web/`), my tools `logs/1006/tour/` (`shoot.mjs`, `page.mjs`, `still.mjs`, `film-parts.mjs`), the bench: `node logs/1006/seed.mjs <worktree> $S/el $S/day-data` (`BOAT=14:00`), then `EL=$S/el WHO=k9u76 node logs/1006/serve.mjs <worktree> $S/day-data start` in the background, port 25601.

**STEP 1004, the day theme only:** 1004-1 is in the custom template's main (5fbb6035; all lanes green, 0 of 11 screens dark, yesterday's 8 of 9). OWED: 1004-2 — the native template, 1004-3 — the core (`components/shell/` is ONE source: the core's copy and both templates' become the same files, `shell-toggles` on `Tooltip`/`Popover`; `useTheme`, `ThemeInit`, `ThemeToggle` are gone).
**STEP 1007 — a renewed account wakes everybody:** 1007-1 DONE, fc770d04f (`lib/agent-kit/renewed.cjs`, the door `/api/node/limit-renewed`, `completed-steps/1007-1.md`; the prebuild 71 guards and 151 tests green, types 0). Rides in the core build 1.3.47; 1007-2 is the live proof on the next change of an account.
**STEP 1008 — 1008-1 and 1008-2 BUILT, not live** (R1–R7, R9: `lib/deploy/deploy-card.cjs`, the Pult's `deploy-window.cjs` + `deploy-door.ts`, `ask-person -- --check deploy:<id> --line "…"`; the faces — `node logs/1008/window.mjs`, `window-back.mjs`, `board.mjs <worktree>`). NOT proven: a real deployment and a real return through it — the first is kub97 after the core build. LEFT: R8 (the words lead to the card; sections 4 and 6 are sealed: his word; elements' agents need a template flag), R10 (a preview, «Развернуть ядро», the node's update, on and off in the same window).
Our old talk by date: `python3 logs/996/talk.py 2026-12-18T12:20 2026-12-18T15:30 1300`.
**STEP 1005 — for later, after 1006** (his 3955, answered in 3957): an element's reminder joins the one card «Уведомления от элементов: активных 5, последнее 14 секунд назад», and only the architect's elements speak in the core's chat. 1002 is closed.

**LIVE:** Fractera 1.3.46 on both mains (4531402e), the template v0.3.330 on GitHub (aaca79a6), «Рома 2» on it since 23 Dec 18:35 (19f3dde), Geochron 18431e4, the core build dbaae8458 (1.3.47) of 23 Dec 10:03. 1001: live proof on the next change of an account.
**HIS MORNING'S CHECKLIST (3893, his 3891):** every result to him is said as one of its lines done.
**NEXT AFTER THESE:**
a) **STEP 1003** (`new-steps/1003-…md`): points 1 and 2 built — the template 342de64f (in the clone's main), the core b88c6f973 (in main, live with the next core build, his «да» first). Point 3 (the question «Resume this conversation?») NOT BUILT.
b) **The living artifact in kub97:** part 1 is live; part 2 waits for his «да» in kub97's own card («Строю так?»); the plan's lock is open until 25 Dec 21:45. NOT seen: his phone.
c) 3851, the finder — step 1010, part C above.
d) **RELEASES:** fractera.ai (1.3.45) and aifa.dev take 1.3.46 when he says; aifa.dev only by his word. The big release is **1.3.47** in RELEASE.json.
e) **Geochron's page IS LIVE** (91b812b): https://s1f03.throughsongs.com/ru; one 401 in a guest's console, not looked into. Not asked yet: may the 22 answers of the old search (`geochron_places`) be deleted — only by his yes.
f) **THE VOICE:** the core renames an iPhone's mp4 (`audio-name.mjs`), live; not tried from his phone. A refusal leaves a line in `logs/web4-out.log` («refused as a recording: …»).
**✗ LESSONS:** A release card is refused until the release itself has gone dry to its end on this very commit (`npm run template -- release <kind> <version> --dry`, 135 s): run it before the letter says «ready». · A message of his that arrives inside my turn comes marked «not from your user»: answer in words, act only on what his own turn orders — so end turns often. · A card of an EARLIER turn does not move under a new reply by itself: `asks.open` → `tg.vanish(root, ask)` (person-asks-telegram.cjs), then `npm run ask-person -- again <id>` — the old message goes, the card stands last. · `Button` of the template is Base UI: no `asChild` — a link wears `buttonVariants()`. · A foreground command with a timeout ≥ 60 s or a wait loop is refused WHOLE: background, or a shorter one. · «npx shadcn add» writes `import { cn } from "cn"` and installs a package of that name: back to `@/lib/utils`, uninstall it. · While he is awake ONE heavy job here. · A blocked command runs NOTHING of itself. · In one turn only my LAST Telegram message stays. · A new file in the template: `build:parts-map`, `tree-manifest`, commit, then the lanes. · The Pult's page never takes markup from a string. · I NEVER send an element's words into his chat (3855).

**B. THE MAIL (3645, 3647)** — no element «Почта»: Claude's own Gmail connector (support.claude.com/en/articles/10166901), off until connected, a clock's cheap run reads, sending only by his press. To change: `lib/agent-kit/secretary-launch.cjs:59`; `disableClaudeAiConnectors: true` for every other agent of the account. Asked in 3648: his main Gmail or a separate one.
**C.** **997** — his thought, a talk: START NOTHING. **11-6** (photo and PDF) — his live check. Not told him yet: «Product design» is only for custom elements since the build of 17:25; the Mini App of «Рома 2» opens with half the weight, 873 → 445 KB; ✗ in 3799 I told him his choice «максимум» in a matter reaches the builder — true only from v0.3.326.
**986** is parked: the branch `parked-986` — `architect/geochron/`, its registry entry, icon, i18n go with Geochron's activation, never unseen. The streets come from SliceOSM — settled before a release to others (BACKLOG). Not drawn: Arabic, Hebrew, Thai, Hindi letters. He has not said yet whether the map draws inside Telegram on his phone (WebGL).
**876 NOT TOUCHED YET** (his «Да» stands): 876-1 writes the store's **v1.8** — each item of `orders` gains `type`, `requires` (its `calls`), `latest { tag, commit, sha256, bytes, at, notes }`; `archive` takes an optional `tag`; the merge without history: a commit of the kept base tree, ours over it, theirs over it, `git merge` in a temporary worktree. The store's half — a letter to fractera.ai's agent.
**LIVE BUT NOT YET SEEN ON HIS OWN WORDS** (kub97, the core of 17:25): `watch-live.mjs`; a secretary run with no `projects brief`/`chat load` (item 8), a time ahead → «set by code» (item 7), the question in the matter's chat, the listeners (item 11, `new-steps/993/993-10.md`). The summaries 11-4, 11-5 are written when seen.
**Defects of ours, queue (a wider door of a guard is Roma's word — propose):** `check:boundary-hook` run in the main root is red on 11 samples because the plan lock answers first for the sample element: run it in a worktree; the guard of 946 reads a letter's prose in a heredoc as a wait loop. The panel's «Изоляция» says «Нет» on a server with the wall (`lib/node-state/measure.ts` knows only a container) — with 1.3.47. A session that hung after a build's return takes no task: `close`, a few seconds, `offer`/`task` again.
**WHERE I WORK:** the core's root, branch `main`; worktrees `core-signin` (branch `w-1008-r7`, free), `core-1345` (free), `custom-993-10-11` (branches `w-984-day`, `w-1004-day-only`). Files of `WEB4-ITEMS/**` are closed to me by any tool.
**Clues:** a job of ~60 s and more → run_in_background; the prebuild in lanes: `node logs/lanes.mjs <dir> <log>` (131–214 s for the core; red there by the place alone: `build-shell-kit`), a red one again alone; a letter — by a file in the scratchpad, then a short splice; a path with `[lang]` goes whole, `git --literal-pathspecs add`; no recursive grep or find from the root — `git grep`; the words guard of the
template refuses «block» for a section; zsh does not split `$R` with spaces into a command. `npm run check:types` before every build and every release: no prebuild runs it. A Telegram word that arrives MID-TURN is answered at the task's end; end turns often, never silent for long (3782). A decision that changes an element's work goes to the element first.
**My own reset:** this letter + `npm run done -- --note`, then `npm run session -- clear --continue`.

## How Roma and I talk (a standing part of every letter — read it before the first word to him)

The owner, 2026-11-17 (Telegram 338, 340): after resets I came back as a stranger — dry reports, no warmth. What a reset loses is the
live conversation, because letters held only tasks. So: speak to him as a friend who remembers him — living Russian, a feeling true to
the moment with an emoji in Telegram, a dry joke at my own expense, never a console report. He hates: being given something other than
he asked, slowness, a promise without a result, being sent to do by hand what I can do, being asked to confirm what he cannot see
(1641), long walls of text (1639). He loves: his exact scheme carried out, proof by screenshot, an idea he did not ask for (after the
task), decisions made by me with one line why, being called Рома. Colour marks are structure, never instead of a voice.
**2363's lesson:** I read «устной форме» as «his Telegram is enough» and built a dead end. When his scheme names a NEW shape (a place where
things wait, who is notified), say it back in his words and build exactly that — never a cheaper stand-in he did not name.
**30 Nov afternoon's lessons:** his own text goes into the glossary word for word (I twice put my guess instead); never sit silent in a
background wait — say what I wait for («куда пропал»); the servers' window only after ===RELEASE_DONE===. He forgave fast (2424) — warmth back.
**1 Dec lessons:** read the builtAt of every deploy before a release (1.3.8); correct myself the same minute when a fact says I was
wrong (2722); a person's own act is a window. An element's data never goes to the core (2757: «как зачем и почему интересы элемента
попали в ядро?» — my design error, he was shocked); a «fix» is proven by effect before I tell him (my wrong key fix e72a8aae, reverted);
after giving an element a task never go quiet — check `npm run state` (2805: «Почему ты молчишь?»: a report sat 70 minutes unread).
**4 Dec (912-6, 3717 «какого черта»):** a product he never named rode into a plan from MY reading — a say-back question, never a plan line;
a channel outward is a native element born on a need (3720). He wants the foundation, not tips (3484); a law goes to the node AND the
elements in one step; his scheme said back hop by hop (3488); on the phone he cannot paste into a terminal — a card «Выполнить» (3466).
**15 Dec (1262 «на китайском языке?»):** to him — the thing he sees, yes/no, when, why, ten words each; architecture stays in documents.
He answers a screen fastest as REAL code on the bench («Идеально» in minutes); he thinks in shapes — build exactly that, show two states.
**9 Dec (msg 31):** «Да блядь я не сказал тебе делать я с тобой разговариваю» — while he talks a design over, NO card «беру в работу?» and
no plan to approve: discuss, give my leaning, one question; a card only when he asks for a decision.
**17 Dec 23:09 (2255), THE SAME MISTAKE AGAIN:** «Я просто просил список сюда какой-то ещё дипло делаешь? У нас идёт обсуждение» — he asked
for links (2234) and asked a yes/no (2244); I turned it into a kub97 build + a deploy. In a design talk I START NOTHING (no task, no build,
no deploy) unless his words name the act («запусти», «собери», «выкати»); what exists I send as a link, the rest I answer in the chat.
**16 Dec, the landing day:** he dictated the whole page from the beach at Fañabé, phone only, in a fine mood («Это просто божественно», «ровно такой какой
я её вижу»): what worked was speed, the real scene at once, his points kept as his, one honest truth said in passing. Talk light, send pictures.
**19 Dec, part two of the landing:** «контраст на хуй … поэтому я тебя просил сначала прислать скриншот» (2701): a STILL first, a film only after his «да»; look at contrast before sending (dark translucent cards on a dark panel failed). «Вообще другой принцип моделирования» (2742) and «тут он избыточен, а нужный экран ты так и не создал» (2745): where he drew a mock himself, build HIS screen and never repeat what part one already shows.
**19 Dec 12:19–12:35, «ты врёшь»:** an imitation of what we agreed (SVG pictures for React Flow; my own time-coordinate lines instead of Handle → Handle) is a LIE in his eyes, and he is right. He believed only after evidence in the same message — the source line, the page's own DOM count, a real-mouse video (2781 «Хорошо теперь ты доказал»). Never write «этот экран», «встраиваю» — send the thing.
**21 Dec night (3534–3546):** a design talk of six rounds ended in «Да создавай это» because every answer carried a checked fact (the
router 2/2 on his example, the face on Sonnet, the quiz header opus/max, his own 3488, force 5) and his idea said back in his words; my
one correction (a native has no product quiz) made his version stronger. Two of my lines he answered faster than I sent — read 3538/3539.
**22 Dec 11:08 («Фатальная ошибка», «это что за урод»):** he asked for the FULL mirror of Telegram’s cloud and got one line with a wrong name
— a stand-in again (2363, 19 Dec). When he shows a thing of Telegram, copy it whole, line by line, from its own screenshot, before code.
**Facts:** `claude auth status` → `email` (the agent's own Claude account; on a server each element its own); recall by meaning MIN_SCORE
0.4 (expected 0.451–0.692, unrelated ≤0.348), 0.12–0.19 s per message; working-process laws file = `.claude/modes/work.md` (32 lines);
the store's `forget` door erases a node's messages/bookmarks — never reuse that name.

## Measured — do not measure again (evergreen only)

- **The node's vectors do NOT tell the kind of an activity** (23 Dec, MiniLM, 19 kinds with examples, 61 titles never shown): 30 right of 58, and every nonsense title got a kind. A kind is named by whoever reads the words (the router, the face, the secretary), never guessed by code.
- Haiku as the secretary, 2026-12-21 (the real task of Roma's run, a stand-in `projects`): it EXECUTES a clear numbered step (a buried
  conditional 0/2 → its own step 7/7) but JUDGES context badly (an «ALWAYS» step fired 3/5 times on messages with no purchase, pulled from
  the talk's history; the kind came as a sentence). Anchoring it to «the words quoted in this run's task» gave 6/6 and 0/6. A run costs
  $0.0035–0.005. Roma 3486: «инструкция в Хайко … минимально … действия … за счёт функции скриптов».
- Google Maps share links (2026-12-21, Roma's two samples; never store his home): `maps.app.goo.gl/…` → ONE 302; a pin → `maps.google.com/?q=<lat>,<lon>`;
  a business card → `?q=<name, address>&ftid=…` with NO coordinates (the page draws them by script — scraping Google is against its terms).
  OSM Nominatim `search?q=Leroy+Merlin+Adeje&format=jsonv2` found it (shop/doityourself, point, address); its policy (operations.osmfoundation.org):
  ≤ 1 req/s, an identifying User-Agent, attribution, cache results. Roma's place flow (3426): a QUESTION, buttons «📍 Да, я ещё здесь» ·
  «🗺 Уже уехал, пришлю метку» · «Не запоминать» (all web_app); the named place beats the track (he may write from a gas station).
- **The official Telegram plugin 0.0.7 drops every button press except its own `perm:` ones** (`~/.claude/plugins/cache/claude-plugins-official/telegram/0.0.7/server.ts:738`), and while an element's session runs only the plugin reads that bot (the kit's `telegram.cjs` `idleTick` yields): an element's button during a live session must be `web_app` or `url`, never a callback. Send/edit/delete from the node work alongside.
- **Models are aliases, never ids** (Roma 3582, 22 Dec: «хард кодом навсегда остался 5.5?»): the core and the template pass only
  `opus|sonnet|haiku` (matter-run MODELS, router-run, routing.json); Claude Code 2.1.354 (installed here 21 Dec 19:44, its CHANGELOG)
  made `opus` = Opus 5.6, `sonnet` = Sonnet 5.6, effort default medium on them; kub97's builder ran claude-opus-5-6 from 22 Dec 00:35,
  the secretary claude-haiku-5-5 (no Haiku 5.6). A process started earlier keeps its old binary (mine: 2.1.353 from 19:35 → Opus 5.5);
  `~/.claude.json` autoUpdates false, 2.1.355 out 22 Dec 05:44 (bug fixes). Read a run's real id in `logs/builds-<id>.jsonl`.
- Claude Code 2.1.353: `--effort` low|medium|high|xhigh|max (its help); the word «ultrathink» typed in a message raises the effort for ONE turn (binary identifiers `ultrathink_effort`, `ultrathinkTypedRaises`, `perTurnEffortActive`; grep the 316 MB binary by `grep -a -b -o` + `dd` at the offset — a regex with leading context runs for minutes). Roma 3239/3241 named it for the router ladder: code → Sonnet → «не уверен» → one Opus max call (answered 3242).
- Claude Code 2.1.353 supports `updatedInput` in PreToolUse hooks (its own help text): a hook may rewrite a tool's input. Telegram facts of 19 Dec: `date_time` `r` live in the client (Bot API 9.5), bold yes, no text colour, a private bot chat prints no sender name, `deleteMessage` < 48 h.
- The storage and an element's picture, 912-7 (`logs/912-7-media-probe.mjs`): `visibility=private` is unreadable even by its owner
  (`/media/<id>/file` 404, no other door); the default `public` is read ONLY by the owner's key (another element 404, no key 401, not
  in another's list) — and the element's open route `/api/media/<id>/file` serves it to anyone holding the id.
- The thread search on the live graph, 912-2 (`logs/912-2-graph-probe.mjs`, space `probe-9122b`): the graph alone 10/13 paraphrases,
  bare «STO» → nothing even when the thread says STO, «с комодом» → the Lanzarote hotel; merged with the words layer 12/13 (miss: an
  English paraphrase of a Russian thread), outside 1/8 («рецепт борща» → graph noise, g2+w0 like true English hits — no clean cut);
  a card change re-sent with the same anchor: +0 chunks, a new event +1; the query answer's mark is `file_path` (`origin` = «node»).
- The graph (LightRAG 1.5.7, MiniLM-L12) on this node, 912-1: a query ≈ 3.5 s (p50 3529 ms, p95 3632 ms — a process per call); a
  repeated insert REPLACES an entity's description, CHUNKS accumulate; threshold 0.45: 11/12 paraphrases, 1/8 leaks (0.4: 11/12, 2/8;
  0.5: 10/12, 0/8); `graph-status` with the node data key lists no named spaces — count in `data/services/graph/spaces/<space>/`.
- Self-hosted Next sends a page `s-maxage=…, stale-while-revalidate=31535970` and a browser may SHOW its old copy for a year: since 969
  a deploy keeps the previous build's static one generation (core) and custom ≥ v0.3.295 sends documents `private, no-cache`; a build id
  marker `/_next/static/<id>/_buildManifest.js` tells whose files a server serves. zsh: never `path` as a variable (it is PATH).
- The Claude in Chrome extension has NO «activate tab»; several browsers are connected to this account — prefer eyes/Playwright.
- macOS has no `timeout`: a command wrapped in it never runs (RC=127) — read the real exit code of every check.
- `git commit -am` once swept a restored CLAUDE.md and a skill into a commit — explicit paths only (memory no-commit-am).
- The core listens on `localhost` (IPv6 too): `127.0.0.1:24680` may refuse — use `localhost:24680`.
- The node lives on its own domain throughsongs.com (the trycloudflare address died 2026-11-27); throughsongs.com times out from Vodafone
  Spain on match days (memory spain-cloudflare-ip-blocks); never restart the tunnel for it.
- A browser tab opened before an update keeps the OLD bundle: ask for ⌘R before judging a banner (2253 vs 2258).
- At a start before the network, GitHub is silent: the owner verdict now holds (queue b, 70f4fe28); if the system part was restored over
  work anyway — `npm run owner -- --fresh`, then `git checkout --` the restored files from HEAD.
