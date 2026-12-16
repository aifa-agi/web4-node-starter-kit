# 980 — the hero of «Проекты Fractera»: the card swarm and the phone film, and the tool that makes such phones

Status: IN WORK (Roma 1739, 11:42 UTC: «реализовал именно так как я тебе описал»; the plan was asked in 1735 (Telegram 1735: «Подведи итог и поставь план разработки … В работу жду план»). The talk, the
agreed spec and the mocks: `pre-steps/2026-12-16-980-projects-presentation-page.md` (sections 1–7), `logs/980-hero/`. His messages of
this talk verbatim: `pre-steps/2026-12-16-980-talk-verbatim.md` (his 1736: a new session gets the whole talk).

## 1. Retelling (his words in the pre-step; here the shape)

The landing's first screen (kub97, «Рома 2», https://kub97.throughsongs.com/ru): new texts, a swarm of notification cards behind it, and
in the phone a film that loops through four scenes; each action ≈ 2 s, a pause ≈ 1 s, the feed scrolls bottom → up.
1. **Voice → matters:** a voice note (pulsing mic, equalizer, typed words) → dots → one or two real matter cards with drawn covers.
   15 voice variants, one per loop (my pick, said aloud), then they repeat.
2. **Design choice:** the person types «Покажи три варианта дизайна для нашей пекарни «Вишенка»» → dots → «Хорошо, у нас подготовлены
   три дизайна: impeccable, design-taste-frontend и hallmark. Выбери тот, который понравился» → three choice cards one by one, each
   «Выбрать этот» → a press on design-taste-frontend → the other two dissolve into the gradient one after another → the chosen rises →
   «Замечательно, мне тоже нравится этот вариант. Передаю задание строителю на обновление главной страницы».
3. **Reminder by time and place:** «⏰ Напоминание · Личный Штаб», «📍 Сегодня 08:30 · у вашего дома», «Такси, которое вы заказывали
   вчера, будет в этом месте через 30 минут», a schematic map, «💬 В Проекты» → press → the Mini App opens with the reminder's REAL
   buttons (967-1: Подробнее · Отложить · Выполнено) → «Отложить» → its list → «Через 30 минут» → «✓ Напомню через 30 минут» →
   «Закрыть» → back to the chat.
4. **Warning — a message from an outside contact:** «⚠️ Внимание · WhatsApp-чат» card, «Открыть» → the Mini App shows the message «Мы
   можем выполнить ремонт вашей мебели завтра в 14:30, это будет стоить 50 $» and under it the snippet of the earlier matter «Ремонт
   нижнего ящика» (cover `logs/971-covers/drawer.svg`), scrolled to its buttons «В проект» · «Отложить» → «В проект» → the matter's
   chat with its earlier talk → the person types «Согласовано, буду вас ждать, спасибо» → «Отправить» → the agent: «Сообщение
   отправлено. Добавлено событие: завтра в 14:30 — мастер, ремонт ящика» (14:30 everywhere: the time of the master's offer, Roma 1735
   «посмотри, чтобы было логично») → back to the film's feed → the loop starts again with the voice note.

## 2. Substeps

| # | What | Where | Proof (two planes) |
|---|---|---|---|
| 980-1 | **The card kit**: one renderer per card kind, each alone (PNG, no phone — 1733) and inside the phone: user bubble, agent bubble, input with typed text, dots, voice note, matter card (the REAL `feedCardOf` + `renderSnippet` + cover), choice card (a mini preview of the bakery's home in that design skill + «Выбрать этот»), reminder card (time, place, map), warning card (element, sender, «Открыть»), and the Mini App screens: reminder (buttons, the snooze list, the confirmation), message (scrollable text + the matter's snippet + «В проект» · «Отложить»), matter chat (history, input, «Отправить»). Pictures drawn once by the 971 rule (covers, map, three design previews), kept as files | a core tool `_tools/phone-film/` (its card in `TOOLS.json`, README, `// @part`) — any element takes a copy | every card as PNG looked at by me, then to Roma; a negative: a matter without a cover refuses to render (1719) |
| 980-2 | **The warning notice — the product's spec** (Roma 1735: «нарисуем экран позже будем его программировать»): what a «⚠️ Внимание» is (a message from an outside contact that a person's element received), who sends it (the element's code through the core's notice door, a new kind `warning`), what «Открыть» opens (the Mini App's message screen), what «В проект» and «Отложить» do (the matter's chat; the snooze of 967-1). Written as a plan of its own step, NOT built in 980 | `pre-steps/…-warning-notice.md` → a step number when Roma says build | the spec read by Roma |
| 980-3 | **The scenario language and the player**: a scenario = scenes of steps (`type`, `say`, `card`, `press`, `scroll`, `dissolve`, `rise`, `miniapp.open/close`, `list`, `confirm`, `wait`), times by default 2 s + 1 s; the player turns it into (a) an animated phone for a page — an island over the static page, CSS/WAAPI, no video file, `data-block` on every container; (b) the key frames as PNG for approval; (c) on demand a short MP4 to look at in Telegram | `_tools/phone-film/` | a scenario of two steps plays and its frames match the stills; a broken scenario names its bad step |
| 980-4 | **The hero film's scenario**: the four scenes of §1 with their texts (15 voice variants written then, sent to Roma as text first) | `_tools/phone-film/scenarios/fractera-hero.json` | Roma approves the frames |
| 980-5 | **The swarm**: 40 services × 5 (`logs/980-hero/cards.mjs`), the zones and the 2–6 s life of §2 of the pre-step | a second part of the same tool (`swarm`) | a 10-s recording looked at by me, then Roma |
| 980-6 | **Into the page**: kub97's agent takes the tool (`tool:take`), puts the swarm and the film into its hero with the texts of §1 of the pre-step — `npm run task -- kub97 "Build process: …"` quoting Roma; I deploy and look with my eyes at 1440 and 390 | kub97 | the live page seen + Roma's word |

