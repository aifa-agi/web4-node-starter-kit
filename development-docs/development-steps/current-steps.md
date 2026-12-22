# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session — THE CURRENT ONE (2026-12-22 10:58 UTC/Canary: on Opus 5.6; kub97 deploying v0.3.322; v0.3.323 dry green)

**🌙 THE NIGHT ORDER, Roma 3571 (2026-12-22 01:54, verbatim):** «Я ухожу спать а ты продолжай все задачи которые мы определили в
списке и потом я заведомо даю тебе разрешение на все необходимые сборки». NO message storm at night: the summary + ONE card (09642d10)
went at 03:15 — NOTHING to Telegram until he answers; then ONE summary of the night (drafted: `logs/993-11-mock2/night-summary.md`),
the card stays the last message.

**Bot:** @Fractera_build_mc47x_bot, chat 9296863226 (Roma). «Герон»/«геохром» = Геохрон, «экран» ↔ «кран». **OUR TERMS ONLY:**
маршрутизатор · строитель · секретарь · дело · Личный Штаб; his matters live in kub97 = «Рома 2».
**His order of the list, 3528 (verbatim):** «…следующее после неё задача будет оживление по три чата внутри проекта всех инструментов
осуще ствующего в Telegram … После этого закроем те проблемы которые пришли выше после этого у нас с тобой по плану активация Геохрон
+ емаил дублирование сообщений. Поехали».

**Before the reset (22 Dec night), all committed; the core's commits on `workbench`:**
- 993-11-1…3 + 993-15 (core bf67f883a, a200425a0, d61a8c6fe, 591c6cf17; template 304cb4a, 9530bbd, f443e6c); dry v0.3.322 green.
- **993-13** core **d9c07e6bc** (live on kub97 now; details in its plan) · **993-10 item 8** core **49f4709e7** + **2392949f4** (the
  core's whole prebuild failed at check-packs.test since 993-16 — fixed) · **993-10 item 7** core **9a8c403eb** (known limit: ONE next
  slot per matter — a second named time replaces the first). Their template halves are on w-993-13 (below).
- **The template part of all lives in the worktree `data/workshop/custom-993-13`, branch `w-993-13` = 3b4d812** (cfae0a2 993-13 ·
  fec2e2f item 8 · 96280d7 item 7 · 1a8ce4d «block» → «insert» (the words guard) · **3cac290 + 237ce02 the defects below · 5d4b2e4 step
  995 · 3b4d812 the Windows CI**). node_modules there is now a REAL copy (APFS clone: Turbopack refuses the link). Prebuild GREEN on 237ce02 (RC=0, 71 OK); on
  5d4b2e4 GREEN (`logs/995-lazy/prebuild-995.log`, RC=0, 71 OK + the shell-kit test). `next build` there: TypeScript green (30.7 s). `check:types` (the template's
  own script) still shows 8 errors, ALL in the untouched `widget-static-hello-agentic/hello-typewriter.client.tsx` (CSS module typing).
  Merged into the workshop main 09:42 (below).
- **Step 995 — the Mini App's lazy loading (Roma 3467; his list 3528), plan `new-steps/995-the-mini-app-loads-only-the-open-screen.md`,
  done on w-993-13 (5d4b2e4):** the shell kit's script (342 KB, a React of its own, for a header the Mini App hides) skipped on /tg
  addresses; the matter, the artifact, Geo, keys, GitHub, deploy, domain through their own `lazy.client.tsx` — the entry of every screen
  1442 → 1154 KB raw, 425 → 337 KB gzip. `next/dynamic` in a SERVER file split nothing (measured, reverted). Live plane after the
  release: `node logs/995-lazy/measure.mjs 24692 /ru/tg /ru` (kub97 before: 25 scripts, 873 KB, `before-kub97.txt`); /ru keeps shell-kit.
