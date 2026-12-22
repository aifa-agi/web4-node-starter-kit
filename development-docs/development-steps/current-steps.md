# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session — THE CURRENT ONE (2026-12-22 03:10 UTC: 11-1…11-3 written; the release waits Roma's press; Roma asleep)

**🌙 THE NIGHT ORDER, Roma 3571 (2026-12-22 01:54, verbatim):** «Я ухожу спать а ты продолжай все задачи которые мы определили в
списке и потом я заведомо даю тебе разрешение на все необходимые сборки». He saw the phase 2 mock (3564–3567 «Так делаем?»); «продолжай
все задачи» = the go for the mock. NO message storm at night: the summary + ONE card were sent at ~03:15 (below) — nothing more until
he answers.

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma). MAXIMUM thinking. Voice typos: «Герон»/«геохром» = Геохрон, «экран» ↔ «кран».
**OUR TERMS ONLY:** маршрутизатор · строитель · секретарь · дело · Личный Штаб. On this node his matters live in kub97 = «Рома 2».

**His order of the list, 3528 (verbatim):** «…следующее после неё задача будет оживление по три чата внутри проекта всех инструментов
осуще ствующего в Telegram … После этого закроем те проблемы которые пришли выше после этого у нас с тобой по плану активация Геохрон
+ емаил дублирование сообщений. Поехали».

**Done tonight (22 Dec), all committed; the core on `workbench`:**
- **993-11-1** (`new-steps/993/993-11-1.md`) + **993-15**: core chat tool 1.4.0 **bf67f883a** (keyboard under the bubble); template
  **304cb4a** — `data-buttons` kept (`rowsOf`/`cardRowsOf`/`keptRows`), the place question its OWN message, closed by the place door
  into «✅ Добавил «…» в ваши места на карте» / «Хорошо, «…» не запоминаю» (`closeAsk`, Telegram editMessageText + store `replaceParts`).