The order: 980-1 → 980-2 (text only, beside 980-1) → 980-3 → 980-4 → 980-5 → 980-6. One core build at the end of 980-5 at most (only if
a page of the core needs it — a tool used by scripts needs none); asked before, as always.

## 2a. Progress

- 980-1 + 980-3 DONE — commit 97a9e80e0: `_tools/phone-film/` (types/phone-film.ts rules, client cards/screen/player, CSS module),
  `scripts/phone-film.mjs` (stills), `scripts/phone-film.test.mjs` (in prebuild). Proof: the samples (with 4 negatives) green; the hero
  scenario `logs/980-hero/hero/hero.json` (built by `logs/980-hero/build-hero.mjs` from the real 971 cards) → 35 key frames looked at
  (`logs/980-hero/hero/sheet-1..3.png`), sent to Roma (1741–1748).
- 980-2 DONE (text) — `pre-steps/2026-12-16-980-2-warning-notice.md`.
- 980-5 DONE — commits faff99b6f, a95827a3a (tool 1.1.0): `types/swarm.ts` (seeded swarmAt, HERO_SLOTS of the approved mock, each slot
  its own share of the pool), `client/film-swarm.client.tsx`, `--swarm` stills; samples: same still at the same moment, L ≤ 20 %, no matter
  twice at once (60 moments). Still `logs/980-hero/hero/swarm-7000.png` sent (1749).
- 980-4: the four scenes exist (`logs/980-hero/build-hero.mjs`, one voice variant); the 15 voice texts sent as a list (1749) — waiting for
  Roma's edits, then 17 new covers by the 971 rule and the 15 variants in the scenario.
- 1.2.0 (f5ed05201): eased slow swarm fades (Roma 1751); the hero scenario travels with the tool (`scenarios/fractera-hero/`, webp, 132 KB);
  a folder tool's body now holds its CSS module and pictures (`lib/parts/parts-map.mjs`; the running core's take door reads PARTS.json from
  disk, so no rebuild is needed for the take; its built bodyHash still reads text only — an update of this copy may look like a fork until
  the next core build).
- 980-6 LIVE (12:20 UTC): kub97 commits 9516607 + b9059a1 (it took `tool:own` — the template parts map does not count the tool's CSS and
  pictures yet, BACKLOG 980), deployed by me (191 s, ok), seen at 1440 (film + 31 swarm cards) and 390 (5 faint cards), console only
  the guest's 401 /api/me; `logs/980-hero/live-*.png`; the link sent to Roma (1755). Was: `npm run task -- kub97 "Build process: …"` quoting Roma 1751 — take the tool, texts, floats out, PhoneFilm in
  the phone (frame={false}), FilmSwarm behind, commit, tell-core; NOT deploy. On its «done»: `node scripts/deploy-elements.mjs kub97`
  (background), eyes at 1440 and 390, then the link to Roma (he waits for it: «В работу жду ссылку»).

- **The steps' screens (Roma 1817, 1822, 1836, 1840; §10–15 of the pre-step):** phone-film 1.6.0 the two scenes of steps 1 and 2 · 1.7.0
  (44c7f60f4) their layouts for a phone's page, taken by the room, the example in English · 1.8.1 the timeline scene of step 3 (`FilmPlan`).
  Each prebuild RC=0 (✗ 15:17: 1.8.0 was committed before its log was read — it was red: the maps were built before the last edit; amended,
  never pushed). Proof: `scripts/phone-film.test.mjs` (the rules, with negatives), `logs/980-step1/run-check.mjs` (running in a phone's
  viewport: the room kept before the script, the layout by the room, the start on sight, no motion for who asked for none), the stills and
  films looked at. 1.9.3 (04ea57d2c) step 4 (`FilmAnatomy`, Roma 1854, 1856) and
  the dark chat card (1858, 1871) · 1.9.4 the beach (1876). The whole page is in kub97's hands since 15:52 on Roma's go (1876).

## 3. Known limits

- **Scene 4 goes live as Roma described it** (Roma 1739, 2026-12-16 11:42 UTC, the owner's decision over the «never promise» law
  for this page: «я требую чтобы ты это реализовал именно так как я тебе описал»). The real «⚠️ Внимание» is specified in 980-2.
- The core is Fractera's: the tool lands in the core here (the owner's node) and reaches other nodes only with a Fractera release.
- No model in the tool: covers, the map, the design previews are pictures drawn once (by me now, by an element's agent in the product).
- Interface rules: the interface skills before any `.tsx`, `parts_find` first (done: only the chat composites exist — the film's
  bubbles take their look from `_tools/chat`), ≤ 250 lines a component, words through dictionaries, `data-block` everywhere.
- kub97 is built only by its own agent; I never edit its folder.
