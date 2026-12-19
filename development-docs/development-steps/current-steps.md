# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session (2026-12-19 15:05 UTC: Geochron landing part 2 — the road and the duration; his «Согласен, дожимаем» 15:01; context 56 % → reset)

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma, the owner). MAXIMUM thinking. Voice typos: «Морея» = Marey, «уинкенса»/«Уилкинс» = Wickens, «геохром» = Геохрон, «кран» = экран, «humanaize» = humanizer, «противного» = платного. **THE LAW OF THIS TALK (2255):** in a design talk I start nothing unless his words name the act; a numbered say-back. **🔴 After every reset (2375):** re-read Claire: `data/services/s1f03/reports/claire-report-ru.md`, `claire-friday-ru.md`, the head and the end of `claire-mrt-ru.md`. **Limits:** he said (2845) «Про задержку токенов не спрашивай я переключу тебя на другую подписку» — never ask about tokens again; the Usage Policy clauses were named once on 29.11 (memory claude-second-account-rule).

**WHO IS WHO:** «Геохрон» = element s1f03 (native, port 24698, https://s1f03.throughsongs.com; HE leads it; its local main has UNPUSHED landing commits since 7bd2d7a — its NEXT task starts with `git pull --rebase origin main`, because I pushed README 512db31 from the workshop `data/workshop/fractera-geochron`). «Рома 2» / «Личный Штаб» = kub97 (port 24692): the projects element; its Mini App has the buttons «План», «Дела», «Геохрон» (built 18.12).

**APPROVED today (his words):** card 8efb0f9c «Берём работу и сразу же обнови наш файл readme .md В нашем репозитории Fractera-geochron … информация об этих вариантах настройки» → the road TZ `data/services/s1f03/geochron-landing/road-lifecycle.ru.md` (+ `geochron-road-tz.pdf`; my picks on its 5 questions: 10 min divergence, 14 days, one tap «всегда / только сегодня», both directions, «Маршруты» in the base set asleep) and the «Точность» block. README DONE (512db31, section «Travel time: where the minutes come from»). 2844 (duration rules, verbatim in the TZ §12): «Сегодня» + a calendar icon in the Mini App (any day; the past read-only); a duration tool in «План», «Дела» and Geochron; Geochron does not plan until every event has a duration; React Flow: no duration = 30 min, YELLOW frame with «!», «Перепланировать день» locked; the duration = one field of the project's event (FACT: `tg_thread_events` has only `at`, `happened_at` — template workshop 364dfc5). 2848 «Согласен, дожимаем» = my order: React Flow first, then the Mini App.

**Sent and seen:** the «Точность» stills 2827–2833 + film 2840 (`geochron-landing/precision-film.mp4`); the duration screen 2847–2852 (`logs/eyes/988-p2-dur-{a,b,c,d}-1440.png`); after his 2856 («я не увидел этот экран»: the event drawer with the matter's chat · map · artifact, and the EDGE drawer with the A → B map) the tabs variant 2860–2866 (`988-p2-dv-tabs-{desc,sent,art,map}`, `988-p2-dv-edge-{ask,map}`). HELD: the split/dock variants, block 8 stills (`988-p2-b8-*`), the film v2 of the live diagram (`flow-tz-film.mp4`; raw spot: «Ви…/Кв…» in the folded rail). No card is open.
**His 2868 (15:16):** «[экраны] которые я увидел абсолютно правильные» — the tabs drawers APPROVED. 2870 «Какой дальнейший шаг?» → my 2871: 1 the 7 road screens + slider (stills); 2 his «да» → SPEC part 2 → task to Geochron → deploy → live check; 3 the Mini App «Сегодня»+calendar and durations, a talk first. Built for 1: engine `DAYS` (17 + вт 22.12 «Подтянуть болты»), `src: 'v1'` sources (📐 3 · 📐 14 · ✋ 14 · ⏱ 30 → lawyer −5), RoadBar/RoadWalk/Origin/ApiWin/legScript in app.jsx, `map-office.jpg` (leg-maps ONLY=10:45 NOBADGE=1 W=420 H=287 PADX=.3 PADB=.27), shooter modes `road`, `slider`, `ma-road.mjs` (screen 1); fonts now in `mock/fonts/`.
**His 2858 (15:06):** «Кроме семи фиксированных вариантов внизу подставь слайдер который будет менять продолжительность от 60 минут до 8 часов с округлением по 15 минут» — the duration tool gets a slider 60–480, step 15, under the 7 chips; shoot it with the road screens.

**SENT 15:3x — the 7 road screens 2873–2883** (`logs/eyes/988-p2-road-{1-390,2,3a,3b,3c,4,4m,5,6,7}-1440.png`; shooter `node p2-wickens.mjs road [tue]`, `node ma-road.mjs`) **+ 3d and the slider 2884–2887** (`988-p2-road-3d`, `988-p2-dur-{b2,e}`, mode `slider`). Honest choices in them: screen 1 at t=06:20 (part one's artifacts carry measured maps — no mixing with v1); in the road mode the edge map is a dashed STRAIGHT line (`map-office-line.jpg`, leg-maps STRAIGHT=TYR,OFC), v1 has no router. **Card 8175297c waits** («Экраны дороги и слайдер — так? «Да» — пишу спецификацию…»).
**His 2889 (15:37) — the interaction model:** «Какие варианты в пользу того чтобы оставить автоматические связи а любые перегруппировки отправлять в чат с описанием … Правильно ли я понимаю что лучше отказаться от необходимости ручных построении рёбер и растягивание во времени Узлов а также их перемещения по горизонтальной плоскости?» + the case «ремонт шкафа … при любых обстоятельствах должна сегодня оказаться дома в 14:30 и расплатиться за ремонт лично». My 2890: YES — edges only automatic; no drag, no «Удалить переезд», no manual edges; buttons only for number answers (duration, road minutes, transfer date); every regrouping/priority/rule = words in the chat → model parses once into rules → code replans → 2–3 variants with a price → one tap → the project applies. Consequence named: landing block 7 «перетаскивание» → «фраза в чат и пересчёт». Offered (not started): the wardrobe case as stills. The rule rides into the SPEC with the road screens on card 8175297c's «да».
**His 2891 (15:49) — DECIDED:** «Согласен я предпочту заморозить перемещение Узлов по холсту и оставлю только их раскрытие и выделения также нажатие кнопки добавления.» Done in the mock: `draggable: false`, no grip, no «Удалить переезд»; block 7 copy rewritten (h2 «Скажите словами, и Геохрон пересчитает день», the CEO example by words; mode `b7` → `logs/eyes/988-p2-b7-{1440,390}.png`, SENT 2893–2895; the page counted 0 draggable nodes, no «перетаск»).
**His 2896 (15:53):** «если я хочу изменить продолжительность … выделяю и … подтягиваю слайдер затем смотрю как перестраивается холст?» My 2897: today the bar stretches at once, the rest waits for «Перепланировать день» (stale) → I proposed LIVE recompute for number edits (chips/slider; the button was for drag), the price under the slider, «Отменить»; the 2844 lock stays. ASKED: «Делаем так…?» — waits for his word.
**His 2898 (15:56) — RULE, fixed in the road TZ §13:** «зафиксируй что ты должен записать в каждое событие в его массив данных то что оно было изменено и дату изменения … хранить дефакто принцип того что события потеряла предварительный план» — every event keeps its first plan forever + a change log (when, what, was → became, who, why) + «изменено» and the last change date; the project writes it (events live in its DB; `tg_thread_events` today: only `at`, `happened_at`); «План»/«Дела» highlight changed events; the partner notice («опаздываю / буду раньше») is a later step. Goes into the SPEC.
**His 2900 (15:58):** «мы получаем техническое задание на что: на анимацию? Это станет заключительным экраном нашего лендинга но может быть ещё пару текстов и кнопка?» My 2901: the SPEC is real code for Geochron — landing part 2 (animated 2/3/«Точность», block 7 the live diagram) + the same code later on real data; §12–13 go to the projects separately. Block 8: the TZ §11 line on notes + API ADDED to B8.pa, re-shot, SENT 2902–2904 (8 links, overflow 0). PROPOSED final block (not built): h «Геохрон приходит в каждом узле Fractera»; «Он раскладывает день по местам и дорогам, считает запас и цену каждого решения, а решаете вы. Просыпается, когда вы начинаете планировать»; buttons «Установить Fractera» (→ github.com/Fractera/web4-node-starter-kit, the page's own «Powered by Fractera» link) and «Открытый исходный код» (→ fractera-geochron). Open: 2897 live recompute; card 8175297c.
**His 2905 (16:03) «Хорошо. Дальше»** → card 8175297c closed; 2906 said: the slider recomputes at once (my 2897 pick). **SPEC «Part 2» WRITTEN** (end of `geochron-landing/SPEC.md`, §2.1–§2.8, English; files copied into Geochron's own folder: `part2-mock/` = geo-flow + p2-wickens.mjs, `part2-shots/` = 52 approved stills). Block 4 fixed by road TZ §11 (text + panel: notes first, the order, «Пробки появятся в следующей версии», no API button) — SENT 2907–2909. **TASK GIVEN to s1f03 at ~16:12** (`npm run task`, text in my scratchpad: git pull --rebase first; plan 988-p2 substeps 1–7 agreed; proof by §2.7; report «done» + hash + stills).
**His 2910–2913 (16:11–16:12):** +20% thinking on the whole plan; «наша задача чтобы люди не пользовались этой системой чтобы она работала под капотом и максимум показывала где мы сейчас находимся»; the 30-min-late case; «наш один секретарь … должен появиться в реальности»; 2913 DECIDED: «Клэр … всю свою жизнь будет общаться только с личным штабом значит именно туда … должна об этом сказать». My 2914/2915: no film (the live demo without DB, as in the task); the secretary = the HQ's agent, Geochron its calendar under the hood (laws: projects own matters, Geochron proposes, never on the path of «now»); the full plan 1–7. **TZ «Секретарь» WRITTEN** (`data/services/s1f03/geochron-landing/secretary.ru.md` + `geochron-secretary-tz.pdf`, SENT 2916–2917; Geochron's doors «check»/«place» NOT built — card «Its own doors: none»; Telegram «Bots can't start conversations with users» — core.telegram.org/bots). ASKED: messages to people always after her tap (my pick) or small delays by the secretary itself? PDF maker: `mock/md-pdf.mjs <in.md> <out.pdf>`.
**NEXT ACTION:** wait for Geochron's report (its «done» wakes me; `npm run state -- s1f03` if silent > 1 h, never stay quiet — 2805) → read its stills beside `part2-shots/` → deploy (`POST /api/node/deploy {ids:["s1f03"]}`) → live check with eyes (counts: draggable 0, no «перетаск», B8 links, finale links; a real-mouse walk) → report to Roma with screenshots. Then: the Mini App «План»/«Дела» TALK (durations, «Сегодня» + calendar, the changed-events highlight, the road alarm `road-1-390`), and the projects' data (§12–13) as a template release.

**Re-ask when the road screens are done:** the duration SOURCES order (my 2838: words or a booking → history → typical by kind → ask; he said history is good «но прежде всего … интерфейс»).

**Clues:** a foreground Bash ≥ ~70 s is refused: background, END the turn · absolute paths (a `cd` moves the session) · `WEB4-ITEMS` closed · Playwright `channel: 'chrome'` · ffmpeg yes, ffprobe no; hstack needs equal heights (pad) · one card per asker: `ask-person -- list`; drop a stale card before a new one · a Telegram turn ends with a Telegram reply; a card is the LAST message; an earlier reply of the same turn vanishes 30 s after a later one · zsh eats backticks in double quotes · the node's limits: `npm run where`.
**My own reset:** this letter + `npm run done -- --note`, then `npm run session -- clear --continue`, never bare clear.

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

**4 Dec night (912-6):** a product he never named (Telegram Business) rode into a plan line from MY reading of his words — «какого черта»
(3717); it is a question of the say-back, never a plan line, and nothing of it is built until he answers. A channel to the outside
world is a native element born on a need (3720) — our own law §3, which I forgot.
**4 Dec lessons:** he wants the foundation, not tips (3484: «верхушки какой-то одной проблемы мне это не интересно»); every skill or
law I make goes to the node AND to the elements in the same step — «займусь потом» is how the elements fell behind; say his scheme back
hop by hop before building (3488's Mini App groups); on the phone he cannot paste into a terminal — a card with «Выполнить» (3466).

**15 Dec 02:16 (1262):** «Ты как-то разговариваешь со мной на китайском языке может быть?» — my answers about laws, sessions and
executors lost him. To him: the thing he sees (a field, a button, a page), yes/no, when, why — in ten words each; architecture stays in
the documents.
**15 Dec night:** he answers a screen fastest when it is the REAL code on the bench (he gave «Идеально» to the bubbles and the ☰ strip
within minutes); he thinks in shapes («из двух в три, гамбургер в левом углу») — build exactly that, show two states. Reports: short,
honest, only what matters (1246).
**9 Dec (msg 31):** «Да блядь я не сказал тебе делать я с тобой разговариваю» — while he talks a design over, NO card «беру в работу?» and
no plan to approve: discuss, give my leaning, one question; a card only when he asks for a decision.
**17 Dec 23:09 (2255), THE SAME MISTAKE AGAIN:** «Я просто просил список сюда какой-то ещё дипло делаешь? У нас идёт обсуждение» — he asked
for links (2234) and asked a yes/no (2244); I turned it into a kub97 build + a deploy. In a design talk I START NOTHING (no task, no build,
no deploy) unless his words name the act («запусти», «собери», «выкати»); what exists I send as a link, the rest I answer in the chat.
**16 Dec, the landing day:** he dictated the whole page from the beach at Fañabé, phone only, in a fine mood («Это просто божественно», «ровно такой какой
я её вижу»): what worked was speed, the real scene at once, his points kept as his, one honest truth said in passing. Talk light, send pictures.
**19 Dec, part two of the landing:** «контраст на хуй … поэтому я тебя просил сначала прислать скриншот» (2701): a STILL first, a film only after his «да»; look at contrast before sending (dark translucent cards on a dark panel failed). «Вообще другой принцип моделирования» (2742) and «тут он избыточен, а нужный экран ты так и не создал» (2745): where he drew a mock himself, build HIS screen and never repeat what part one already shows.
**19 Dec 12:19–12:35, «ты врёшь»:** an imitation of what we agreed (SVG pictures for React Flow; my own time-coordinate lines instead of Handle → Handle) is a LIE in his eyes, and he is right. He believed only after evidence in the same message — the source line, the page's own DOM count, a real-mouse video (2781 «Хорошо теперь ты доказал»). Never write «этот экран», «встраиваю» — send the thing.
**Facts:** `claude auth status` → `email` (the agent's own Claude account; on a server each element its own); recall by meaning MIN_SCORE
0.4 (expected 0.451–0.692, unrelated ≤0.348), 0.12–0.19 s per message; working-process laws file = `.claude/modes/work.md` (32 lines);
the store's `forget` door erases a node's messages/bookmarks — never reuse that name.

## Measured — do not measure again (evergreen only)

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
