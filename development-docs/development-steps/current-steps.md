# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session — THE CURRENT ONE (2026-12-23 12:53 Canary: my own reset to leave the five hours to kub97's builder; Roma is awake, pressed the release at 12:43, last answered in the message of 12:53)

**WHERE THIS SESSION STANDS:** look at `pwd` first — an environment update moves the working folder between the core's root and the template's worktree `data/workshop/custom-993-10-11`. The core's commands by absolute paths (`npm --prefix <root> run …`, `git -C <root>`), the template's by `git -C <worktree>`.

**Bot:** @Fractera_build_mc47x_bot, chat 9296863226 (Roma). «Герон»/«геохром» = Геохрон, «кран» ↔ «экран». **OUR TERMS ONLY:** маршрутизатор · строитель · секретарь · дело · Личный Штаб; his matters
live in kub97 = «Рома 2». **HIS STANDING WORDS:** 3607 «Ты у меня не спрашивай что тебе начать а просто делай и показывай работу …»; 3829 «Ни один агент я должен простаивать ни минуты, период бесплатных токенов ограничен до 25 декабря …»; 3792 «… только на модели опус на режим усилия Макс до 25 декабря. Проверяй всегда …».

**⚠ THE SUBSCRIPTION:** 90 % of the five hours at 12:50 (reset 16:30), 24 % of the week. **It fills by ~3 % a minute when two of us work: kub97's builder goes first, I make few and small calls.** At the wall everybody stops till 16:30 or till he changes the account; AFTER A CHANGE NOBODY WAKES BY ITSELF until 1007 is live:
`npm run where`, then `node logs/1007/builder-again.mjs kub97` (its own door, no force), `npm run task -- s1f03 …` only with work for it.

**WHO WORKS NOW (23 Dec 12:53):** kub97's BUILDER — build my04onb2254b302b, Opus max, since 12:47: takes v0.3.328 on top of b51b8a7 (its supervision is over: no new tasks from the node's side, its report still comes). After its report («Take the custom template v0.3.328», the prebuild): `npm run template -- taken custom kub97 v0.3.328`, push the core to workbench, then
**ONE deploy only with Roma's «разверни»** (part 2 of the living artifact, «План», «Дела», the day theme ride in it). Its GitHub token (…L26b) ends 2026-12-24: a card with the secure form when no other card waits. s1f03 — part 1 of the day is LIVE; part 2 («what goes together») waits for his «дальше»; owes `describe:publish`.
**FROM THE CHANNEL, 3973 (12:07, a photo of a list of «Проекты»):** lists of hundreds — at most 10 cards at once, skeletons on every switch. Answered with facts: the pages of ten and the skeleton of an order exist; the server's cost is repaired (8f98ff92: 210 matters 0.75 → 0.22 s; «Дела» with 200 rows draws only those near the needle). NOT done: the next ten shows a spinner, not skeleton rows.