- **Defects fixed (seen on kub97's «Дом»):** 3cac290 — «Не напоминать» with no words wrote English «quiet: …» on a Russian row; 237ce02
  — `projects state` with no words wrote «state: <state>»; both now in the person's language, old lines mapped on the row (next.test 9/9).
- **CI was red, found 22 Dec 04:50 (`gh run list`):** custom three-os red since ≥17 Dec on windows-latest — `choices.test` ran `node
  --import <C:\…stub>` (ERR_UNSUPPORTED_ESM_URL_SCHEME) → `pathToFileURL(stub).href` in it and one-card.test, 3b4d812 (rides v0.3.323);
  native red since 10 Dec — `public-face.test` matched `\n` on a CRLF checkout → `\r?\n`, workshop main **45f942a** (rides its next
  release; a CRLF sample: old false, new true). The core's red (a certificate fixture near the real clock) is fixed on workbench already.
  The native workshop holds a FOREIGN uncommitted `use-route-parameters/SKILL.md` (15 Dec, +3 lines on artifacts/[id]) — not mine, left.
- **Mocks 11-4…11-6 made, NOT sent:** `logs/993-11-mock2/mock-{d-proposal,e1-morning-open,e2-morning-closed,f-subscription,g-media}.png`
  (kub97's real screens, every non-GET cut); plans `new-steps/993/993-11-4.md`, `-5.md`, `-6.md`. My pick: no general chat in the Mini App.

**🔁 THE MODEL SWITCH, DONE 10:53 (Roma, card 9f8a576d closed: «Да переключайся и переключи рома 2»):** me — Opus 5.6 on binary 2.1.355
(started 10:52:15); kub97's face — a new process 10:51:45 on 2.1.354, `sonnet` medium (Sonnet 5.6 by the changelog; its first answer not
seen yet). Opus for kub97's face only on his word.
**His question 3586 (10:53) «Итак что у нас в плане ?»** — answered 3587 with the four-point plan below (screenshots → v0.3.323 card →
mocks one at a time → Geochron, mail fallback). **3589 (10:58):** maps inside Geochron BEFORE its activation, a new Geochron release with
the landing section updated — «согласен?» → 3590 yes; step **996** (plan, no code; waits: maps ahead of the mocks or after them).
**🟢 RELEASED 22 Dec 09:40 — Roma pressed 09642d10:** tag custom v0.3.322 = f443e6c on GitHub, pin **655768c83** in the core (on
workbench). Night summary sent (Telegram 3578). The release run with his key is his press only — my own run is REFUSED by the
auto-mode classifier (his `gh auth token` pushing to Fractera's public repo), never around it.
1. **kub97's builder merged v0.3.322 09:47 — 29bdd8c** (29 of 32 as is, PARTS.json rebuilt), recorded **510657d**. **DEPLOYED 10:55
   (RC=0, builtAt 10:55:14).** Code proof `live-keys.mjs`: one injected keyboard drawn (3 keys, own paths, 42 px, the bubble's width, no
   console error), the untouched page none. **WAITS ROMA — card 13a3ce34 (checklist l27d02ffc step 2, 11:00):** he writes @roma_2_840a_bot
   about the tap + a photo; the watcher `logs/993-11-1/watch-live.mjs` (background since 11:00, 45 min, log watch-live.log) pictures the real
   bubble / answer with keys / photo into `logs/993-11-1/live-<time>-*.png` → person-done: check his message and photo in the matter chat,
   send him the REAL screenshots, `ask-person -- done 13a3ce34`, close 11-1…11-3 (11-2's act words «читает…» wait the core build).
2. **DONE 09:50:** the workshop main = **3350ff6** (3b4d812 + the regenerated tree snapshot), the worktree removed, w-993-13 deleted;
   **dry v0.3.323 GREEN** (`logs/995-lazy/release-v323-dry2.log`: «every guard is green»). The release script `logs/995-release-v323.sh`
   (syntax ok) waits for its card: `ask-person … --run "bash logs/995-release-v323.sh" --check tag:custom:v0.3.323` — sent only AFTER the
   v0.3.322 screenshots, one card at a time.
3. Live proofs, then the summaries: `node logs/993-13/overview-live.cjs kub97` from kub97's own folder code (8 = 2 · 1 · 4 · 1 at 03:40);
   item 8 — a real secretary run on kub97 calls no `projects brief`/`chat load` (its session journal); item 7 — Roma's phrase with a time
   ahead → `===PROJECTS_NEXT=== … set by code` (his test).
**Core part of 11-2 is NOT live** until a core build: the core serves d00bbe754 (21 Dec 10:13); the uncommitted Geochron section
(`architect/geochron`, 986, NOT mine, + menu icon, i18n, `_list.generated`) would ride into any build — ask Roma before a core build.

**NEXT:** after his answer to the release card (and the rollout above) — the mocks to him ONE at a time, each with its one question:
D (a proposal on top of Projects; «общего чата в Mini App не делаю — он и есть Telegram»), then E1+E2, then F, then G (G's live check is
his own act, checklist l27d02ffc step 2) — the four texts ready in `logs/993-11-mock2/messages.md`. Code of 11-4…11-6 only after his «да» to each. The lazy loading is BUILT (995, above) — say it to
him in one line with the numbers when v0.3.323 is offered. Then his displeasure test (his), Geochron activation + 994. Item 9 of 993-10
waits item 11.
**Clues:** a foreground command ≥ ~90 s is refused — run_in_background, and the node BLOCKS `sleep`: end the turn, the notification wakes
you; a `cd` in a compound command may move the session's cwd into the worktree — subshells `( cd … )` only; zsh never splits words
(`P="node x.mjs"; $P add` silently runs nothing — use a function); the Mac's clock is the person's (WET = UTC+0): `date` before any time
estimate; the 993-9 harness (`logs/993-9-place-probe`, copy in `logs/993-10-8`) runs the REAL lean secretary on Haiku with fake commands
(RUNS_DIR outside git); the take into the workshop: `node logs/993-11-1/take-into-workshop.mjs fractera-custom-item-starter chat`;
leftovers: empty DB spaces `probe-9124`, `zzzz-none` in the data element.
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
