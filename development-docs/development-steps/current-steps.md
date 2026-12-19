# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session (2026-12-19 17:50 UTC: step 989 approved and 989-1 coded; Geochron part 2 live; the secretary block with Geochron; context 53 % → reset)

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma, the owner). MAXIMUM thinking. Voice typos: «Морея» = Marey, «геохром» = Геохрон, «кран» = экран, «Калор/Care» = Claire. **THE LAW OF THIS TALK (2255):** in a design talk I start nothing unless his words name the act; a numbered say-back; stills first, a film only after his «да» (2701). **🔴 After every reset (2375):** re-read Claire: `data/services/s1f03/reports/claire-report-ru.md`, `claire-friday-ru.md`, the head and the end of `claire-mrt-ru.md`. Never ask about tokens (2845). The node runs on his work account since his /login 16:4x (memory claude-second-account-rule: already named once, never again).

**WHO IS WHO:** «Геохрон» = s1f03 (native, port 24698, https://s1f03.throughsongs.com/ru; HE leads it; no Telegram bot; no git remote in its folder). «Личный Штаб» = the projects of every custom element; «Рома 2» = kub97 (bot t.me/roma_2_840a_bot), the template's test bench — the bench of step 989.

**🔴🔴🔴 21:00–21:05 Roma (2996–2998), a DESIGN TALK — the build and the push are HELD:** «прежде чем я одобрю выгрузку на GitHub и сборку … перечислил здесь в чате … все возможные действия пользователя связанные с взаимодействием с проектами и Геохрон»; 2997 «где и какие из этих событий пересекаются с искусственным интеллектом … могут ли они в будущем переквалифицированы в функции … все ли … получили навыки и описания?»; 2998 Haiku/Sonnet/Opus/Opus max by group, «переключение между моделями потеряет кэш … я пока не понимаю сможем ли мы остаться полностью на хайку должны к этому стремиться». Answered 3000–3001 (44 actions in A–Д with ✅/🟡/⛔, 6 axes of combinations, AI vs functions, skills, models). **FOUND (my 989 gaps):** G1 — a MATTER's nudge is sent by the element itself (template `lib/projects/clock.mjs`, a button per file; the core gets `ownBot:false`, Roma 2109) → my core follow (989-5) and «Выполнено» (989-6) cover only plain Cron reminders, NOT matter nudges (Claire's 15:30 case); G2 — the core notice is `{from, kind, text}`: no matter id, no entry id → «Выполнено»/«Отложить»/«Понятно» never reach the matter (914 re-checks bring it back; 967 snooze makes a separate core reminder). **My proposal (his answer pending):** the template half in 989 (matter nudge: «Выполнено» → `projects step … done`, follow, «Отложить» → `next --at`; the clock sends entry+matter ids, the core returns them to an element door), the element skill gets the rules, THEN one core build + one template release. Card 1ddaf66f (build) is STALE — told him not to answer it. **21:14 Roma 3002:** «вся наша конструкции должна работать только через чат элемента Личный Штаб. Любая попытка начать диалог с ядром отработает кнопкой на переадресацию … это сделано верно?» → answered 3003: yes in shape (his 1531, the sample 1618), NOT in the law — step 974 (`pre-steps/2026-12-15-974-…`): no rule in CLAUDE.md §4, no `npm run hq`, the button opens the HQ chat, not the matter; proposed to do 974 with 989 in one build.