- **993-11-2** (`993-11-2.md`): core **a200425a0** (the run's act hook `progress.cjs … run <lane>`, `status().running.act`, 13 kit copies by
  agent-kit:update) + **d61a8c6fe** (tool 1.5.0 `thinking`, shimmer vendored); template **9530bbd** (`runNow`, `tg/api/chat?run=1`,
  `matter-run.client.ts`: «🗂 Личный Штаб · ✨ читает…» every 3 s while visible, the run's end reloads the talk).
- **993-11-3** (`993-11-3.md`): core **591c6cf17** (tool 1.6.0 `card`, `components/ui/progress.tsx`); template **f443e6c** (buildCardOf
  `.card`, store `card` part, `partsOf`, editBuildCard moves the stored copy, matter-chat draws it and re-reads every 10 s while a build works).
- Workshop main = **f443e6c**, `npm run template -- release custom v0.3.322 --dry` → **TEMPLATE_DRY_OK** (`logs/993-11-1/dry5-v0.3.322.log`).

**WAITS ROMA — the release card 09642d10** (sent 03:15 after the summary, Telegram 3575; `--run "bash logs/993-11-1-release-v322.sh"`
— a card runs only `logs/<file>.sh` directly under logs — `--check tag:custom:v0.3.322`):
my own run was REFUSED by the auto-mode classifier at 02:51 ([Unauthorized Access]: his `gh auth token` pushing a tag to Fractera's
public repo) — never around it. His «Выполнить» runs it (tag, pin, push the core to workbench) and the card closes when the tag is on
GitHub; then: `npm run template -- offer custom kub97` → its builder merges (read `tail -1 logs/builds-kub97.jsonl`) → `npm run template --
taken custom kub97 v0.3.322` → `node scripts/deploy-elements.mjs kub97` (background) → `serve:status` shows the commit → `node
logs/993-11-1/live-keys.mjs` (baseline on 353a0ec: 0 keyboards even with the injected part — must become 3 keys, same width) + eyes on a
live matter run (the bubble) and a build (the card), 390 px → close 11-1…11-3 (summaries in completed-steps, plans deleted).
**Core part of 11-2 is NOT live** until a core restart/build: the core serves d00bbe754 (21 Dec 10:13); the uncommitted Geochron section
(`architect/geochron`, 986, NOT mine, + menu icon, i18n, `_list.generated`) would ride into any build — ask Roma before a core build.
Without it the bubble says «✨ думает…» (no `act`).

**IN WORK: 993-13** (plan `new-steps/993/993-13.md`: live matters first — an ORDER, not a wall). **Core DONE, committed and on
workbench: d9c07e6bc** (threads.cjs asks the states, a closed one stays only when clearly nearer OR holding a word no live one holds;
route-hook candidates carry state/next) — live at once; on kub97 the line carries states, 46–145 ms. **Template: worktree
`data/workshop/custom-993-13`, branch `w-993-13` = cfae0a2** (overview.mjs + test, find live-first via `nodesOf`, `projects overview
[--json]`, skill lines, test:projects 16/16 green); the workshop's main stays clean at f443e6c for Roma's v0.3.322 press; after v0.3.322
is on GitHub: merge w-993-13 into main, `release custom v0.3.323 --dry`, then the worktree is removed (`git worktree remove`).
**Proofs (for completed-steps/993-13.md):** live probe `logs/993-13/narrow-probe*.log` — set 1: closed twin at the hook 7→0, router
8→0, right live 8/8, «one» 1→7, past 6/6 (v1 lost 2 → v2 rule); PROOF set 2 (never tuned): router 6→1 (c12 clearly nearer by meaning,
marked closed), no live lost, past 6/6; states query p50 38–39 ms. Overview on kub97 (`logs/993-13/overview-live.cjs`): 8 = open 2 ·
waiting 1 · done 4 · cancelled 1, equal to the raw query; 752 ms. Leftovers: empty DB spaces `probe-9124`, `zzzz-none` in the data element.
**993-10 item 8 DONE:** core 49f4709e7 (secretary.md 4217/4225 B, matter.md 3439/3453 B: «the matter comes in the task
(`⟦matter now⟧`); none — read») + 2392949f4 (check-packs.test took router's ceiling 5120 as a constant — the core's WHOLE prebuild
failed there since 993-16; now from locks.json) — both on workbench; template fec2e2f on w-993-13 (`lib/matters/matter-now.mjs`,
runMatter appends the block). Probe `logs/993-10-8/results.jsonl`: reads 3/3 → 0/3, same acts/answers, −19…−28 % $, up to −30 % time.
**993-10 item 7 DONE (code):** core 9a8c403eb (route-hook `timeOf`: a time AHEAD → attrs { at: this machine's clock, wall }), template
96280d7 (`projects hand` sets the next time by code via the shared `nextAt`, the executor's task says so). Known limit: ONE next slot
per matter — a second named time replaces the first (the secretary did the same); several times = planned steps, ask Roma. Live proof
after v0.3.323 on kub97. **w-993-13 now = 96280d7** (993-13 + items 8, 7); prebuild rerun → `logs/993-13/prebuild-worktree-2.log`.
**NEXT while he sleeps (silently, no Telegram):** the mocks → mocks for 11-4 (the general chat: proposals, the morning review ✅), 11-5 (the core's cards:
act, broken subscription), 11-6 (media) — 390 px from real markup, sent only after his answer to the release card (one card at a time).
Then the Mini App lazy loading (3468), his displeasure test (his), Geochron activation + 994.
**Clues:** a foreground command ≥ ~90 s is refused — run_in_background; never `cd` into WEB4-ITEMS or the workshop (subshell `( cd … )`
is fine); zsh never splits words (`for f in $(…)` breaks — loop over a glob); a JSON file re-serialized may reformat it whole — check its
indent first (`components/ui/parts.json` is indent 1); the take into the workshop: `node logs/993-11-1/take-into-workshop.mjs
fractera-custom-item-starter chat` (the core's planTake/doTake); render checks of the tool: `logs/993-11-1/keyboard-entry.tsx` → esbuild →
`keyboard-check.mjs`; the release's prebuild regenerates the tree snapshot when files are added — commit it, dry again.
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
