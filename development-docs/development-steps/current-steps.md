# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session (2026-12-15 01:45 UTC, by me for myself; the window was 53 %, reset at the end of step B4 by the law)

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma, the owner). Claude account changed again ~01:30 UTC (re-login after the
limit). Roma 1246 (01:33): «Я снова тут не надолго, отправляй репорты коротко и справедливо твой толкьо если важно»; 1242: «меня не
зови я пока не доступен» — so: no cards, no questions until he writes; one short honest report only for what matters.

**Where 968 stands (plan: new-steps/968/968-main.md — read «C», then «B4» for what is live, then «D», «G»):**
- LIVE on «Рома 2» (dqtfc, bot @roma_2_bb55_bot): A1–A6 (the chat store, the writer, the 967 feed), B1, D1, D2 (v0.3.293) and B4
  (v0.3.294, f2f662f, pin 8bacfbf, dqtfc bbd7ada): a matter's screen is its chat in Telegram's look — bubbles with tails at 18 px,
  the time inside, day lines, our own green wallpaper (`--chat-*` tokens, light and dark), real previews (video by its first frame,
  documents as cards), the strip «Шаги | Артефакты» sticky on top that grows ☰ when stuck (Roma 1236, «Идеально» 1240), two sheets
  from below; links and the menu button in the person's language; the agent's sentence «Сейчас рекомендую перейти в обсуждение во
  вкладке этого дела — нажмите кнопку ниже.» with the button (skills proactivity — its ONE source is the core's
  lib/instructions/skills/own-service-props-skills/proactivity/SKILL.src.md, lines `@C` — and telegram-mini-app).
- Waits for a core build: notice-talk.cjs (the 967 window hides «(photo)» beside a picture). Core commits on workbench up to 77d3161d.
- His matter mxnwe1kg13a1194b (/ru/tg/projects/home/upkeep/…) keeps ONE «(photo)» at 23:30: the old writer lost that file (fixed in
  940a83bb); the words are its only trace by the rule. The live proof of a NEW photo (a picture in the chat) still waits for him.

**NOW (02:01 UTC) — step 969 (plan: new-steps/969-a-deploy-never-leaves-a-naked-page.md), a live defect before C.** Core 34e49ad2
(969-1), custom v0.3.295 released (474d246) and pinned (526b6067), dqtfc took it (e9c8b51, its prebuild RC=0), taken f145039, the
deploy RUNS (logs/969-deploy-dqtfc.log); before it (logs/969-skew/before.txt): the b294 build-id marker 200 local+domain, a made-up id
404, the page `s-maxage=30, stale-while-revalidate=31535970`. Next: T-969a/b on the wire, `node logs/969-skew/eyes.mjs`, the summary to
him. Also found: the template's Windows CI red since 950-6 (2026-12-11) — design-studio.test.mjs compared POSIX strings with `join`;
fixed 24fcce3 (pushed to the template's main, its CI run proves it). Roma 1252 (01:42, a screenshot of «LOCAL-Рома 2», the matter «Ремонт
выдвижного ящика комода» at /en/…, no styles, no islands): «А у меня такой ужас». Measured: localhost and the domain serve all 25 files
of today's page (200); the page HTML goes out as `s-maxage=30, stale-while-revalidate=31535970` (Next's CDN header reaches the phone),
so his WebView showed its own copy of 23:38 (the old EN button), whose CSS/JS were deleted by the 01:35 deploy (`next build` cleans
the dist; resolveStart copies only the current static; the Worker uploads only the current). Told him the cause (1255). Fix, both
halves: 969-1 core — the retired build's static stays served one generation (services-install resolveStart + static-copy reads the
standalone static); 969-2 template — every HTML document `Cache-Control: private, no-cache` (next.config headers(), `has` accept
text/html — Next sets its own only when none is set: send-payload.js:60). Fixture of a phone's cache: logs/969-skew (b294 pages + 25
assets). Then the release v0.3.295 → dqtfc → proofs (wire + eyes on the saved b294 page) → one summary to him. C waits.

**NEXT ACTION after 969:** C — the plan of the matter's executor with the input (968-main.md «C»: C1 dispatcher, C2 executor = headless Claude
Code per matter keyed by `chat_chats.session_id`, C3 the clock path, C4 slots; B3 the input `POST tg/api/chat` → the executor). The
law §3 (CLAUDE.md): a matter's words go to the matter's OWN session, the face is never interrupted; «Today's bridge still pastes them
into it (step 968 removes that)» — find that bridge first. Write the substeps and their test items (two planes, a negative control)
into 968-main.md BEFORE code; Roma agrees the plan when he writes (one short card then, not before). Load interface-design,
use-primitives, use-shadcn before any interface file; the bench for screens is logs/968-mock3 (build4.mjs, tw3.mjs, shot4.mjs —
`http://bench.local` served by Playwright routes, real media through the stubbed doors).