**IN FLIGHT:**
1. **Step 989 — who speaks + the overdue reminder that follows the talk** (approved «Да,в работу» 2968; plan `new-steps/989/989-main.md` + `989-1…8.md`, 54146f382). **989-1 CODE COMMITTED 8b81c889f:** `lib/agent-kit/voices.cjs` (🗂 Личный Штаб / 🗂 Секретарь by the task, 🛠 Строитель, 📁 <matter>, ⏰ Напоминание, ⚙️ Узел), `voice.cjs` (SYNC PreToolUse on `mcp__plugin_telegram_telegram__reply`, `updatedInput` + `permissionDecision: allow`, bold first line, full MarkdownV2 escape, > 3500 plain), `voice.test.mjs` 10/10 incl. the negative, `modes.voiceHooks` (args: root element mode [matter]; not for the main agent), the master bridge `kits/_agent-kit/core/server/bridge.cjs` + all 13 kit copies (`npm run agent-kit:update -- <group>` each: [item] auth build cache config data embeddings graph market memory storage stripe vectors), the walled relay name `voice` (`hook-relay-run.cjs`, arg «work+matter»). Its test checklist went to Roma (2969); **its live proof waits: a core build (ask him «Ухожу на сборку, 10–20 минут — можно?») + kub97's session restart.** **NEVER a core build while Geochron works** — it stops every agent.
   **989-2 CODE COMMITTED 634af3aa1** (pushed to workbench): in an element's own chat the draft is one bold line «✨ <who> <what>…» (the HQ speaks with its last reply's voice — `data/node/progress/voice-<el>.json` written by voice.cjs; «смотрит на день» the first 4 s of a work turn); the third arg is the session KIND (build|work|messenger), `work` = the draft alone; matter runs get none (no channel, 968); `npm run test:voices` 19/19 (draft-voice 9 with the negative). Live proof with 989-1 after the build.
   **989-4 FOUND BUILT by 893-9** (`toOwnBot` + `notices.setMsg`; journal proof: kub97 reminders 17–19 Dec `sent:1, own:1`); no CLAUDE.md edit — the main chat keeps the duplicate, §4 stays true. **989-5 CODE COMMITTED 10c249d5c** (workbench): `lib/agent-kit/reminder-follow.cjs` — every 2nd reply of an element's agent: a silent new copy (the storyboard card «⏰ HH:MM · …» + bold «❗️ Срок прошёл <tg-time r>») first, then the old deleted; 12 h; kept in the NOTICES STORE (copy body + `moveMsg`), no `reminders/open.json` (law §3); `notice.ts` own copy = the card; `npm run test:voices` 26/26. **989-6 CODE COMMITTED 09d6412e0** (workbench): «✅ Выполнено» = web_app → the CORE's one-purpose page `?el=<id>&view=done` (like 898-5 view=claude, locked by the element's own bot; NO template page/release needed), HMAC link keyed by its bot token, `notices.seen(…{done})` + editMessageText «✅ Выполнено в HH:MM · на N минут позже», no button; no line to the agent (law §6); `npm run test:reminders` 12/12. **Next action: the ONE core build of 989** (ask «Ухожу на сборку, 10–20 минут — можно?» as a card, only when Geochron is idle) → the bench on kub97 (989-1 voice line, 989-2 ✨ draft, 989-5 follow, 989-6 tap) → then 989-3 (the chat store keeps the sender) rides a custom template release (989-7, the only template part left), 989-8 the landing.
2. **Geochron: the secretary block DEPLOYED 20:40 (element builtAt 20:40:50) and checked live by window shots (`scratchpad/sec-live2.mjs`; element shots taller than the window restart its scene): 1440 and 390 run the whole story, one copy always, no errors/overflow; stills `logs/eyes/988-sec-live-{3-1440,17s-1440,31s-390}.png` sent to Roma (2987–2990). Its block was DONE 2ddfbe2 (18:20; 40 PASS, prebuild RC=0, stills `geochron-landing/sec-proof/`), I compared moments 3@1440 and 7@390 with the mock — match; deploy started 20:40 (`deploy-elements.mjs s1f03`, log `scratchpad/deploy-s1f03-sec.log`) → live check LOCALLY (port 24698; the domain is blocked tonight) → stills to Roma.** **20:40 Roma «Почему у меня больше не работает пульт?»** — the LaLiga block: 104.21.32.1/104.21.16.1 connect-timeout, `--resolve …:104.16.230.132` → 200 in 0.34 s; answered (2985), offered a later fallback for the Pult button (not ordered). The trycloudflare address is dead (no name). Earlier: its secretary turn was CUT by the old account's 5-hour limit at 18:10; Roma did /login (another account, 7 d at 97 % at 18:14) and said «go» → I queued «Продолжай с того же места» at 18:16 (`npm run task -- s1f03`). Part 2 DONE 9b80be5 (17:32), **deployed by me 17:39** (`node scripts/deploy-elements.mjs s1f03`, .next-a, 206 s) and **checked live by my own script** (after walking the page: 19 React Flow nodes — 14 in B7 — 0 draggable, no «перетаск», B8 8 links, finale 2, no console errors, no overflow at 390; stills `logs/eyes/988-p2-live-{b1,flow,b8,fin}-1440.png`) → sent 2971–2975. The public domain timed out from here (curl 000 for architect and s1f03; `serve:status`: tunnel process online, address silent) — LaLiga Cloudflare blocks on match days (memory), told him; never restart the tunnel. Push to fractera-geochron waits his look (986 G8) + its GitHub page. **The secretary task given ~17:44** (`npm run task -- s1f03`: SPEC §2.9, the mock `geochron-landing/secretary.ru.html`, stills `part2-shots/988-p2-sec-{1…8}-{1440,390}`, the film only for timing; the sender is a bold first line «🗂 Секретарь»). **On its «done»:** compare with the references, deploy, live check (walk the page first — islands mount on scroll), stills to Roma; then the core build for 989 (his yes).
3. **His decisions today, verbatim in Telegram:** 2931 (the lined-paper card «Например», the clock outside Telegram), 2937–2939 (bold red → bold works, NO text colour for bots, the red is ❗️), 2942/2947 (the reminder follows the talk; «предыдущее напоминание всегда удаляется, чтобы в ленте … оставалось только одно последнее»; the storyboard: purple light, the yellow blueprint callout left, 5 s, +15/+30, the orange held «Выполнено»), 2949 «Вроде правильно в работу», 2958 «Мне кажется это прекрасно» + email («интеграция с почтой … в стартовом наборе нашего сервера … в ближайшем будущем, но не сегодня» → BACKLOG e36a61b51), 2962–2963 (the sender standard; «Личный Штаб и Секретарь в зависимости от задачи»), 2966 (the ✨ line «это надо сделать»; the film blurred in Telegram → the site draws live code), 2968 «Да,в работу».
4. **OPEN with him:** which card is last when the agent's reply has its own card (my pick: the reminder last, the agent's card right above — in 989-5 as a one-line switch); the secretary TZ: messages to people always after Claire's tap (my pick).

