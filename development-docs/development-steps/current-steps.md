# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session (2026-12-15 ~18:30 UTC, by me for myself; reset at 56 % — the next piece is long)

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma, the owner). He is ANGRY today (below) — first a human word, then facts in
ten words each, one question at most, no walls, no cards in talk. The terminal did /login to other Claude accounts today — never comment.

**972 — LIVE on «Рома 2» (custom v0.3.303), then broken by the Claude limit. Where it stands:**
- His scheme (1478–1483, approved): the agent's answer only PROPOSES matters (`projects propose` → a draft → `reply --open <draft>` →
  «<emoji> <title> — уточнить»); the window `/tg/choice/<id>`: «В работу / Позже / Обсудить» BEAR the matter at the press, «Удалить»
  drops it (kept in the talk `general`); the buttons are the offer, never «взять в дело?». All in completed-steps/972-R.md.
- Releases: v0.3.301 (build failed: feed-card's `new URL(widths.json)` in the page graph) → v0.3.302 (widths.mjs) → v0.3.303
  (`data-tg-head` — the Mini App bar pushed the sheet off the screen); «Рома 2» took e5c87a9, deployed, builtAt 18:01:56. Core pins +
  taken commits on workbench. Live proofs + owed live test: new-steps/972/972-5.md.
- **His live test 18:06–18:13 WORKED until the limit** (logs/matters-dqtfc.jsonl): the agent proposed two matters (its message 30);
  18:07:01 booklets mxp0k4r2c7472e9e «В работу» → step run OK, the card sent; 18:07:37 car mxp0kcsa4fdbcbb8 «Обсудить» → words run OK;
  18:08:05 «You've hit your 5-hour limit · resets 9:30pm» → both covers (the snippet) and his words 18:09, 18:12, 18:13 FAILED; the
  Mini App spun forever. His words: 1491 «Короче полнейший хуйня получилась … потрачено огромное количество времени токенов и сил … пытаюсь
  ввести диалог в чате бесконечная загрузка никакие ответа не приходит», 1494 «Снипет тоже не был создан».
- **Repair (18:21):** Claude answers again (checked); a one-off task to dqtfc re-started both matters' OWN executors with his unanswered
  words: BOTH answered as cards in «Рома 2»'s bot — the car 18:21:51, the booklets 18:22:15 (in Russian; moved to tomorrow 10:00, one
  question to him there). Told him 1498. **First action:** read his answer to «Исправить это прямо сейчас?». The covers re-ask only with the first answer after 19:08 (ASK_AGAIN 1 h, covers.mjs).
- Told him honestly (1496): what worked, the limit, «заметную часть лимита сожгли мои проверки», his messages re-run by me, the
  snippet after 19:08, the defect is mine; **ASKED: «Исправить это прямо сейчас?» — his answer decides the next step.** Card e34c0d4d
  closed (done by effect). «Позже» and «Удалить» not yet pressed live — say so if asked, never claim them proven.

**972-6 — the silent limit (on his yes; a plan with substeps first, then his yes to the core build separately):**
(1) CORE `lib/agent-kit/matter-run.cjs`: a run that ends with the limit words (`You've hit your … limit · resets <time>`) is dropped
today. Keep the job: put it back at the queue's head with `notBefore` = the reset minute, run it then (the runner's state file survives
a core restart); and say it to the element so its chat shows it in words («Лимит Claude до 21:30 — отвечу сразу после»). Covers too.
(2) TEMPLATE Mini App matter chat (`tg/_widgets/dynamic/widget-dynamic-tg-projects/matter-chat.client.tsx`, the chat door's `run`
answer): never an endless spinner — a failed or waiting run is said in words with its time. Likely the core's matter status door
(`/api/agents/matter` status) read by the element's chat door. Check the 5-hour reset parse in lib (limits.cjs has `limits/<login>`).
(3) The booklets' first step run (18:07) ended in English in its own text — check whether its Telegram card was English too; if yes,
stepTask must say «answer in your person's language» (the later runs answered in Russian).
Template side = one release (real `npx next build` of the workshop BEFORE release — the lesson); core side = a core build, his yes asked.

**971 — owed to close:** snippet.png curl, the level by eyes, the two-file negative, the test matter mxow59nw16c95b35 cancelled (ask
him), 971-7 + 971-main summaries, delete new-steps/971/. The line fix went out with v0.3.301 (his 1433 «выпускать будем позже» — now done).

**972 to close:** 972-5 summary + 972-main summary, delete new-steps/972/ (keep 972-6 in a new folder).
**970 — the router: TALK ONLY, after 972** (his words 1469 «уже после этого пойдём в работу над маршрутизатором», earlier «Это отдельно
проект и я хочу его с тобой детально обсуждать прежде чем ты его запустишь»); his say-back (1346–1347) owed. The provider refused «say
your steps aloud» — never retry it in any form (provider-rules).
**Offer once, when he is calm (self-review):** one line into the skill `release-template` — a template change that brings a lib into a
page's server graph is proven by a real `next build` of the workshop BEFORE the release (tsc, the bench and the prebuild never evaluate it).
**Open threads:** servers get 967, 969-1, 2ef9bc17, 3c0df30b, 971, 972 with the next Fractera release (a card when the talk allows) ·
other custom elements take the template offer (l30c6cc7e step 3) · cards to re-ask one at a time: 965 (aa30309f), 962-5b (a1c9a771).

**Clues paid (keep):**
- A core build: `node scripts/spawn-free.mjs scripts/serve.mjs rebuild` (detached), only after the core prebuild log ends RC=0, only
  after Roma's explicit yes; `npm run serve:status` after. check-steps wants «Surfaces seen: logs/eyes/<…>.png» in a summary naming .tsx.
- The template: the WHOLE prebuild before every push, git add before it; new files → `node scripts/tree-manifest.mjs` (the release's own
  prebuild changes it after a new tag — commit it and re-run); a new Mini App door needs THREE lists: `scripts/check-routes.mjs` ALLOWED,
  `OWN-SERVICE-PROPS/A2A-CARD.json` private, `npm run widgets:ids` for its widget; no `text-…/80` opacity on text (check-contrast).
- A release: logs/972-release.sh (bump V, the message), then `npm run template -- taken custom <id> <v>`, push workbench,
  `node scripts/deploy-elements.mjs <id>` in the background; wait on logs/deploy-state.json `running:false`; a failed build's cause is in
  logs/deploy.log (grep «Failed to collect» and read 60 lines above).
- A narrow tsc: a scratchpad tsconfig with literal `files` (a `[lang]` glob in `include` matches nothing and says RC=0); check it with
  `--listFilesOnly`. The bench of a Mini App widget: logs/972-choice/bench (esbuild + Tailwind + Playwright-answered doors).
- The node's hook refuses a foreground Bash ≥ ~80 s (background + end the turn) and a `cd` into a `[lang]` path before reading (use
  absolute paths); a Telegram turn must end with a Telegram reply; an answer naming a slash command needs «⟦без окна: …⟧».
- zsh: never `path` as a variable. Telegram: `editMessageMedia` carries the caption again; a photo card is only as wide as its photo.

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
