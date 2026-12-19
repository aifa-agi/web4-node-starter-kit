# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session (2026-12-19 16:35 UTC: landing part 2 handed to Geochron; the secretary section stills sent; context 56 % → reset)

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma, the owner). MAXIMUM thinking (he granted +20 % on planning, 2910). Voice typos: «Морея» = Marey, «Уилкинс» = Wickens, «геохром» = Геохрон, «кран» = экран, «Тиграна» = экраны. **THE LAW OF THIS TALK (2255):** in a design talk I start nothing unless his words name the act; a numbered say-back; stills first, a film only after his «да» (2701). **🔴 After every reset (2375):** re-read Claire: `data/services/s1f03/reports/claire-report-ru.md`, `claire-friday-ru.md`, the head and the end of `claire-mrt-ru.md`. Never ask about tokens (2845).

**WHO IS WHO:** «Геохрон» = s1f03 (native, port 24698; HE leads it; no Telegram bot; its doors «check»/«place» NOT built — card «Its own doors: none»). «Личный Штаб» = the projects of a custom element; on this node «Рома 2» = kub97 (bot t.me/roma_2_840a_bot), the template's test bench.

**DECIDED today (his words, verbatim in the docs):** 2868 the tabbed drawers «абсолютно правильные»; 2891 the canvas FROZEN («оставлю только их раскрытие и выделения также нажатие кнопки добавления»); 2898 every event keeps its first plan + a dated change log + «изменено» (road TZ §13); 2905 «Хорошо. Дальше»; 2910 «чтобы она работала под капотом и максимум показывала где мы сейчас находимся»; 2913 «Клэр … всю свою жизнь будет общаться только с личным штабом» → the SECRETARY = the HQ's agent, Geochron its calendar under the hood. My picks stated, not objected: the duration slider recomputes the day at once (2897/2906); the finale «Геохрон приходит в каждом узле Fractera» + «Установить Fractera» / «Открытый исходный код» (2901).

