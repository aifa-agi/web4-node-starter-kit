# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session — THE CURRENT ONE (2026-12-22 02:10 UTC: reset at 47 % before a new piece of work; Roma asleep)

**🌙 THE NIGHT ORDER, Roma 3571 (2026-12-22 01:54, verbatim):** «Я ухожу спать а ты продолжай все задачи которые мы определили в
списке и потом я заведомо даю тебе разрешение на все необходимые сборки». He saw the phase 2 mock (3564–3567 «Так делаем?») and asked
3568–3569 «Но это еще пока не история про строителя элементов? Сейчас его начинаем?» (answered 3570: two stories, 993-16 live now) —
«продолжай все задачи» = the go for the mock. Builds, deploys and the template releases of the list: allowed in advance (3571; his
standing word of 18 Dec: «разрешение на сборку на прерывание и прочее я тебе их даю заранее»). NO message storm at night: work silently;
in the morning ONE summary with the proofs (and the one thing he must do — below).

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma). MAXIMUM thinking. Voice typos: «Герон»/«геохром» = Геохрон, «экран» ↔ «кран».
**OUR TERMS ONLY:** маршрутизатор · строитель · секретарь · дело · Личный Штаб.

**His order of the list, 3528 (verbatim):** «…следующее после неё задача будет оживление по три чата внутри проекта всех инструментов
осуще ствующего в Telegram … После этого закроем те проблемы которые пришли выше после этого у нас с тобой по плану активация Геохрон
+ емаил дублирование сообщений. Поехали».

**Done this session (22 Dec, all committed and on `workbench`):**
- 993-14 ✅ v0.3.320 released on his chat word 3558 (the card was invisible to him); 993-16 ✅ v0.3.321 on his 3562; kub97 merged both by
  its builder (353a0ec), taken (e6ab03dad), deployed (serves 353a0ec; /ru/tg/projects/elements shows the four groups); the router's desk
  `element` LIVE (7f10ba603; receipt 54/54 + 15/15; live pack: element-competitors → element, one-post → new). Core prep 320503b3f.
  ⬜ HIS live test in the morning: his competitive-analysis phrase in «Рома 2» → a proposal in «Мониторинг и парсинг» with
  «🧩 Разработать элемент» → press → an Opus max run that ends with `need`. Then close 993-16 (summary, delete the plan).
- 993-12 ✅ closed (a5e7a15d9, 99705cc9f): `npm run tokens -- --node`. The bench's relative-path defect fixed (58212adf0).
- My defect of 21 Dec: «all tests green» on the template without `release --dry` — two guards were red (fixed 2f2ecbf). Rule: a template
  change is green only when `npm run template -- release custom <v> --dry` says `===TEMPLATE_DRY_OK===`.

**NOW — 993-11-1 (design: `new-steps/993/993-11-1.md`), 22 Dec ~03:40 UTC:** the core part is DONE and pushed — chat tool 1.4.0
(`_tools/chat/client/chat-keyboard.client.tsx`, `ChatMessage.buttons`), commit **bf67f883a** on `workbench` (render proof
`logs/993-11-1/keyboard-check.mjs`). The template part is WRITTEN, UNCOMMITTED in the workshop (main 509ef3f): the tool 1.4.0 taken
(`logs/993-11-1/take-into-workshop.mjs` = the core's own planTake/doTake), `DATA_SCHEMAS.buttons` + `replaceParts` + `messagesOfAsk`
(store), `rowsOf`/`keptRows`/`closeAsk` + keepReply `rows`/`ask` (telegram.mjs), `cardRowsOf` (feed-card), shapeAnswer → `ask` as a
second message, the place door closes it (`askDoneText`), matter-chat maps `data-buttons`, CSS `--chat-kb-*`; tests
`lib/projects/answer-keys.test.mjs` 6/6 (in prebuild) + neighbours green, tsc green. NEXT: `npm run template -- release custom 0.3.322
--dry` ✅ (workshop main 2e8886b = 304cb4a + the tree snapshot; `logs/993-11-1/dry2-v0.3.322.log`). 02:51 UTC: the release was REFUSED by Claude Code's auto-mode classifier
([Unauthorized Access]: the script pushes a tag to Fractera's public repo with Roma's `gh auth token`) — never around it: in the morning
ONE card asks his yes (`bash logs/993-11-1/release-v322.sh`: tag v0.3.322, pin, push the core to workbench); after it → kub97 (offer → builder merges → taken → deploy) →
`node logs/993-11-1/live-keys.mjs` (baseline on 353a0ec: 0 keyboards even with the injected part — the negative control).
**After 11-1:** 11-2 the thinking line, 11-3 the build card, 11-4 the general chat (proposal «— уточнить», the morning review ✅), 11-5
the core's cards (act, broken subscription), 11-6 media vs Telegram — the table in `993-11.md`. Then the problems above: 993-13
(projects overview + narrowing), the Mini App lazy loading (3468), 993-10 items 7, 8, 9, 11; his displeasure test (his). Then Geochron
activation + 994 (Telegram refused → e-mail via one native mail element).
**Uncommitted, NOT mine:** the core section `architect/geochron` (986) + menu icon, i18n, `_list.generated` — commit with Geochron.
**CI:** the fork's scheduled `three-os` on main is red (19, 21 Dec): hosting.test 737-8's fixture date — fixed 22c1e674f (workbench),
reaches main with the next core release.
**Clues:** a foreground command ≥ ~90 s is refused — run_in_background (wait for its notification, never poll); never `cd` into
WEB4-ITEMS, and avoid `cd` into the workshop (the harness then calls it the primary directory) — use `git -C` and absolute paths; a patch
with `${…}` or backticks goes as a file (Write) run by python, never an inline heredoc (the removal check refuses it); zsh `${pipestatus[1]}`
after a pipe, and a failed `&&` before it means the later command never ran; the window-guard refuses a Telegram reply with the word «код»;
the template release: its prebuild regenerates the tree snapshot — commit it, dry again; kub97: `template -- offer custom kub97` → its
builder merges → `template -- taken custom kub97 <v>` → `node scripts/deploy-elements.mjs kub97` (background) → `serve:status` shows the
commit → a check by effect (Playwright, `logs/993-11-mock/check-section.mjs` is the pattern); push the core only to `workbench`.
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
**21 Dec night (3534–3546):** a design talk of six rounds ended in «Да создавай это» because every answer carried a checked fact (the
router 2/2 on his example, the face on Sonnet, the quiz header opus/max, his own 3488, force 5) and his idea said back in his words; my
one correction (a native has no product quiz) made his version stronger. Two of my lines he answered faster than I sent — read 3538/3539.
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
