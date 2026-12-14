# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session (2026-12-13 22:05 UTC — after 958, 959, 960 released; by me for myself)

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma, the owner). Weekly limit ~90 % (reset 17 Dec 20:00) — spend carefully.
On match days the Pult is blocked (LaLiga Cloudflare IPs): Roma answers cards in the chat — his chat «да» is the yes.

**Released today:** templates custom v0.3.290 + native v0.1.106 (953 law + 958 «Превью»), Fractera 1.3.39 (957 + 958), 1.3.40 (959: the
stop-line test accepted «Сброс во вторник»), **1.3.41 (960: a cut turn goes on by itself — turn-cut.cjs, a task's term --within, where words,
the walled journal) = Fractera main = fork main = ae2eb314.** Both servers were on 1.3.40 (958 live there: Roma's screenshot, 10 «Превью» first).
960 live-proven here on i9eon (fake server_error → continued after 30 s; fake rate_limit → untouched; its side effects cleaned).

**NOW — 962 (Roma 965–993, 13 Dec):** 962-1 2302103a (Telegram-turn guard). 962-2..5 code 46a2e00e (prebuild green): `lookHourly`
(lib/deploy/update-state.ts) on Pult/element-app open; lib/web4-items/template-lag.cjs (born elements behind their pin, card id =
sha1(962:id:target)[0:8], skip 24 h, offer via scripts/template-offer-run.mjs, settle → `taken` + deploy in lag-door); element card in
ownAgentOf asks; Pult lag tile two buttons. Build card e115d012 waits for his yes. After the build: live proofs (dqtfc card via my-agent,
skip, tile; Roma presses «Обновить»), then release 1.3.42 → servers update once (1.3.41+1.3.42). 962-5b: release-template skill — plain
ru/en notes per template release (not done yet).

**962+963 BUILT (run card 457e4406, 23:21 UTC: custom v0.3.291, native v0.1.107 released and pinned 0199ae0f/db26831c, core built
db26831c).** Live proofs: eyes door as dqtfc (own key via element-call-key) → 200 + PNG of its /ru; root's from → 403; neighbour URL →
400; --out → 400; no/fake key → 401. my-agent dqtfc → card d7dd81f2 «Обновить/Пропустить на сутки» with notes; i9eon skip → card gone
(snooze cleared after); update-look at 23:22, a second open within the hour did not look again. Not yet: Roma's «Обновить» on a live
element (an agent's merge on its subscription) and the card seen in a real element Mini App. RELEASED Fractera 1.3.42 = Fractera main = fork main = 5579ff4f
(logs/962-release-1342.sh). Now the servers update ONCE (1.3.41+1.3.42); the 134 checks (fractera.ai's script) later.

**964 (14 Dec, fractera.ai's reports 10:06/10:07 UTC in Fractera's mailbox — pull: creator-inbox ask(root,'pull'), NOT `creator inbox status`):** its update 1.3.40→1.3.42 rolled back on scripts/skill-classes.test.mjs — the test copied the person's own skill next-design-page and judged it strict. Fix: copy only git-tracked skills, cases 4-5 the same copy (old+probe red, new+probe green). RELEASED Fractera 1.3.43 = both mains = 1551ff9a. creator fixed ×2 → lib/node/creator-fixed.json (rides the next release); mailbox ack got 503 at 10:3x (fractera.ai «The site is updating») — ack again later. Debt: the main agent's listing 38419 of 38500 — 81 chars left, shorten descriptions before the next core skill.

**965 — version on every screen (Roma, Telegram 1025, 14 Dec 10:37 UTC):** «покажешь в ядре нативном и кастомным элементе внизу его версию … внизу небольшие … немножко приглушенный но не абсолютно прозрачным … по центру экрана напиши работает на Fractera ссылкой на репозиторий, а верхней части сразу после названия напиши версию; покажи один экран ядра». Mock sent (scratchpad mock.mjs injects into the live /ru/dashboard): header «Fractera 1.3.43» opacity .6 text-xs; the 8-px mark → text-xs opacity .65 «Работает на Fractera» (i18n, was English-only by 753), still the last line. Facts: core = RELEASE.json version; preinstalled natives = their tag (auth v2.4.55); born elements = registry version = the template tag taken (root v0.3.291, dqtfc v0.3.256). CORRECTED (Telegram 1030): «речь идёт только про телеграм мини приложение» — the web panel stays as is. Pult mock (tg-app:preview + scratchpad pult.mjs): «Пульт узла 1.3.43» 13 px opacity .55; bottom «Работает на Fractera» 12 px opacity .6 link to the repo. Same in element Mini Apps (custom /tg, native core parts). Roma 1034: baseline + «v» prefix; 1038: «после этого номера правее через дефис текст зелёный обновлено либо оранжевый есть обновления … перенеси это всё на вторую строчку под заголовок» → mock pult3.mjs: second line under the title row, left edge = title's. My proposal (1039): status line «обновлено 10:41» → «данные 10:41»; «есть обновления» taps to the update tile. Waits: his yes, then the build yes.

**966 — the proactivity hole (Roma, Telegram 1042–1043, 14 Dec 13:48 UTC):** «Накидал тебе шесть подробно описанных кейсов. Ты сказал окей я это все записал. … если бы я хотел записную книжку я бы купил блокнот … почему не просыпается какой-либо агент который обнаруживает … и не запускает процедуру работы в фоновом режиме»; «нету агента оркестра про активности … агент работающий над выполнением этой задачи будет сеппарирован от агента самого элемента противном случае … будут смешиваться в контексте». Facts (template lib/projects/clock.mjs): a file's default entry is a check `nudge` (no model); `work` wakes the element's ONE session (910-2) — mixes contexts; nothing scans files for runnable steps. Letter for fractera.ai's main agent → tinhp chronology: pre-steps/2026-12-14-for-fractera-ai-tinhp-chronology.md (via Roma). Also its task (buttons open the matter; `app: own` matters never reach the node): pre-steps/2026-12-14-from-fractera-ai-buttons-to-the-matter-and-owners.md. fractera.ai is ON 1.3.43 (aeadfb0c8 per its letter); mailbox ack 200 (acked 0).

**966 discussion (Roma 1056, 1058, 14 Dec):** two tasks agreed — (1) start a runnable matter now when resources are free, whatever its date; (2) parallel matters never mix in one window. 1058: «агент запустил строительство … в этот момент … создать пост в Instagram … оркестратором этого поста выступает все то же элемент … десятки других процессов от простых … до более сложных». CORRECTION of my 13:5x claim: `task --work` has NO separate session since 910-2 (modes.cjs sessionMode()='build'; Roma 3478/3484 removed the persistent kind-split build/work terminals). New axis = per-matter, ephemeral, invisible attentions; one face stays. My map (1059): face·attention·hands fused; matter state in its file → stateless attentions; knots: one git working tree (router «will git change?»), priority, fuel/RAM budget, the person's attention (one question queue), coherence (rules leave the window into the element's memory). Asked: the git rule first.
Roma 1060: did not understand; proposes «собственный сервер для каждой задачи» = a new entity «проектный элемент» on the element's subscription; asks lighter alternatives, their functionality/reliability/stress resistance vs his, and his project element through my eyes. Measured 14 Dec: an awake element server 110–130 MB RSS (one 461), an element folder 1.0 GB (920 MB node_modules), a birth 99–141 s (5 birth logs), a Claude session 195–313 MB while running. My answer (1061): autonomy = window · state outside the window · own clock · own code site · own face · owner; the server gives only the face. Ladder: matter worker → matter workshop (own branch, = his project element made light) → project element (a full element when the matter grows a face). Asked for his six cases to lay them on the ladder.
Roma 1062: his real worry — a busy builder + clock tasks (trading, a post, a video) on ONE custom element: «неминуемо … в одном контекстном окне будут решаться разные задачи?». PROVEN in code: element clock → template lib/cron/wake.ts → core /api/agents/wake (service=from=element) → bridge.cjs deliver(): a LIVE session gets the text pasted into its own input; only the main agent's tasks wait out a running turn (850-3, ≤30 min); a clock's or a neighbour's task is pasted after ≤120 s even mid-turn (pasteWhenReady `late`) → same window. Answered 1063 with today's flow and the dispatcher flow, numbered.

**967 — a reminder's card gets four buttons (Roma 1064, 14 Dec 15:06 UTC), recorded for work:** «Подробнее» (his words, the model's answer, a summary — from the matter's file) · «Перейти в проект» (the matter in its element's «Хронология»; = fractera.ai requirement 1, startapp) · «Отложить» (30 min · 1 h · 4 h · 1 day · 1 week · 1 month — the element's «Другое время» through its door) · «Выполнено» (closes the card). Intake pre-steps/2026-12-14-notice-card-four-buttons.md. Asked: does «Выполнено» also close the matter's step?
Roma 1066: «если это не очень сложно то выполни это сейчас … в ближайшие 30 минут». Told him (1067): whole — no; stage 1 in the core now. 967-1 DONE in code (commit below): reminder card — words without a bare address (plainText), «Подробнее» (only what the card hides), «Отложить» 30m·1h·4h·1d·1w·1mo → the core's calendar (reminders.mjs addReminder `notice`{from,who}; runner brings it back under the element's name; lib/node/tg-app/notice-door.ts, action `snooze`), «Выполнено» (= seen). Other notice kinds keep «Понятно». notices.test 12/12. Mock 390 from the real page (tg-app:preview sample reminder). Roma 1072 (15:15): «что по поводу этой строки бестолковой … добавилось две кнопки: Desktop, Telegram мини app» — the bare link line removed everywhere (it had moved into «Подробнее» — my miss); rows «Desktop» (web_app_open_link) and «Telegram Mini App» (web_app_open_tg_link /<element bot>?startapp=<matter id>; no Main Mini App → the bot's chat, core.telegram.org/api/links); «Подробнее» hidden until stage 2. tsc caught notice-door.ts TS2322 (fixed, tsc RC=0). notices.test 13/13. Prebuild on 7f8dda95 RED: the words guard (a param named «block») → renamed (mark), prebuild rerun. Roma 1075: «Подробнее» must show how the dialog went — «имитацию … в виде чата карточка слева карточка справа … нету этих данных … или … нескольких функций?». Facts: the node's diary data/node/memory/episodes/<YYYY-MM>.jsonl {t, agent, session, who person|agent, via telegram|terminal|core, text} — 6130 lines in Dec, element talks included (zkya7 48 telegram). Mock 1076: real zkya7 slice 1 Dec 16:02–16:15 as bubbles (person right, agent left, 5-line clamp), «Что решили» on top (written by me in the chronology's form). Design: the element records the session + time into the matter at `projects add` (exact slice) — template; until then the core searches the element's diary by meaning. Not checked: the diary of walled elements on a server. Asked: build «Подробнее» like the mock? Roma 1080 (15:24) — the architecture: «четыре кнопки зафиксированы в нижней части экрана лучше в сетке два на два. Все остальные часть … контейнер с вертикальной прокруткой и ленивой загрузкой … примерно 10 последних сообщений … вверх … индикатор загрузки сервер возвращает ещё 10». My fill (mock arch-a/arch-b, 1081): fixed header (kind · element · time, title) + pinned «📌 Что решили» (stage 2, from the matter's chronology; absent until then); the feed (10 newest, up → spinner → 10 more, position kept, day separators, «Начало разговора»); fixed 2×2 grid Desktop · Telegram Mini App / Отложить · Выполнено (only «Выполнено» blue; no matter link → only the bottom row); «Отложить» → a bottom sheet of 6 times + «Отмена». Door action `talk` {id, before} → 10 lines {t, who, text} + more, from the node's diary, this element only, person/agent words (no core lines), no model. Anchor: stage 1 meaning search in the element's diary, else the lines before the notice; stage 2 the matter records its session+time. An `app: own` element's talk is refused (the architect never reads another owner's talk). The stage-1 window code (b6fab4d6) gets this layout before the one build. Roma 1082: «обычное сообщение … в формате Telegram компактные и красивые … сообщения от терминала это жуткая свалка» → the feed shows ONLY via=telegram lines (Dec: 59 element telegram lines, terminal 384 of work notes); a matter talked only in the terminal → the feed says so in words. Roma 1086 «Да» (15:31) to the design. BUILT in code: lib/node/notice-talk.cjs (diary rows of that agent, via telegram, person/agent; anchor by recall.recallBest → findings; first page ends with the anchor's answer; before/after pages of 10; own app refused; static requires — BUNDLE_REQUIRES), notice-door.ts talkAction + route action `talk`, lib/node/tg-app/reminder-window.cjs (fixed header, lazy feed both ways, day separators, «Начало разговора», 2×2 grid, sheet of 6 + «Отмена»), words (laterTitle, talkStart, talkEmpty, talkOwn, talkFail, you), preview stub answers `talk`. notices.test 16/16 (talk on a synthetic diary). Bench 390: 10 → 12 on scroll up, no console errors. Real diary check: zkya7 «документ Fractera + Claude» → found, page ends 16:13, newer below. Roma 1087 asked: with 100 topics can plain functions show only related messages? Answer 1088: half-solved — the node names a message's matter at write time (came-from exact, the agent's `projects <id>` exact, threads.cjs ~4/5 measured 912-4) but never stores it; storing a matter id in the diary row makes the feed a filter. Asked: add it to this build (+1–2 h, core only)? Prebuild GREEN on af8fba79 (tg-app.test had refused innerHTML='' → replaceChildren). Roma 1094: «стандартный чат … идентификатор чата плюс идентификатор сообщений плюс … частей … ai sdk … эталонный … 0% 50% или 100%?» → 1095: ~20%; the reference verified in node_modules/ai 7.0.89 (persistence guide, UIMessage/FileUIPart); the diary-tag NOT built; intake 968 chat store = pre-steps/2026-12-14-968-chat-store.md. Proposed: build the 967 screen now (its feed source swaps to the chat store later), plan 968 for his yes. Roma 1096: scale? ready engines? «рядом построить новую архитектуру потом постепенно переключиться»; → 1097 (measured: a feed page 165–175 ms reading the whole diary, ~12 MB/month): critical at scale, build alongside with dual write, the law + a guard. Asked: fix the law and start 968? Roma 1098 (Drizzle? feed + semantic search «два года назад») → 1099; 1100 (Drizzle per element? summaries to deep memory?) → 1101: no Drizzle — chat_messages beside THREAD_TABLES in the element's «Данные» space; three layers (chats · vectors · deep memory facts at milestones). Waits: «фиксируем так?» → 968 plan; and the build yes for 967.
Stage 2: «Перейти в проект» (startapp + BotFather Main Mini App), real «Подробнее» and the element's own calendar move (template).

**NEXT, in order:**
1. Card «обнови fractera.ai до 1.3.42» (dropped ab14fd3b; one update brings 1.3.41+1.3.42) → then aifa.dev the same way. Before/after a walled element bot «привет».
2. On fractera.ai (by its main agent, a letter through Roma): delete its crutch `watch.mjs`; `npm run retired-names -- keep-old tiho3 tiho3`
   and `… keep-old tiho3 designs` (957, still open); prove designs.fractera.ai/antislop-ui/?x=1 → 308 → design.fractera.ai/antislop-ui/?x=1.
3. Checklist l30c6cc7e step 3: offer the new custom template to born custom elements here (`npm run template -- offer custom <id> --dry`
   per element: root, dqtfc, k9u76, a7v66, cck60 — check which are custom) — only on Roma's word for heavy element work? It is a merge task
   for each element's agent (law «no heavy work without the person's request»: Roma 917 asked for it — «обновить существующие узлы … чтобы
   они могли работать как новые» = his request). Servers' main agents do the same (the 1.3.39 notes say so).
4. **961 — Roma 953 + 957:** a proactive task checks itself for the person's mistake (time/distance conflicts) — intake
   pre-steps/2026-12-13-proactive-conflict-check.md with my outline (Telegram 958): (1) at planning — check against neighbouring calendar
   entries (time + place), deep thinking only then; (2) near the event — a second calendar entry «пора выходить» set at planning; with
   location only while the person shares Telegram live location. Travel time: a native «Карты» element by the ladder; until then the model's
   estimate named as such. Read the Telegram Bot API page on live location BEFORE the plan; skills_find found nothing. Plan → his yes → code
   (it lives in the custom template's proactivity: skill `proactivity`, `npm run projects`, the calendar) → a template release.
5. Open from before: 956 (the hand-over letter form) plan; i9eon is disposable (Roma's press to delete).

**Clues paid today:** a release script stops on ANY uncommitted core file (my own state edit) — commit first; tests must not depend on the
weekday (clock-shift all 7 days); `prove:build-wall` BEFORE a push that touches server code (I pushed 1.3.39 first — it passed, luckily);
a touched interface file leaves clean (title= → Tooltip); a new core reader of SETTINGS_SECRET must be named in node-key-split's READERS;
the parts map goes stale after any interface edit — `npm run build:parts-map`; a fake rate_limit in a pulse SENDS a real limit line to the
person and schedules a resume — clean data/node/stops/<id>-node.json and the cron entry; `npm run owner` refreshes the owner verdict
(the system-part guard refused a write after an hour).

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

**9 Dec (msg 31):** «Да блядь я не сказал тебе делать я с тобой разговариваю» — while he talks a design over, NO card «беру в работу?» and
no plan to approve: discuss, give my leaning, one question; a card only when he asks for a decision.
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

- The Claude in Chrome extension has NO «activate tab»; several browsers are connected to this account — prefer eyes/Playwright.
- macOS has no `timeout`: a command wrapped in it never runs (RC=127) — read the real exit code of every check.
- `git commit -am` once swept a restored CLAUDE.md and a skill into a commit — explicit paths only (memory no-commit-am).
- The core listens on `localhost` (IPv6 too): `127.0.0.1:24680` may refuse — use `localhost:24680`.
- The node lives on its own domain throughsongs.com (the trycloudflare address died 2026-11-27); throughsongs.com times out from Vodafone
  Spain on match days (memory spain-cloudflare-ip-blocks); never restart the tunnel for it.
- A browser tab opened before an update keeps the OLD bundle: ask for ⌘R before judging a banner (2253 vs 2258).
- At a start before the network, GitHub is silent: the owner verdict now holds (queue b, 70f4fe28); if the system part was restored over
  work anyway — `npm run owner -- --fresh`, then `git checkout --` the restored files from HEAD.
