# 996 — Open street maps inside Geochron, before Geochron is activated (Roma, 2026-12-22)

**Roma, Telegram 3589 (10:58, verbatim):** «Дальше по-моему плану активацииГеохрон, на прежде чем буду активировать может договорились на
него поставить open уличные карты? Значит этот этап идёт впереди и мы должны выкатить новый шаблон Геохрон а также обновить в нём секцию
и добавить информацию о открытых уличных картах которые интегрированы в проект согласен?» — answered 3590: yes, the maps first, then the
activation; the four points below; the queue — his: the Telegram mirrors (993-11) first, unless he says the maps go ahead of the mocks.

**The agreement of 2026-12-21 (19:12–19:20, verbatim):** 19:15 Roma «Можем ли мы карты сделать одним элементом вместе с Геохрон? Чтобы не
плодить сервера» → yes: a door «place» in Geochron (an address or a Google link → a point), one shared cache, the OpenStreetMap rule «1
request a second» for the whole node; public places — Geochron's cache, personal ones stay in the element; then roads along the streets,
then the offline region (Canaries), each a later step. 19:18 for the prototype the map is a stub picture that returns one fixed point
(the template's «Новое место», 993-9).

**Checked 2026-12-22 11:02:** Geochron is the element s1f03 on this node (native, port 24698, v0.1.2, `data/workshop/fractera-geochron` →
github.com/Fractera/fractera-geochron); its planner is not built, no door of its own; the core's registry has no `geochron` id yet. Its
README (lines 125, 152) still says «Own maps are a native element, «Routes»» — wrong since 21 Dec. Its landing already promises «свои
карты на OpenStreetMap: улицы, одностороннее движение…, бесплатно, без ключа» as a source of travel time — a promise nothing keeps yet.
**Measured 21 Dec (never again):** Nominatim `search?q=…&format=jsonv2` found «Leroy Merlin Adeje»; policy: ≤ 1 req/s, an identifying
User-Agent, attribution, cache results; Google short links — current-steps.md, «Measured». **To read BEFORE the code:** the tile policy of
the map picture itself (OSM's own tiles forbid heavy use; OpenFreeMap or another — from its own page), and OSRM/Valhalla's memory for the
Canaries extract (the later roads step).

## Substeps (draft — his «да» to the section's mock before any code)

| # | What | Where | Proof (named before) |
|---|---|---|---|
| 1 | The door «place»: address / Google link → `{ point, name, address, source: osm }`, cache, 1 req/s for the node, a refusal in words | s1f03 (its agent) | test with a fake Nominatim (rate, cache hit, NEGATIVE: a business card link without coordinates → geocoded by its address, never scraped); live — one real address, two calls → one request out |
| 2 | «Новое место» shows a real map instead of the stub; a tap gives the point; attribution «© OpenStreetMap» | custom template + s1f03's door | live at 390 px; NEGATIVE: Geochron asleep or silent → the stub's old way, never a dead screen |
| 3 | The landing's section and the README: maps inside Geochron, what works today, roads and the offline region next | s1f03 (landing), its README | his «да» on the mock; no word of a future capability in the present tense |
| 4 | Release of Geochron's new version; then its activation (what activation means exactly — asked of him when it comes) | s1f03 → GitHub | tag, builtAt |

**Not in it:** roads along the streets, traffic, the offline region (later steps); the planner's plan itself.

## In parallel with the cloud (Roma, 2026-12-22 11:21–11:24)

**3604 (verbatim):** «Ещё одно пожелание я могу активировать подписку для Геохрон и в рамках той подписки параллельно запустить разработку его
обновления? Ты можешь одновременно координирует работу двух задач без потери контекста? Другими словами можешь ли ты ему рассказать что он
должен сделать сам внутри себя для наших с тобой целей?» **3605 (verbatim):** «В Целом вы можете оставаться на одной подписке это не страшно ,
просто я хотел бы быть немного более эффективным во времени и запустить работу не последовательно а параллельно. Можешь отправить ему задание
по интеграции с уличными картами? Тем более что практически все что мы сейчас разработаем это параллельно связанные с задачи и проект и
Геохрон и уличные карты хорошо бы тебе держать в своей голове как одна работа».
Answered 3606: yes to all three; one subscription is enough (the week began 21 Dec 21:00, 30 % used by 11:21), an own one stays possible on
Geochron's page; the task's three points; the question «Отправить Геохрону это задание, а мне начать код облачка и шапки?» — **the send waits
his answer.** One chain, held as one work: the place of a matter → a point on the map → (later) the road → the plan of the day.

**The task, ready to send** (`npm run task -- s1f03 "<text>"`; its session is on, idle, 8 % of its window, Opus 5.5 of an older program — a
restart of its session first gives it 5.6):

> Build process: open street maps inside Geochron, before it is activated. Led by: the core's main agent. The person's words: 3589, 3604 and his
> answer (quoted here when it comes). Read first, from the primary sources, and name what you took: the Nominatim usage policy and the tile usage
> policy (operations.osmfoundation.org/policies), the terms of the tile source you pick (OSM's own tiles forbid heavy use).
> 1. THE DOOR `place` (`npm run door:add`, the A2A card names it), for the elements of this node: `{ text | link, near?, lang?, personal? }` →
> `{ ok, places: [{ point, name, address, source }], attribution }` or `{ ok: false, reason }` in words a screen can say. Text → Nominatim
> `search?format=jsonv2`; ONE queue for the whole node, at most one request a second, an identifying User-Agent with the project's public address and
> no person's e-mail; a cache in your own space; `personal: true` — answered and never kept. A Google link: only the hosts maps.app.goo.gl, goo.gl
> and google.*/maps, one redirect read by hand, never an arbitrary address: a pin gives its coordinates, a business card gives its name and address
> → Nominatim; Google's pages are never scraped. Tests with a fake Nominatim: the rate, the cache, a personal one not kept, a foreign host refused, a
> business card without coordinates, the network silent.
> 2. THE MAP for the Mini App's window «Новое место» of the custom template (today a stub picture with one fixed point): send me your proposal
> first — how the window shows a map and gives back the tapped point, its weight, whose tiles and their terms, the attribution on the screen. The
> window itself I change in the template once your part answers.
> 3. THE LANDING'S SECTION about the maps — a MOCK first, no code: 390 and 1440 px, Russian, what works today in the present tense, the roads
> along the streets and the offline region named as next. The person says «да» to it, then the code. The README lines 125 and 152 («own maps are a
> native element, «Routes»») are wrong since 21 Dec — the maps live inside you.
> Not in it: roads, traffic, the offline region, the planner. Commit in your folder, prebuild RC=0; never push, never deploy — the core does. Report
> with `npm run reply-core`, at most 1500 characters in Russian: point 1 done with its proofs, point 2's proposal, the mock's path; then done.

**Mine in the chain:** the window «Новое место» calls the door by `provides: geochron` (never by an id), Geochron asleep or silent → today's stub
way; a core restart or build stops its session too — only between its reports.

## 996-1 is done in Geochron (2026-12-22 13:27) — and one decision that is Roma's

`POST /api/place` (the node key or a neighbour's paired key): `{ text | link, near?, lang?, personal? }` → `{ ok, places: [{ point, name, address, source,
exact }], attribution }`, at most five, or `{ ok: false, reason }` — not-found · link-unreadable · service-silent · wait. Commit 206db10 of s1f03, prebuild
RC=0, 81 checks, twelve rules broken on purpose and caught; live: «Auditorio de Tenerife» twice — one request out. Not deployed yet (the live build
answers 404). Accepted by the core 13:31.
**The policy, read by both of us on its own page (operations.osmfoundation.org/policies/nominatim, 22 Dec):** the public Nominatim «must not be built
into … no-code, low-code, or vibe-coding platforms as a generic geocoding» — only an application's developer may turn it on by a deliberate,
informed decision; the limit of one request a second counts ALL installs of an application together; no personal data is sent. So what ships to
every server has the word search OFF (`GEOCODER_URL=off`), pins and links with coordinates work without it; on this node it waits **Roma's word**.
**My leaning (asked of Geochron as a paragraph of its proposal, nothing downloaded):** a place search of our own over one region's OpenStreetMap
extract (the Canaries) in SQLite — it answers the policy for good, needs no key and no internet, and is the «offline region» he already agreed to.
The second call of the planner (step 984 in Geochron's documents) is `confirm`; `place` is the map's.

## Roma's 3656 (2026-12-22 14:00, on the mock's three pictures) — the task was narrower than what we agreed; my error

**Verbatim:** «И так по поводу твоих картинок и информация о том что. Из Google карт становится местом на картах.? Правильно ли я понимаю что ты
собираешься разместить эту информацию на главной странице Геохрон? Тот факт что ты решил использовать возможности Google карт уже существующих в
телефоне это неплохо но насколько я понимаю все экраны как мы с тобой согласовали раньше должны были уйти в это техническое задание для того чтобы
создать инструмент для работы с открытыми уличными картами? Тогда я хочу быть точно уверенным что все экраны которые мы с тобой разработали раньше
перешли в разработку и все строительство было окружено мыслями о том как именно это должно работать? Просто хочу понять какое отношение ко всему это
процессу имеет Google карты и не подменяется или понятия о том что мы делаем. Хочу знать что все экраны ушли в геохрон или ты вообще не понимаешь о
чем я?» — answered 3658 with the four pictures; the question open: hand Geochron the whole task?

**He is right.** 21 Dec 19:18, verbatim: «Теперь мы не будем говорить о Google картах так как мы уже говорим о том что у нас есть свои карты». My task of
22 Dec kept the Google link as an entrance and wrote «Not in it: roads»; with the public word search off by its own policy, the link became the picture's
hero. **The mock `maps-section-*.png` is withdrawn.**

**The screens agreed, and where each lives today:**

| # | Screen | Agreed | Today | In the task of 22 Dec |
|---|---|---|---|---|
| 1 | The day's map: every point of the day, the road along the streets, the place ahead lit, zoom, a tap on a point | 18 Dec 01:00–01:48 | the landing's demo (London), `logs/eyes/985-live-1440-key6-map.png` | no |
| 2 | A trip's drawer: the map from A to B along the streets, from · to · minutes (Description · Chat · Map) | 19 Dec 15:04 | the landing's demo, `988-p2-dv-edge-map-1440.png` | no |
| 3 | An event's drawer: Description · Chat · Map · Artifact | 19 Dec 13:58, 15:04 | the landing's demo, `988-p2-dv-tabs-map-1440.png` | no |
| 4 | What counts the road: own maps · straight line · exactly 30 minutes · notes · trips · a paid API; «Проверить дороги» | 19 Dec 14:19–15:04 | words of the landing and Geochron's README, lines 118–182 | no |
| 5 | «Новое место»: places nearby 2 → 10 km, a search over his own places, the confirming screen with the map, a tap on the map | 21 Dec 19:54–20:00 | live in the custom template, the map a stub | the map's proposal only |
| 6 | In every artifact with a trip — a map, 16:9 | 18 Dec 02:33 | nowhere | no |

**The whole task's heart (to write after his «да»):** one region's own map inside Geochron — downloaded once, only on the person's word, with its size and memory
said first: the search of a place and the road along the streets both read it; no server of its own beside Geochron (his 21 Dec 19:15). **To read from primary
sources BEFORE the code:** what a router (OSRM, Valhalla) needs for the Canaries' extract (58.4 MB) — memory at preparation and at work, a library in the
process or a child that sleeps; the licence; a picture of the map without the internet (tiles of one region). A Google link stays a small help on one field.

## Roma's 3662 (14:06) — «на что он потратил наши токены», and the gate I skipped

**Verbatim:** «Я вообще не понял что делал сейчасГелхрон. Я же по-моему ясно дал задание он должен установить в себя открытый уличные карты для того чтобы
начать с ними работать он тратил токены что он рисовал все это время он поставил открытый уличной карты? Он вообще с тобой свой план согласовал он должен
был на первом этапе рассказать я тебе что он собирается сделать а ты должен был дать оценку может он это делать или не может это делатьжду репорт на что
он потратил наши токены»

**Measured (its session's counters by time, `logs/996/tokens.mjs`; the rates are those of Claude Code's own cost lines: 4 · 20 · 8 write · 0.2 read a million):**
135 calls, 357 706 tokens out, ≈ $26.8 by the API's list. The door `place` 15.76 · the word search switched off 6.89 · the window's proposal, own search, the
withdrawn mock 2.39 · after the deploy 1.78. **No plan was agreed: my task said «the code now, no question first».**

**The assessment I owed before the first token (primary sources, 14:10):**
- THE PICTURE — yes. Protomaps builds the planet daily (kept a week, maps.protomaps.com/builds); `pmtiles extract <url> out.pmtiles --bbox=…` cuts one region
  into one file; MapLibre reads it by the `pmtiles` library (docs.protomaps.com/pmtiles/maplibre). Its size for the Canaries — not measured.
- A PLACE — yes: Geofabrik's Canaries 58.4 MB, daily; FTS5 in the data layer (Geochron's own measure on invented rows: 27 MB, 4 ms).
- THE ROAD — in question: `@project-osrm/osrm` 26.10.0 has ready builds for darwin-arm64, linux-arm64, linux-x64, win32-x64 and **none for darwin-x64**, and
  this Mac is Intel (i7-6820HQ, macOS 12.7). Choices for the plan: a road count of our own over the same extract · a build from source · another router.

## The role, settled (Roma, 14:12–14:23) — Geochron is the engine, «Личный Штаб» is the cabin

**3666 (14:12), verbatim:** «То что загрузка весит 58 МБ причём здесь Канары???? я тебе когда-то говорил что мы делаем сервис для Канар? Выбор того что пользователь
должен загрузить должен зависеть от самого пользователя лично я живу на тенерифе и почти никогда не выезжаю по делам на другие острова так зачем мне Канары, если
мне достаточно будет одного тенерифе но другим людям Тенерифе и даром не нужен им нужен Париж или Нью-Йорк у каждого свой». **3669 (14:17):** «Наверное я могу лично
участвовать в диалоге с Геохрон проблема в том что я сам не очень понимаю что он должен построить». **3674 (14:23):** «Сейчас я с ним пообщался и из диалога понял что
он совершенно не понимает свою роль в архитектуре возможно и скорее всего даже ты не понимаешь его роль он должен обратиться к тебе с обращением». **3675 (14:23):**
«Насколько я понимаю сам Герон это движок + landing без какого-либо интерфейса настроек для пользователя во сколько все настройки должны приходить через личный штаб без
каких-либо других вариантов ты со мной согласен? Именно Личный Штаб определит какие он должен загрузить карты каких регионов а также где сейчас находятся пользователь и
все то что мы согласовали в экранах эти экраны работают на стороне личного штаба» — agreed in 3676.

- **The engine (Geochron):** doors and a landing; no screen, no setting, no question to the person. `areas` (size before the download · download · progress · remove · what is
  loaded) · the picture of a loaded area · `place` · `road`; later `day`. It keeps public data only — files of areas, the cache of public places; a person's place or
  position comes with a call and is forgotten. An area goes only when no «Личный Штаб» of the node needs it.
- **The cabin («Личный Штаб», the Projects of the custom template):** the matters, the places, the phone's point, the chosen areas, what counts the road — and all seven
  screens: 0 «Какой район загрузить», 1 the day's map, 2 a trip, 3 an event, 4 what counts the road, 5 «Новое место», 6 a map in an artifact. They open without the engine too.
- **So there are two plans:** the engine's (Geochron writes it since 14:20, the role sent at 14:27) and the cabin's screens — the custom template's, mine to write after the first.
  The map's component is a tool of the core's catalogue, not of Geochron (my earlier answer is withdrawn).

## The role in every paper of his (Roma's 3677, 14:27) — the checklist and how each point is checked

**Verbatim:** «Ты рассказал ему что он обязан переписать свою собственную инструкцию или у него нет на это права? Мне важно чтобы его основная инструкция содержало эту
информацию чтобы он пробуждая себя сразу понимал свою роль в архитектуре чтобы эта роль была качественно описана не только на уровне инструкций но на уровне служебных
файлов таких own-service-props файлов Марк дауна и даже на landing. Поэтому мы туда должны добавить не только информацию о уличных картах о том как они работают но и о
том как ты сказал что это мотор и экран но не кабина. Это должно быть описана и в его служебных файлах Марк Down и llms и даже в его репозитории GitHub. Противном случае
у нас так и будет время три всплывать информация о том что он должен делать что делать не должен. Я надеюсь он сам сможет эту всю информацию сделать а ты мне дает чеклист
что он должен сделать и как ты его проверишь» — the checklist given in 3678.

| # | What | Who | How I check it |
|---|---|---|---|
| 1 | `CLAUDE.md` §11: the engine, not the cabin (his own section; 1–10 are sealed) | Geochron, sent 14:33, no code | a fresh talk with no memory (`npm run session -- clear s1f03` after his work is kept), five questions: who are you · who draws the screens · who picks the area · what do you keep of a person · what do you answer to a wish for a setting. One wrong — not accepted |
| 2 | OWN-SERVICE-PROPS: passport, A2A card, its README | Geochron, no code | `npm run card -- s1f03` read as a neighbour; no «shows», «by hand» |
| 3 | `geochron-self`, the glossary, the quiz | Geochron, no code | his search of the old phrases — zero; mine over what he reports |
| 4 | README and the repository's one line on GitHub | his draft → Roma's «да» → my push and `gh repo edit` | the public page, not signed in |
| 5 | The landing: «Мотор и кабина», how the maps are built; no setting of his own | his draft → a picture to Roma → his «да» → code by an agreed plan | live, 390 and 1440, ru and en |
| 6 | `llms.txt`, `llms-full.txt`, the Markdown copies | follow 5 | fetched from the internet, word for word with the landing |
| 7 | Mine: `CLAUDE.md` §3, the skill `geochron`, the node's record of his role — DONE 14:36; the custom template's skill `proactivity` §3a and `CLAUDE.md` line 97 — with v0.3.324 | me | the same questions to a fresh «Личный Штаб» |

Rule for 4–6: the maps are not installed — how they are built, never «works». What the old papers said: §11 «The thread is also where your person regroups by hand», the
passport «shows the day … the person regroups by hand», GitHub «Own maps are a native element, «Routes»» and «Geochron has no doors to call».

**Roma's 3683 (14:35) on points 1–3, verbatim:** «Ты говоришь что у него есть пользовательские настройки куда он должен вписать свою часть инструкции? Фатальная ошибка речь не
идёт о том чтобы он добавил в свою неправильную инструкцию дополнительную правильную речь идёт о том что у него должна быть правильная инструкция если это твоя работа значит
сделай её ты не должно быть для противоречащих инструкций под концов ты уже начнёшь думать или нет». He is right: the common part for natives (mine, sealed) spoke of a product
quiz, inner pages and a person who «builds further by words»; §11 «From the core» was mine too. So the work is the core's (999-2, core 21ed53f2b, native template 5c4f791):
the common part says a service behind doors, screens only those §11 names; the quiz left the native template with its skill and scripts; §11 whole — `data/services/s1f03/999-role/section-11.md`.
Points 1–3 are no longer Geochron's to write: it replaces the old text word for word, then its passport, card and own skill follow the new one.

## The protocol between the cabin and the engine (Roma's 3680, 14:32)

**Verbatim:** «Апи протокол между личным штабом и Геохрон в следующем шаге? Будем из настроек личного штаба , где в настройках мы должны создать информацию какие регионы открытых
уличных карт должны быть закачены? Агент личного масштаба должен иметь навык который проверяет существует ли указан регион в настройках и загружен ли он и в случае если невозможно
продолжить работу Личный Штаб должен возвращать ссылку и информацию пожалуйста перейдите в настройку вашего аккаунта и сделайте загрузку географических карт которые вам понадобится
для работы. Ну как это будет работать и как это отправит задание в гео хрон внутри его уличных карт непонятно это требует разработки возможно это один из первых базовых принципов
интеграции тоже» — answered in 3682; Geochron's half sent to its plan as six calls.

| Call | The engine (Geochron's plan) | The cabin (my plan, the custom template) |
|---|---|---|
| Finding an area | words or a point give areas with bytes and minutes, nothing downloaded | Settings, a new row «Карты» beside «Ключи», screen 0 |
| The order | a job at once, no model; the holder comes from the key; one file for all | «Загрузить»; the chosen areas are the cabin's data |
| The state | ready · loading % · failed · the date of the data | the same screen |
| The one refusal | `no-area` with the state and the area, the same from `place`, `road`, the picture | code before each use; a message with «Загрузить карту» that opens the row with the area filled in |
| Ready | one call to the door of every holder, no polling | «Карта … загружена» to the person; the approximate roads counted again |
| Release | the file goes with its last holder | «Удалить» on the same screen |

**Decided by me, said to him:** the check is code, not the agent (no tokens, cannot be forgotten); the agent's skill holds what to do with the three answers. A matter never stops: with
no area the road is counted in a straight line and marked «примерно». **The principle, his thought, agreed:** check → a link into the settings → the order → the signal «ready» — for any
engine later. Not in the template today: the row «Карты», a door for the signal, finding a neighbour by `provides` (`/api/node/pair-key` takes an id only).

## The cabin's plan — the screens of «Личный Штаб» (mine, the custom template; written 2026-12-22 15:12, NOT shown to Roma yet, no code before his «да»)

**The goal, his words:** 3675 «все настройки должны приходить через личный штаб без каких-либо других вариантов … именно Личный Штаб определит какие он должен загрузить карты
каких регионов а также где сейчас находятся пользователь и все то что мы согласовали в экранах»; 3680 «…пожалуйста перейдите в настройку вашего аккаунта и сделайте загрузку».

**Read in the code of the template today (69bb73d):**
- **A matter's next step has EITHER a time OR a place:** `placeNext` drops its calendar entry, `startLater` turns its place off («a file has one next contact»). The day's map needs both — so a
  planned step that keeps time, place and duration comes first (`tg_nodes`, `next … --at … --place`), with the reminder by place kept as it is.
- No map library anywhere (`parts_find`, both `package.json`): MapLibre and PMTiles are new dependencies, loaded only by the open screen (995). The map is one tool of the core's catalogue, `street-map`.
- Ready and reused: the person's places and their search, the question about a place, the phone's point, the settings table, a message with buttons, `neighbourFetch`, the window «Новое место» (its map is a stub in two spots).
- The phone never reaches the engine: the picture goes through a door of the cabin behind the Mini App's lock, in pieces (Range), passed on to Geochron with the element's own key.
- The core owes: a neighbour found by what it gives (`/api/node/pair-key` takes an id only) — a core build.

| Part | He opens, presses, gets | Waits for the engine | Proof |
|---|---|---|---|
| 0. Stills, 390 px, the Mini App's own set | seven screens in pictures; «какой район» and «что считает дорогу» are new, the rest were agreed as pictures or live | nothing | his «да» to each; no code before it |
| 1. «Карты» in the settings | a row beside «Ключи»: writes «Тенерифе», sees the weight, «Загрузить», percent, «Удалить»; asked for a road with no area — an answer with «Загрузить карту» that opens the row with the area filled in; «Карта Тенерифе загружена» comes by itself | part 1 | live on «Рома 2»; NEGATIVE: the engine asleep, off, no room — words and a way, the matter goes on by a straight line, «примерно» |
| 2. «Новое место» | the real map instead of the stub, a tap gives the point and its address, a search by words | parts 1 and 3 | his phone; NEGATIVE: outside the loaded area |
| 3. The road | a trip: from · to · minutes on the map; an event with its map; the choice of what counts the road | part 2 | a trip he knows, his own minutes beside ours |
| 4. The day | all points of today and the road between them, the next one lit; a map inside an artifact with a trip, 16:9 | part 2 | a real day of his; NEGATIVE: a matter with no place is listed, never drawn in a guessed spot |

**May fail, to check first (part 2, before its code):** the map draws with WebGL — inside Telegram on HIS phone it is unproven; a bare page with the map opened from his bot answers it in a minute. Fallback — a still
picture drawn on this computer. **Not in it:** the plan of the day by itself (step 984), traffic, buses. **The price, ± half:** part 0 ≈ 25 calls, 1 ≈ 100, 2 ≈ 120, 3 ≈ 130, 4 ≈ 120 — about 500 calls, the engine's 260 apart.
**One question for him:** the tile «Геохрон» in the group «Сегодня» (his 2580) — by 3675 the engine has no screen; my pick: «Карта дня».