**NEXT after 989:** REMIND Roma of the voicing button (his 3004 → BACKLOG «🔊 Озвучить», 3333d3d53: a native «Озвучивание», ElevenLabs; no button before it answers) and 974 (the HQ redirect law); the Mini App «План»/«Дела» TALK, the projects' data (road TZ §12–13, a template release), Geochron's doors check/place (the secretary's replan after «Выполнено» needs «check»), email (backlog).

**🔴 20:58 UTC: the 986 C3 files are in `git stash` («986-C3 prepared … pop right after it», stash@{0}) — set aside so the 989 core build does not carry them; `git stash pop` RIGHT AFTER the build (or at once if Roma says no to the build). The build card 1ddaf66f waits his answer; the prebuild ran on the stashed tree.** **Core step 986, C3 — PREPARED, UNCOMMITTED ON PURPOSE (never commit or discard by accident):** the section folder `architect/geochron/`, the menu icon file (+Route) and the service-port words (+geochron) wait for Geochron's TAG and the final run (plan `new-steps/986/986-main.md`; the run's order is in commit c99b4a7e0's letter).
**Clues:** «mock/» = `data/main-agent/proactivity-brief/mock/` (fonts, `sec-shoot.mjs <times>` [W=390], `sec-film.mjs [width]` — 880 frames take 7 min: always background; md-pdf, leg-maps) · a foreground Bash ≥ ~70 s is refused: background, END the turn · absolute paths · `WEB4-ITEMS` closed · Playwright `channel: 'chrome'` · a shell command that names an interface file trips the shadcn-skills hook even for a doc — write docs through the Write tool · one card per asker (`ask-person -- list`) · zsh eats backticks in double quotes · limits: `npm run where` · commit by `--pathspec-from-file` lists (the 986 folder stays out).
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