**⚡⚡ STEP 1006, «План» · «Дела» · «Карта дня», MINE** (`new-steps/1006-the-day-in-three-screens.md`; his 3955 «Да это то что нужно»). Branch **`w-1006-day`** in the worktree = main + `w-984-day`:
  1006-1 … 1006-4 DONE and PROVEN: 7d4bdd3a, 1ef95a83, de869f63, 5db1c2e2, 8f98ff92, fdca3b9e, **12ecb13b** (the rows of «Дела» are REUSED — a node put in or taken out under a
  finger made the browser recount the whole screen, cause `:root:has([data-tg-app])`: styles a frame on hundreds 23 → 1.1 ms, on a ×4 slower phone 70 → 2.8, probe `logs/1006/why-style.mjs`; the next ten of a
  list come under skeleton rows, his 3973 — `next-ten.mjs`), 952eb0b0 (the lesson in the template's skill). On the production build of 12ecb13b: `press.mjs` 17 of 17, `big-day.mjs`, no page errors; 53 guards and
  58 tests, the types 0. The bench: `S=/private/tmp/claude-501/s/605402425518/scratchpad` (the build command and the order of the probes — git, this file's version of 12:26).
  **1006-5 DONE: v0.3.328 is on GitHub (f3d49104) and pinned (a2c9c0d8e), his press 12:43.** Its CI is red on Windows only: `lib/maps/maps.test.mjs` left its database open (EBUSY at the clean-up, since v0.3.327) — fixed in the worktree, goes with v0.3.329.
  **1006-6 «Карта дня» — CODE WRITTEN, committed as WIP on `w-1006-day`, NOT PROVEN.** `lib/day/ways.mjs` (points and hours only go to Geochron's `/api/day` and `/api/road`; live 0.5 s — `logs/1006/ways-live.mjs`), `lib/day/thread.mjs` (the thread at this minute), 11 tests; the door `GET tg/api/day?…&ways=<zone>`; `useDayWays`;
  `map.client.tsx`, `thread.client.tsx`, `beside.client.tsx`, `ground.client.ts`; the page `/tg/geochron`; `leave` now reaches «План» and «Дела» too. The first look (scenes `map*` of `look.mjs`, `tall.mjs`): the thread, «+1», the two rows are right.
  **TO MEND, seen on the shots:** a) «26 мин до Дом», «до Аэропорт Южный» — a name is never bent: «{p}, {d} в пути» (`ui.i18n.ts` `map.to`); b) an agent's run of 08:30–11:40 hides under the road that is behind: put a thing beside the row that is `on`, else the first not behind, else the first (`thread.mjs` `spans`); c) «Выполнено» is tight in an opened stop — smaller words there.
  **THEN:** a production build (in `dev` the address `tg/api/maps/picture/[...path]` answers 404 — the map is seen only on a build), the scenes `map`, `map-way`, `map-evening`, `map-open`, `map-tomorrow`, `map-thirty`, a late and a thin day, no home, the engine away, «Выполнено» under a stop, «Дела» with its dotted «leave», the contrast of the orange and red words (`quiet.mjs`), the weight;
  `build:parts-map`, `widgets:ids`, `scripts/tree-manifest.mjs`, the skill's line, the lanes (also with the clock +3 days: `NODE_OPTIONS="--import <root>/scripts/clock-shift.mjs" SHIFT_DAYS=3`); one picture to Roma; v0.3.329 by a script like `logs/release-custom-0328.sh`. OWED to Geochron: its straight line (×1.3) differs from ours in «Дорога» (`straightMinutes`, measured on 262 roads) — give it our curve with part 2.
  The bench: `S=/private/tmp/claude-501/s/605402425518/scratchpad`; build — `NEXT_DIST_DIR=.next-probe NEXT_PUBLIC_SUPPORTED_LANGUAGES=ru,en ELEMENT_DIR=$PWD APP_DB_PATH=$S/build.db SERVICE_DATA_DIR=$S/build-data node node_modules/next/dist/bin/next build` (background, 100 s), after it `git checkout -- tsconfig.json`; `node logs/1006/seed.mjs <worktree> $S/el $S/day-data` →
  `EL=$S/el WHO=k9u76 node logs/1006/serve.mjs <worktree> $S/day-data start` (background; stop it by the pids of ports 25601, 25699) → `node logs/1006/look.mjs <out> <scene …>`; the frame measure (`frames.mjs /ru/tg/deeds`) always alone.
  The day's laws found on the way: the dots and counts are the person's OWN (no agent's work, no check of the code); a face asks its door only once the needle rests; the quiet words are `--tg-quiet` (6.6:1), never a share of the text's colour. The map is held for k9u76 — `release` it at the end of the cycle.
**STEP 1004, the day theme only:** 1004-1 is in the custom template's main (5fbb6035; all lanes green, 0 of 11 screens dark, yesterday's 8 of 9). OWED: 1004-2 — the native template, 1004-3 — the core (`components/shell/` is ONE source: the core's copy and both templates' become the same files, `shell-toggles` on `Tooltip`/`Popover`; `useTheme`, `ThemeInit`, `ThemeToggle` are gone).
**STEP 1007 — a renewed account wakes everybody** (`new-steps/1007-…md`, the cause and the shape are there; I told him in 3966 that I am repairing it): after 1006-4 or in a pause; rides in the core build 1.3.47.
**STEP 1008 — «Развернуть» inside Telegram** (`new-steps/1008-…md`, his file 3965): right after «План» and «Дела», told him so; 3967 agrees with the order.
Our old talk by date: `python3 logs/996/talk.py 2026-12-18T12:20 2026-12-18T15:30 1300`.
**STEP 1005 — for later, after 1006** (his 3955, answered in 3957): an element's reminder joins the one card «Уведомления от элементов: активных 5, последнее 14 секунд назад», and only the architect's elements speak in the core's chat. 1002 is closed.

**LIVE:** Fractera 1.3.46 on both mains (4531402e), the template v0.3.327 on GitHub (646f9607), the core build dbaae8458 (1.3.47) of 23 Dec 10:03. 1001: live proof on the next change of an account.
**HIS MORNING'S CHECKLIST (3893, his 3891):** every result to him is said as one of its lines done.
**NEXT AFTER THESE:**
a) **STEP 1003** (`new-steps/1003-…md`): points 1 and 2 built — the template 342de64f (in the clone's main), the core b88c6f973 (in main, live with the next core build, his «да» first). Point 3 (the question «Resume this conversation?») NOT BUILT.
b) **kub97 is LIVE on v0.3.326** with part 1 of the living artifact (3e95263); it TOOK v0.3.327 (035483c), not deployed: one deploy with part 2 of the living artifact, whose still waits for his «да» in kub97's own card («Строю так?»); the plan's lock is open until 25 Dec 21:45. NOT seen: his phone. Its own GitHub token (…L26b) ends 2026-12-24: a card with the secure form when no other card waits.
c) **3851, the finder — a still first** (22:51, verbatim): «Скажи когда происходит поиск например эйфелева башня, делаешь ли ты поиск только по карте или в том числе по нашему глубокой памяти … хочу быть точно уверенным что поиск неограничен только картой а будет возвращать нормальным максимально человеческие ответы: вообще это на Тенерифе эйфелева башню нету этой же тебе не Париж зато
  однажды ты рассказывал о том что твой ребёнок качался на аттракционе который очень напоминает эйфелеву башню и было это в Санта-Крузе про». My leaning: his places → what he told (the names of places in his matters; the element's own memory by meaning, a line with its date) → the map; the cabin asks the memory, never Geochron.
d) **RELEASES:** fractera.ai (1.3.45) and aifa.dev take 1.3.46 when he says; aifa.dev only by his word. The big release is **1.3.47** in RELEASE.json.
e) **Geochron's page IS LIVE** (91b812b): https://s1f03.throughsongs.com/ru; one 401 in a guest's console, not looked into. Not asked yet: may the 22 answers of the old search (`geochron_places`) be deleted — only by his yes.
f) **THE VOICE:** the core renames an iPhone's mp4 (`audio-name.mjs`), live; not tried from his phone. A refusal leaves a line in `logs/web4-out.log` («refused as a recording: …»).
**✗ LESSONS:** `Button` of the template is Base UI: no `asChild` — a link wears `buttonVariants()`. · A foreground command with a timeout ≥ 60 s or a wait loop is refused WHOLE: background, or a shorter one. · «npx shadcn add» writes `import { cn } from "cn"` and installs a package of that name: back to `@/lib/utils`, uninstall it. · While he is awake ONE heavy job here. · A blocked command runs NOTHING of itself. · In one turn only my LAST Telegram message stays. · A new file in the template: `build:parts-map`, `tree-manifest`, commit, then the lanes. · The Pult's page never takes markup from a string. · I NEVER send an element's words into his chat (3855).

