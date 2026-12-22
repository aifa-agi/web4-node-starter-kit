# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session — THE CURRENT ONE (2026-12-22 11:03 UTC/Canary: v0.3.322 LIVE and proven on Roma's own question; v0.3.323 in checks)

**Bot:** @Fractera_build_mc47x_bot, chat 9296863226 (Roma). «Герон»/«геохром» = Геохрон, «экран» ↔ «кран». **OUR TERMS ONLY:**
маршрутизатор · строитель · секретарь · дело · Личный Штаб; his matters live in kub97 = «Рома 2». I run on Opus 5.6 since 10:52.
**His order of the list, 3528 (verbatim):** «…следующее после неё задача будет оживление по три чата внутри проекта всех инструментов
осуще ствующего в Telegram … После этого закроем те проблемы которые пришли выше после этого у нас с тобой по плану активация Геохрон
+ емаил дублирование сообщений. Поехали». Night order 3571: all builds of the list allowed.
**22 Dec, his words:** 3582 «у нас модель автоматически подключаются на максимально современную или … хард кодом … 5.5?» → aliases (Measured);
card 9f8a576d «Да переключайся и переключи рома 2» → done; 3586 «Итак что у нас в плане ?» → 3587; **3589 maps inside Geochron BEFORE its
activation** → 3590 yes, step **996** (its plan holds the words; no code before the section's mock; maps after the mocks unless he says).

**1. v0.3.322 — RELEASED 09:40 (his press), LIVE on kub97 10:55** (29bdd8c, builtAt 10:55:14, taken 510657d). **Proven on his own
question 11:00** (voice about the tap): the router → the matter in 17 s, the bubble «✨ думает…», the answer in 20 s on claude-sonnet-5-6
with the real keyboard «📄 В артефакты · ⬇️ Haiku · ⬆️ Opus» — screenshots `logs/993-11-1/live-110000-thinking.png`, `live-110018-keys.png`,
sent 3591–3593. **Not yet live:** 993-15 (a purchase → the place question as its own message → its press edits it), 11-3 (the build card on
a real build), 11-2's act words «читает…» (the core's part, d00bbe754 serves the core → they come with a core build).
**11:03 he wrote FROM the Projects chat** (via miniapp, verbatim: «Обнови мне Artifact я хочу чтобы в нём был чеклист в котором я в
магазине выберу несколько типов кранов мне же надо их согласовать с мастером? Хотелось бы где-то хранить фотографии и описание
согласен?») → the secretary updated the artifact (47 s), its key «📄 В артефакты» opens it, and said honestly the ticks are only drawn —
offered the builder (his «да» there = the real build card of 11-3).
**Core defect found by his 11:03 run, fixed 715af64d8 (live at once — the hook runs from the core's files):** the Stop hook of
matter-answer.cjs wanted the literal `npm run projects --`; the secretary writes `npm run -s projects -- reply` → its sent card was held as
unsent (permission cecb6d, I denied with the way; no duplicate went out), and `npm run -s chat -- save` would have passed the refusal. One
rule `lib/agent-kit/npm-command.cjs` (also chat-keep). Core prebuild RUNNING since 11:08 (`logs/993-11-1/core-prebuild.log`, read RC).
**2. WAITS ROMA — card 13a3ce34 (`again`):** a photo to @roma_2_840a_bot about the tap (11-6's live check, checklist l27d02ffc step 2).
The watcher `logs/993-11-1/watch-live.mjs` runs in the background (log `watch-photo2.log`, ends only on a photo; pictures `live-<time>-*.png`). His photo →
is it in the matter's chat (`/ru/tg/api/chat?chat=mxrfznot60536553`, a file part) → a real screenshot to him → `ask-person -- done
13a3ce34` → close 11-1 (summary, plan deleted; 993-15 stays open in it).
**3. v0.3.323 — the workshop main `data/workshop/fractera-custom-item-starter` = 888369b:** 993-13 (projects overview, live matters
first), 993-10 items 7–8 (a time ahead by code; the matter in the run's task), the words of quiet/state in his language (3cac290,
237ce02), 995 (lazy screens, no shell kit in /tg), the Windows CI (3b4d812), **888369b: his words before the bubble** (the live defect of
1). **Types OK (0 errors) and the dry run GREEN 11:03** (`logs/995-lazy/types-v323.log`, `release-v323-dry3.log`). The card is QUEUED —
**3707a43c**, shown by itself when 13a3ce34 closes; its script `logs/995-release-v323.sh` is fixed by sha256 — never edit it now. My own run of a release is REFUSED (his gh key) — never around it. Then on kub97: `template offer custom
kub97` → its builder → `template taken custom kub97 v0.3.323` → `node scripts/deploy-elements.mjs kub97` → live: `node logs/995-lazy/
measure.mjs 24692 /ru/tg /ru` (before: 25 scripts, 873 KB; /tg no shell-kit, /ru keeps it), his words before the bubble (watch-live.mjs on
his next question), `node logs/993-13/overview-live.cjs kub97` (8 = 2 · 1 · 4 · 1), a real secretary run with no `projects brief`/`chat
load` in its journal (item 8), his phrase with a time ahead → «set by code» (item 7, his test). **4. The mocks 11-4…11-6, one message each** (texts `logs/993-11-mock2/messages.md`, pictures beside it; plans `993-11-4/5/6.md`): the
code only after his «да» to each. **5.** 996 maps in Geochron (the section's mock → code), its activation, 994 mail fallback (his word).
**Waiting, not mine to push:** a core build (11-2's act words; ask him — the uncommitted `architect/geochron` section 986 is NOT mine and
would ride in); the native template 45f942a (Windows CI) rides its next release; its foreign `use-route-parameters/SKILL.md` left.
**Clues:** ≥ ~90 s → run_in_background, the node BLOCKS `sleep` — end the turn, the notification wakes you; `cd` into a workshop only in a
subshell `( cd … )`; `date` before any time; macOS has no `timeout`; the 993-9 harness (`logs/993-9-place-probe`, `logs/993-10-8`) runs
the REAL lean secretary on Haiku; leftovers: DB spaces `probe-9124`, `zzzz-none`.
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