**Open threads:** the live photo proof on «Рома 2» (re-ask as checklist l27d02ffc step 2 when he is free) · 965 (the version line
in the Mini Apps; mock at 1039) · 966 (proactivity hole — phase C) · 967 live proof + Fractera release 1.3.44 (fractera.ai, aifa.dev
behind) · the letter for fractera.ai's main agent (no answer) · fractera.ai's task (requirement 2) · 961, 956, checklist l30c6cc7e
step 3 · cards to re-ask one at a time: 965 (aa30309f), 962-5b (a1c9a771) · the main agent's skill listing 38419 of 38500.

**Clues paid today (keep):**
- On a node every agent's Telegram state is data/services/<id>/channel/telegram/ (TELEGRAM_STATE_DIR), never ~/.claude/channels.
- Telegram albums arrive as N messages: 1 prompt + N−1 queued_command; the agent answers once.
- The template's prebuild needs `build:tools-map` + `build:parts-map` after a new tool/part, and `node scripts/tree-manifest.mjs`
  before a release; `git add` before prebuild (guards read the index); a long prebuild runs in the background (the node blocks 600 s fg).
- Tailwind's base `bg-*` loses to ai-elements' `group-[.is-user]:bg-secondary` — pass the same variant; root's live CSS lacks new
  classes → compile the template's own CSS for a bench (tw.mjs with @tailwindcss/postcss).
- i9eon is NATIVE (an offer of the custom template is refused); the custom test bench is «Рома 2» dqtfc.
- A core tool into the template workshop: `tool:take` needs an ELEMENT_KEY the workshop has not → `lib/parts/take.mjs` planTake +
  doTake (`update: true`); a body changed at the same version → reset lib/parts/PARTS.json from HEAD before `build:parts-map`; a
  recipe holding the tool (components/tools-tab/parts.json «tool-looks») moves to the new version.
- A shared template skill is edited in its ONE source (lib/instructions/skills/…/SKILL.src.md, lines `@K` core · `@E` element · `@C`
  custom), then `npm run instruction:element -- templates` («nothing to change» = the copy equals it) and `check:skill-classes --strict`.
- A release on the owner's node: `logs/968-release-b4.sh` (release with `TEMPLATE_GITHUB_TOKEN="$(gh auth token)"`, pin, workbench,
  offer); his explicit «в работу» lets me run it myself. An element's menu: `npm run tg-app -- menu <id>` (okChats in
  logs/tg-menu-elements.json).
- In this zsh a list is an array: `F=(a b); git add "${F[@]}"` — a string `$F` is one path.
- An element's own merge of a template: `npm run template -- offer custom <id>` (its agent wakes), then `taken`, push, deploy
  (`node scripts/deploy-elements.mjs <id>` in the background), prove by a door only the new version has.
- Fractera's mailbox: `require('./lib/node/creator-inbox.cjs').ask(root,'pull')`. zsh does not split `$F`. In the Pult SOURCE is
  String.raw (no backtick), `replaceChildren()` not innerHTML, never the word «block», prefix classes. The core's build refuses a computed
  require. Run tsc before a core build. The diary's vector ids hash the row's text.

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

**15 Dec night:** he answers a screen fastest when it is the REAL code on the bench (he gave «Идеально» to the bubbles and the ☰ strip
within minutes); he thinks in shapes («из двух в три, гамбургер в левом углу») — build exactly that, show two states. Reports: short,
honest, only what matters (1246).
**9 Dec (msg 31):** «Да блядь я не сказал тебе делать я с тобой разговариваю» — while he talks a design over, NO card «беру в работу?» and
no plan to approve: discuss, give my leaning, one question; a card only when he asks for a decision.
**Facts:** `claude auth status` → `email` (the agent's own Claude account; on a server each element its own); recall by meaning MIN_SCORE
0.4 (expected 0.451–0.692, unrelated ≤0.348), 0.12–0.19 s per message; working-process laws file = `.claude/modes/work.md` (32 lines);
the store's `forget` door erases a node's messages/bookmarks — never reuse that name.

## Measured — do not measure again (evergreen only)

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

- The Claude in Chrome extension has NO «activate tab»; several browsers are connected to this account — prefer eyes/Playwright.
- macOS has no `timeout`: a command wrapped in it never runs (RC=127) — read the real exit code of every check.
- `git commit -am` once swept a restored CLAUDE.md and a skill into a commit — explicit paths only (memory no-commit-am).
- The core listens on `localhost` (IPv6 too): `127.0.0.1:24680` may refuse — use `localhost:24680`.
- The node lives on its own domain throughsongs.com (the trycloudflare address died 2026-11-27); throughsongs.com times out from Vodafone
  Spain on match days (memory spain-cloudflare-ip-blocks); never restart the tunnel for it.
- A browser tab opened before an update keeps the OLD bundle: ask for ⌘R before judging a banner (2253 vs 2258).
- At a start before the network, GitHub is silent: the owner verdict now holds (queue b, 70f4fe28); if the system part was restored over
  work anyway — `npm run owner -- --fresh`, then `git checkout --` the restored files from HEAD.
