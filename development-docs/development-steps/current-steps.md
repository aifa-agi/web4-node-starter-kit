# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session — THE CURRENT ONE (2026-12-21 14:25 UTC: the lean secretary is LIVE in «Рома 2»; v0.3.316 waits Roma's «Выполнить»)

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma). MAXIMUM thinking. Voice typos: «Герон»/«геохром» = Геохрон, «экран» ↔ «кран».
**THE GOAL, Roma 3316:** «тот же самый визуальный опыт … ту же самую силу размышления … на новом экономии токенов». **TODAY'S GOAL, Roma 3367:**
«аккуратно провести рефакторинг секретаря? Потом активировать Гоохрон и дальше окончательно переписать инструкцию?. Эта цель сегодняшнего дня.»
**OUR TERMS ONLY:** маршрутизатор · строитель · секретарь · дело · Личный Штаб. Every change to an element's feed is checked against the 30
superstructures (`data/node/router-bench/chat-superstructures-ru.md`) and the checklist `data/node/secretary-bench/interactive-tools-ru.md` —
I lost the card's buttons once today (Roma 3399), never again.

**LIVE now (proven):** core d00bbe754 + later lib commits (hooks, no build). The lean secretary (`lib/agent-kit/secretary-launch.cjs`,
`secretary.md` 3 081 B, switch `data/services/kub97/secretary.json` ON): Roma's live test 14:06 — the message «📋 Секретарь · …», ~13 k tokens
a call instead of 90–100 k, $0.0045 vs $0.02 (logs/matters-kub97.jsonl `fresh`). Fixes after it (a8cabfcc4, live without a build): real line
breaks (matter-answer pre `updatedInput`), the secretary's 🧠 draft (`drawStep`), the router's hand line deleted after the answer
(`route-hook rememberHandLine` → `dropHandLines`). Template v0.3.315 taken by kub97 (9e0b712), kub97 deployed 10:19:59.
**HALF DONE:** custom v0.3.316 (workshop: otherRungs + feedButtons — row 1 «💬 В Проекты» · «📄 В артефакты», row 2 the two other models
⬆️/⬇️; rungOf takes Haiku; neutral re-ask «🔁 Ответь заново моделью {m}…»; tests green, builder.test's 2 reds are OLD). RELEASED 14:40 (tag v0.3.316, pin 8a3fb7b26), kub97 TOOK it (7a46080, e0d13fbc0) and is LIVE (builtAt 14:43:39) — Roma TESTED it 18:55: «На тесте рома 2 было все идеально» (3415). 993-6 v0.3.316 DONE.
**993-7 (Roma 3403, 38dcd185c):** a pressed card leaves the Telegram feed at once (claim → deleteMessage, never moved down; again → sent anew;
close → delete, edit only for a checklist's last card or > 48 h). CLI done/again + cardsDown live now; the press-time delete needs a CORE BUILD —
card 58d1e9ab CANCELLED by Roma 15:27 — no build now; 993-7 + 993-8 ride the next core build he asks for (Geochron's, likely).
**993-8 (Roma 3411, b9eb819a7):** «Душу строителя оставь … у личного штаба тоже должна быть душа … чтобы инструкции не раздавались. После
этого … с утра Геохрон». Done: the lean secretary's run file = element soul (modes.elementSoul, 4.3 KB) + pack — live after the next core
build (the bridge caches secretary-launch.cjs); check:packs `texts` locks 8 start texts (bytes + history-line ratchets, 7 negatives).
NOT yet: the template's `.claude/modes/build*.md` (52 KB, the builder's biggest text) — its lock rides the next custom template release.
TOMORROW MORNING: Geochron integration.
**993-9 «Новое место» (plan `new-steps/993/993-9.md`; Roma 3426, 3440, 3447, 3452) — BUILT, dry release v0.3.317 GREEN, waits his «да»:**
core 2f261aa3c/ccb403095/158e7d3e0 (secretary pack + element instruction + proactivity: ask, never assume; locks raised with his words;
geochron skill «Where places come from»; release-template: a Mini App screen only from its set). Workshop 4de1bad · 476653e · 311e4ad:
tg_my_places/tg_place_asks, `projects reply --place-ask`, rows −3…−1 above the feed, window `tg/place/<ask>?via=here|map|no` in the
Mini App set (TgHead, TgGroup, TgRow, map stub as streets), «Ваши места рядом» ≤ 2 km first (usePlace, no duplicate). Mocks sent 3449–3455.
Then (3456, 3458, 3461) two containers (TgDock pinned, extracted from matter-chat), «Поиск по моим местам» on top, 2 km → 10 km on scroll
(geo.mjs FAR_SAVED_M, findSaved), the confirm screen `&pick=<id>`. **Roma 3465 «Давай это делать» = GO.** v0.3.317 RELEASED (f30583702), kub97 took (e86ae8d), deployed 20:29 — the window `/tg/place/<id>` answered 500
(useSearchParams without Suspense; caught by me, told 3475). FIX d2da3ff + 2983464, proven on a real build (200, client draws); v0.3.318 dry GREEN,
card «Выполнить» = `bash logs/993-9-release-v318.sh` → then offer kub97, taken, deploy, curl the window 200, THEN invite Roma's test. NEXT: card «Выполнить» = `bash logs/993-9-release-v317.sh` → tag+pin → `template -- offer custom kub97` → taken → push →
deploy kub97 → his live test («купил уголки»). The face's ask-person card on «Рома 2» is NOT needed.
**NEXT STEP after the v0.3.317 release (Roma 3467, offered 3468, waits his yes): the Mini App's lazy loading.** Measured 21.12 20:02 on
kub97 `/ru/tg`: server 0.017 s; 25 script chunks ≈ 580 KB gzip (~1.9 MB raw) on EVERY screen; ONE chunk (0e-_7.4m98r2j, 297 KB raw)
holds every screen's client code (agent, artifact, choice, deploy, domain, file, geo, github, keys, matter-chat, model, search); the
biggest (08pm8_s2lc7fa, 591 KB raw) not identified yet. Fix: each screen's client code by `next/dynamic` / its own entry; before → after.
**Place — I was WRONG at 18:57 (Roma 3420 caught it):** the custom template has it since 917/918 — the Mini App's LocationManager track
(`tg_places`, `lib/projects/places.mjs`, mode press|open, default press), events placed by time (±3 h), «Отметить место», near-reminders.
Missing for 6-2: the lean secretary knows no `--place`; no named «мои места» + «Добавить в твои места?». Asked 3421: mode «open» by default? OLD next-lines below (wait its report → `template taken custom kub97 v0.3.316`, push core, deploy kub97
(POST /api/node/deploy {"ids":["kub97"]}; its landing screen #review is already live since 20.12 — Roma's «без лендинга» holds), ask him to test
(the buttons, the draft, no «\\n», the hand line gone).
**NEXT (993-6 plan `new-steps/993/993-6.md`):** 6-4 the bench + the lock (pack → lib/instructions/element-v2 under check:packs); 6-2 the event
envelope + «📍 Я здесь» in the Mini App (the plugin drops chat locations); then 6-5 switch ON for every custom element (the switch at birth);
then Geochron; then the final instruction. Waits Roma: 5-5 doubt-as-a-question form; the limit line / «компьютер включился» lifetimes.
**Clues:** a foreground command ≥ ~90 s is refused — background; never `cd` into WEB4-ITEMS (a later relative path is denied); probing claude
with an element's launch inside its folder is refused by the permission check — prove by the ledger; a core build only by his press
(detached `scripts/spawn-free.mjs scripts/serve.mjs rebuild`, the 986 files stashed first, popped after); the word «block» only in "double
quotes"; a template release on this node needs his gh key in a «Выполнить» card; push the core only to `workbench`.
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

- Google Maps share links (2026-12-21, Roma's two samples; never store his home): `maps.app.goo.gl/…` → ONE 302; a pin → `maps.google.com/?q=<lat>,<lon>`;
  a business card → `?q=<name, address>&ftid=…` with NO coordinates (the page draws them by script — scraping Google is against its terms).
  OSM Nominatim `search?q=Leroy+Merlin+Adeje&format=jsonv2` found it (shop/doityourself, point, address); its policy (operations.osmfoundation.org):
  ≤ 1 req/s, an identifying User-Agent, attribution, cache results. Roma's place flow (3426): a QUESTION, buttons «📍 Да, я ещё здесь» ·
  «🗺 Уже уехал, пришлю метку» · «Не запоминать» (all web_app); the named place beats the track (he may write from a gas station).

- **The official Telegram plugin 0.0.7 drops every button press except its own `perm:` ones** (`~/.claude/plugins/cache/claude-plugins-official/telegram/0.0.7/server.ts:738`), and while an element's session runs only the plugin reads that bot (the kit's `telegram.cjs` `idleTick` yields): an element's button during a live session must be `web_app` or `url`, never a callback. Send/edit/delete from the node work alongside.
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
