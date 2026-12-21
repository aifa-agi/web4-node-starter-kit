# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session — THE CURRENT ONE (2026-12-21 22:20 UTC: phase 1 live; the alarm fixed live (993-14); Roma tests)

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma). MAXIMUM thinking. Voice typos: «Герон»/«геохром» = Геохрон, «экран» ↔ «кран».
**TODAY'S GOAL, Roma 3367:** secretary ✅ (3415 «идеально») → Geochron TOMORROW MORNING (3411) → the final instruction later.
**OUR TERMS ONLY:** маршрутизатор · строитель · секретарь · дело · Личный Штаб. Feed changes are checked against
`data/node/router-bench/chat-superstructures-ru.md` and `data/node/secretary-bench/interactive-tools-ru.md`.

**Done today (all committed, core pushed to workbench):** 993-7 (38dcd185c, pressed card leaves the feed; press-time delete needs a CORE
BUILD); 993-8 (b9eb819a7, the secretary's soul — live only after a CORE BUILD; Roma's build card 58d1e9ab cancelled 15:27, ask again
with Geochron's build); 993-9 «Новое место» (v0.3.318, map = stub point until Geochron's door «место»); 993-9 live test FAILED → fixed
live 23c7aca0f (secretary step 5 «where and when» on the quoted words only; router: a question about a matter = matter).
**993-10 phase 1 (Roma 3499 «Хорошо это мы утвердили»; checklist `new-steps/993/993-10.md`, phase 2 = `993-11.md`):** core af29c0c7e
(router `place` + `displeased`, bench 38/38 + 15/15, route-hook `--attrs=<json>`); custom v0.3.319 released on his press (tag
80cc538, pin 0ac28960a), kub97 took it by its BUILDER (21dccc9 — the face may no longer change code), taken b81de18a1, deployed
21:57:06 (serve:status: 21dccc9, health 200). His feed test invited (3516). Notes appear in `data/services/kub97/matters/attrs/`,
raises in `…/matters/raises.jsonl`. Deferred to the MORNING core build: items 7, 8, 9, 11 (the chat entrance has no router yet).
**🔴 THE ALARM, Roma 3513 (verbatim in git 8a… — the letter of 21:58):** «Личный Штаб … вообще не понимает ничего о том мире … наш элемент
мёртв в рамках архитектуры Fractera он зомби … как нам оживить … инструкция выросла максимум на 5% а все остальное … навыках. И … внутри
проекта … видео для Instagram … действовать в рамках архитектуры». MEASURED (10 questions `logs/993-alarm-knowledge/questions.json`,
scored 0–10 by its rubric): the face 89/100 (state «Report to you» 21:58 — need, native, a2a card, i2i, ask-person --secret, skills_find);
the secretary (Haiku, soul+pack, harness `logs/993-9-place-probe/run.mjs q-<id>`) 44/100 (video → «CapCut», natives confabulated, skills
«нет ответа»); the router 24/100 (`ask-router.mjs`: i2i = «image-to-image», Lagrix «не знаю», skills from GitHub — and it speaks as the HQ).
Sent 3516; Roma 3520 «возвращаемся к основной работе» → 993-14 (plan `new-steps/993/993-14.md`) DONE live, 451adf058: the
router's desk «face» (bench 49/49 + 15/15, Sonnet alone whole; +3.6%, ceiling 5376 with his words); the secretary — video/drawing →
`need`, never an outside app; beyond the talk — its skill read first (+4.6%; probe 44 → ~70 with the soul, ~66 without — harness:
RUNS_DIR outside git + SKILLS_FROM, `logs/993-9-place-probe/run.mjs`). Told him 3523 (+ invited to re-ask the architecture question).
**Roma's live test 22:14 (3524): «Отработало хорошо»** — message 179, «the place question «мебельная мастерская», read by the router · «когда?»
asked». 🔴 His red flag → plan `993-15.md` (the place question as its own second message; answered → a confirmation without buttons) —
WAITS his word («ещё дам тебе это действия для будущего шага»); told him 3525.
MORNING: the secretary ≥ 80 — a «situation → skill» map in the room step 5 frees (993-10 item 9), re-measure. Also planned (3519):
993-12 (one whole answer about model costs, the router + OpenAI + raises in `npm run tokens`), 993-13 (`projects -- overview`).
**ALSO WAITS ROMA:** the Mini App LAZY LOADING «да» (3468): kub97 /ru/tg — 25 chunks ≈ 580 KB gzip on EVERY screen; plan: each screen by
next/dynamic, target ≥ 2× lighter; the template's `.claude/modes/build*.md` lock rides that release (3474 promised).
**NEXT (in order):** his «да» to 3516 → the revival (router desk, secretary line, re-measure) → his feed test → MORNING: Geochron + the
core build (993-7, 993-8, 993-10 items 7–9, 11) → phase 2 (his screenshots, mocks) → the new secretary ON for every custom element.
**Clues:** a foreground command ≥ ~90 s or a sleep loop is refused — background + end the turn; a `&` background gives no notification —
use run_in_background; never `cd` into WEB4-ITEMS (kub97 logs: `logs/svc-kub97-err.log`); a template release needs his gh key in a
«Выполнить» card (`--run "bash logs/<script>.sh"`); every release's prebuild regenerates the tree snapshot — commit it, dry again;
push the core only to `workbench`; mocks: `scratchpad/mkmock*.py` from kub97's live `/ru/tg/settings` (they vanish on reboot).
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