**IN FLIGHT:**
1. **Geochron part 2 DONE 17:32 — 9b80be5** (substeps 20b9775, 5dc80b9, fefb56e, a1adf1e, 8019570, 9b80be5; P2 25 PASS, full 218 PASS, engine 13 PASS, negative caught; its stills `geochron-landing/part2-proof/p2-*.png`; NO git remote in s1f03 → push waits 986 G8 + the GitHub page). **DEPLOY STARTED ~17:40** (`node scripts/deploy-elements.mjs s1f03`, background) → then my live check + screenshots to Roma, then the secretary task (SPEC §2.9 with the bold voice line). Earlier: (cut by the 5-hour limit 16:45 after substeps 1–4; restarted on opus + the continue task 16:5x on the fresh account) — task given ~16:12 (`npm run task -- s1f03`; text kept in the SPEC's spirit: `git pull --rebase` first; plan 988-p2 substeps 1–7; proof §2.7; report «done» + hash + stills). The SPEC: `data/services/s1f03/geochron-landing/SPEC.md` → «Part 2» §2.1–§2.8; references `part2-mock/` (geo-flow + p2-wickens.mjs) and `part2-shots/` (52 stills). **On its «done»:** compare its stills with `part2-shots/`, deploy (`POST /api/node/deploy {ids:["s1f03"]}`), live check (eyes: `.react-flow__node.draggable` = 0, no «перетаск», B8's 8 links + the finale's 2, a real-mouse walk incl. the slider's live recompute), screenshots to Roma. Silent > 1 h → `npm run state -- s1f03` (never stay quiet, 2805).
2. **The secretary TZ** `geochron-landing/secretary.ru.md` + `geochron-secretary-tz.pdf` SENT 2916–2917. OPEN question to him: messages to people always after Claire's tap (my pick) or small delays sent by the secretary itself? Telegram fact (primary source core.telegram.org/bots): «Bots can't start conversations with users».
3. **The secretary SECTION of the landing** — mock `geochron-landing/secretary.ru.html` = his 2947 storyboard (his «Вроде правильно в работу» 2949): Claire plans Barcelona with the secretary → 15:30 the reminder lit purple + a yellow blueprint callout LEFT (the phone shrinks, 5 s to read) → +15 a new reminder at the bottom, the old DELETED, only its time lit purple → +30 → «Выполнено» orange, held 2 s (finger + fill bar) → the secretary replans (options → «Отменить» → three sends). Clock at the phone's TOP LEFT (640,150); the live line is Telegram's relative date (Bot API 9.5 `date_time` `r`, updated live by the client; bold works 2940, bots have NO text colour → the red is ❗️); H2 «Просроченное дело не утонет в переписке» (my pick, said); `T.total` 44 s; stills `mock/sec-shoot.mjs <times>` sent 2950–2956. His «Мне кажется это прекрасно» 2958 = the «да» → **the film** `mock/sec-film.mjs [width]` → `geochron-landing/secretary-film.mp4` + `logs/eyes/988-sec-film-sheet.png` SENT 2960–2961 (44 s, 880 frames, capture 7 min → always in the background). 390 stills done (on a narrow screen the clock fades while the callout text is up). **SPEC §2.9 REWRITTEN for the new story** + `part2-shots/988-p2-sec-{1…8}-{1440,390}` replaced → on Geochron's part-2 «done»: review + deploy part 2, then `npm run task -- s1f03` «build SPEC §2.9 BSec» (quote his 2947/2958).
4. **His 2942 — the overdue reminder FOLLOWS the conversation** (design talk, start nothing): the 15:30 reminder unpressed, Claire plans Barcelona with the agent; every 1–2 agent replies the bot deletes the old reminder card and re-sends it at the bottom with «❗️ Срок прошёл 16 минут назад» + «Выполнено», until pressed. My say-back 2946: exists — 915-10 `cardsDown` (lib/agent-kit/progress.cjs: moves only THIS turn's cards) and Telegram's live date; to solve — the reminder must live in the HQ's own chat (today element reminders surface in the core's main chat), one store message with moving Telegram copies (the button carries the reminder id), two bottom cards need an order, «Выполнено» model-free → secretary → Geochron's check door (not built). My picks: every 2nd agent reply, silent copies, nothing while she is silent. **OPEN question to him:** which card is last when the agent's reply has its own card — my pick the reminder last, the agent's card right above.
5. **His 2958 + my answer 2959:** email → `development-docs/BACKLOG.md` (e36a61b51: a native «Почта» in every server's starter set, near future, not today). What next, my pick: (1) the film → part 2 review/deploy → the secretary block by Geochron; (2) the reminder that follows the talk NOW — a core step (agent kit `cardsDown` for an open reminder across turns + one store message + silent copies) + a custom template release; the decision inside: the HQ's reminders come into its OWN chat, not my main chat; waits his «в работу»; (3) React Flow = the main road, starting with the projects' data (durations, first plan, change log), else the live diagram is a mock again.
6. **Step 989 APPROVED — «Да,в работу» (2968, 17:23)** and unfolded (54146f382): `new-steps/989/989-main.md` + `989-1…8.md` (voices + hook → the thinking draft with the voice → the store's sender (template) → reminders into the element's own chat → the follow → «Выполнено» by a **web_app** button → release → the landing). His 2962/2963/2966 behind it. **989-1 CODE COMMITTED 8b81c889f** (voices.cjs, voice.cjs, voice.test.mjs 10/10 incl. the negative, modes.voiceHooks, the master bridge + 13 kit copies, the walled relay name `voice`); its checklist sent 2969; **live proof pending**: a core build (his yes first) + kub97's session restart. Was: show Roma its test checklist (in 989-1.md), then `lib/agent-kit/voices.cjs` + `voice.cjs` (PreToolUse `updatedInput` on `mcp__plugin_telegram_telegram__reply`) + `voice.test.mjs` + `modes.voiceHooks` + the master bridge. The live proof needs kub97's session restarted with the new hooks — never restart the terminal server while Geochron works.

**NEXT after these:** the Mini App «План»/«Дела» TALK (durations, «Сегодня» + calendar, changed events highlighted, the road alarm `road-1-390`), then the projects' data (§12–13, a template release), Geochron's doors check/place, the secretary skill (order in secretary.ru.md §12).

**Core step 986, C3 — PREPARED, UNCOMMITTED ON PURPOSE (never commit or discard by accident):** `app/[lang]/(architectLayer)/architect/geochron/`, `components/workspace/menu-icons.tsx` (+Route), `components/services/service-port.i18n.ts` (+geochron) wait for Geochron's TAG and the final run (plan `new-steps/986/986-main.md`; the run's order is in commit c99b4a7e0's letter).
**Clues:** «mock/» = `data/main-agent/proactivity-brief/mock/` (fonts, sec-shoot, md-pdf, leg-maps; `part2-mock/` holds only copies for Geochron) · a foreground Bash ≥ ~70 s is refused: background, END the turn · absolute paths · `WEB4-ITEMS` closed · Playwright `channel: 'chrome'` · the landing scrolls smoothly: `scrollTo({behavior:'instant'})` before any mouse click · shooter `mock/p2-wickens.mjs` modes: road [tue], slider, b7, b8, stills only4, drawer, dur, src, flow; fonts in `mock/fonts/` · leg maps `mock/leg-maps.mjs` (ONLY, NOBADGE, W, H, PADX, PADB, STRAIGHT=A,B) · PDF of a TZ: `mock/md-pdf.mjs <in.md> <out.pdf>` · one card per asker (`ask-person -- list`; kub97's b18ecbc0 is not mine) · zsh eats backticks in double quotes · limits: `npm run where`.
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

- **The official Telegram plugin 0.0.7 drops every button press except its own `perm:` ones** (`~/.claude/plugins/cache/claude-plugins-official/telegram/0.0.7/server.ts:738`), and while an element's session runs only the plugin reads that bot (the kit's `telegram.cjs` `idleTick` yields): an element's button during a live session must be `web_app` or `url`, never a callback. Send/edit/delete from the node work alongside.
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