**B. THE MAIL (3645, 3647)** — no element «Почта»: Claude's own Gmail connector (support.claude.com/en/articles/10166901), off until connected, a clock's cheap run reads, sending only by his press. To change: `lib/agent-kit/secretary-launch.cjs:59`; `disableClaudeAiConnectors: true` for every other agent of the account. Asked in 3648: his main Gmail or a separate one.
**C.** **997** — his thought, a talk: START NOTHING. **11-6** (photo and PDF) — his live check. Not told him yet: «Product design» is only for custom elements since the build of 17:25; the Mini App of «Рома 2» opens with half the weight, 873 → 445 KB; ✗ in 3799 I told him his choice «максимум» in a matter reaches the builder — true only from v0.3.326.
**986** is parked: the branch `parked-986` — `architect/geochron/`, its registry entry, icon, i18n go with Geochron's activation, never unseen. The streets come from SliceOSM — settled before a release to others (BACKLOG). Not drawn: Arabic, Hebrew, Thai, Hindi letters. He has not said yet whether the map draws inside Telegram on his phone (WebGL).
**876 NOT TOUCHED YET** (his «Да» stands): 876-1 writes the store's **v1.8** — each item of `orders` gains `type`, `requires` (its `calls`), `latest { tag, commit, sha256, bytes, at, notes }`; `archive` takes an optional `tag`; the merge without history: a commit of the kept base tree, ours over it, theirs over it, `git merge` in a temporary worktree. The store's half — a letter to fractera.ai's agent.
**LIVE BUT NOT YET SEEN ON HIS OWN WORDS** (kub97, the core of 17:25): `watch-live.mjs`; a secretary run with no `projects brief`/`chat load` (item 8), a time ahead → «set by code» (item 7), the question in the matter's chat, the listeners (item 11, `new-steps/993/993-10.md`). The summaries 11-4, 11-5 are written when seen.
**Defects of ours, queue (a wider door of a guard is Roma's word — propose):** `check:boundary-hook` run in the main root is red on 11 samples because the plan lock answers first for the sample element: run it in a worktree; the guard of 946 reads a letter's prose in a heredoc as a wait loop. The panel's «Изоляция» says «Нет» on a server with the wall (`lib/node-state/measure.ts` knows only a container) — with 1.3.47. A session that hung after a build's return takes no task: `close`, a few seconds, `offer`/`task` again.
**WHERE I WORK:** the core's root, branch `main`; worktrees `core-signin` (free), `core-1345` (free), `custom-993-10-11` (branches `w-984-day`, `w-1004-day-only`). Files of `WEB4-ITEMS/**` are closed to me by any tool.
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
