# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session — THE CURRENT ONE (2026-12-20 23:00 UTC: 993-4 locks done; 993-5 the router LIVE in «Рома 2» with fixes; a hard evening)

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma). MAXIMUM thinking. Voice typos: «Герон»/«геохром» = Геохрон, «экран» ↔ «кран». After every reset re-read Claire (`data/services/s1f03/reports/claire-report-ru.md`, `claire-friday-ru.md`, head+end of `claire-mrt-ru.md`).
**THE GOAL, Roma 3316 verbatim:** «мне нужна система которая позволит мне получить тот же самый визуальный опыт который у меня был раньше тот же самую силу размышления которые у меня было раньше на новом экономии токенов» — every step of 993 is measured by these three: the same look (the 30 superstructures), the same depth of thinking (the work still goes to the secretary/builder on their models), the new price.
**OUR TERMS ONLY (Roma 3283, furious):** маршрутизатор · строитель · секретарь · дело · Личный Штаб — never «тяжёлая сессия», «диспетчер», «печатает» (3307/3312: «какой печатает … я потратил три месяца на разработку интерфейса»). His tools are the 30 superstructures of `data/node/router-bench/chat-superstructures-ru.md` (3247) — EVERY change to an element's feed is checked against that list BEFORE it goes live (3314: «Я что сейчас буду вспоминать два года что у меня было и что ты сломал»). Never «выключил — работает как раньше» (3304: «Мне как раньше не надо 78 000 токенов … мне надо чтобы он работал быстро и дёшево»): fix forward, a switch-off only for minutes while fixing, said so.

**DONE today (commits on fork `workbench`):** 993-4 locks `8563db3fb` (check:packs: ceiling 5 120, ratchet, no history, bench receipt, restore from the release; summary `completed-steps/993-4.md`). 993-5: the router in the custom element's FACE as a UserPromptSubmit hook (`lib/agent-kit/route-hook.cjs`, `router-run.cjs`, `modes.routeHooks`, the bridge via the kit MASTER + `agent-kit:update` for all 13 copies) `a9534f207` `9191faf57` `fed2d4297`; core built 22:13 (rides 4222d7351 Opus high). Router v4 `ed40bf17e` (3289 project vs short answer, 3290 design → https://design.fractera.ai), 4 847 B, 32/32 + 15/15, probe `probe-3289.json` 10/10. Live fixes `0a122b962` `c36e8cb63`: the «🧠 thinking» draft (progress `render`, sendMessageDraft) per stage; a handed matter → the element's card `projects reply --open` «Передал в дело «…» — секретарь уже работает 👇»; live ladder top = Opus HIGH (review 15/15, 8 s); after a router reply: reminder-follow onReply + cardsDown. Plan `new-steps/993/993-5.md`.
**LIVE:** `data/services/kub97/router.json` {"on":true} (read per message, no restart). First live test 22:41 (before the fixes): «привет» by code 7.4 s / 3 830 tokens; a hand to the drawer; the face made 0 turns — but Roma saw silence, no widget, a blind follow-up, a dead «занят» line → «Это пиздец». The fixes are NOT yet seen live by him (3309 asked him to write to «Рома 2»).
**23:00–23:40 after a reset (staged, NOT committed until the prebuild is green; NOT live until a core build — ask Roma «Ухожу на сборку… можно?»):** hole (5) `matter-answer.cjs` (deny a talk-only save; Stop hold once, then code sends the words written BEFORE the hold) in bridge `runLaunch`, not walled; hole (4) `busy-line markTaken` from route-hook; «⚙️ Узел» on every node message (`nodeVoiced`, 3333) + «включён уже 60 минут»; 5-6 system lines' lifetime (`person-back.cjs` + telegram.cjs `personBack`, 3335/3339). Tests: matter-answer 7, node-voice 2, person-back 5, busy-line 6, build-lane 23; live Haiku probes OK. Roma 3341: after the build he resumes the test «Рома 2 + уголки и шурупы». Roma 3323–3325: doubt = a question with 📋/🛠/📄 (5-5) — his yes to the form awaited.
**21 Dec, 10:45 UTC — ONE card waits Roma: efe5de37 «Выполнить» = `logs/993-6-release-and-build.sh`** (custom v0.3.315 release with his gh key → pin → push workbench → the 986 files stashed «986 set aside for the 993-6 build» → the core build detached; his press is his yes to the build). Core commits today: 6cc2a0c85 (the hold reads a multi-line card), eaf26e03c (the router's hand = one HQ line, no card), 22c1e674f (the secretary's LEAN LAUNCH: `lib/agent-kit/secretary-launch.cjs` + `secretary.md` 3 081 B + bridge lean branch + matter-run fresh session; switch `data/services/<id>/secretary.json` {"on":true}, OFF until I write it; the hosting.test date bomb defused).
**After the build returns:** (1) `git tag` v0.3.315 on GitHub + the pin; (2) `git stash list` → pop «986 set aside»; (3) `npm run serve:status`; (4) `npm run template -- offer custom kub97` (its projects reply must carry the voiced message — the element's own code), its report → `taken`, deploy kub97, prove; (5) write `data/services/kub97/secretary.json` {"on":true}; (6) Roma tests in «Рома 2» (уголки, ящик, мастер); prove by `logs/matters-kub97.jsonl` (`fresh`, own tokens per call ≪ 90 k) and his feed (📋 Секретарь message, nothing deleted). Then 6-4 the bench + the lock (pack → lib/instructions/element-v2 under check:packs), 6-2 the envelope + «📍 Я здесь», then Geochron, then the final instruction (TODAY'S GOAL, Roma 3367). Plans: `new-steps/993/993-6.md`, `993-6-inventory.md`; checklist + concept: `data/node/secretary-bench/`.
**OPEN:** the skill «как использовать дизайн» for the secretary and the builder (3290); the 3 probe cases into cases.json → floor 35 + rerun; on for every custom element + born with it (5-4); the first message after a face start comes as the offline-wake text → passes to the face (parse reads only `<channel>`).
**WAITS ROMA:** skills monitor (3269: weekly, no model, calls/dead refs/overlaps → one card). Older: card 53b2964c; the moved line «↪️ … — перенесено» → «⏰ <title> — до <day>»; step 991 Geochron native; 990-4.
**Clues:** a foreground command ≥ ~90 s is refused — background + end the turn; a core build ONLY detached `node scripts/spawn-free.mjs scripts/serve.mjs rebuild` after his yes, prebuild RC=0 read first, the 986 files (`architect/geochron/`, `_list.generated.ts`, `service-port.i18n.ts`, `menu-icons.tsx`) stashed for it (`git stash push -u -- ':(literal)…'`, pop after); an agent-kit file is edited in `architect/kits/_agent-kit/core/…` then `npm run agent-kit:update -- <group>` for every group; every Telegram send line carries «639: остаётся/исчезает»; the word «block» needs `scripts/migrate-sections.map.json` allowed; several replies in one turn → only the last stays (edit, or a file) — a card is the last message; never edit router.md while a bench runs; push the core only to `workbench`.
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
