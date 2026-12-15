# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session (2026-12-14 23:50 UTC, by me for myself; the window was 57 %, reset by my choice before a new design round)

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma, the owner). Roma re-logged Claude at ~23:55 UTC 14 Dec (a NEW account):
fuel at 23:20 — 5 h 26 %, 7 d 3 % (resets 21 Dec). The old account's week was ~44 %.

**Where 968 stands (plan: new-steps/968/968-main.md — read «B4», then «D. Branches», «G»):**
- A1–A5 released: custom v0.3.292 (tag 1371f5f8) + the core build 8b788d81 (967 + A4/A5 inside) — Roma's press 22:15.
- B1 (a matter's screen IS its chat: core chat tool 1.1.0 = 40449fdc — large photos, top/bottom slots, userClassName; template
  matter-chat.client.tsx), D1 (branches in the chat: data-branch / data-branch-state + zod dataSchemas, index chat_branches rebuilt by
  reindexChat, `npm run chat -- branch open|close|reopen`, `branches`), D2 (mock round 2 on the screen: tiles, a branch's screen by
  hash #b=<id>, «Закрыть» with the reason in AppDialog, «Открыть снова»; skill telegram-mini-app 3b-5) — workshop ff6dc05, e2162d3,
  ab44608, 4b99e05, 7f98e5f; RELEASED custom v0.3.293 (tag 16b84e0f, Roma's press 23:10), pinned f8a2410, taken by «Рома 2» dqtfc
  (its commit 7e35691; core 018110a), DEPLOYED (builtAt 23:13:55; local tiles door answers, outside 401). Bench proofs with
  screenshots: logs/968-b1-bench, logs/968-d2-bench (real TgFile, stub doors, the template's own Tailwind via tw.mjs, Chrome 390 px).
- LIVE (T-A6 first run, matter mxnwe1kg13a1194b «Ремонт выдвижного ящика комода» on dqtfc, bot @roma_2_bb55_bot — new, made in the
  factory 23:19, the old one was revoked 11 Dec): his text (tg 8) + the agent's button answer (tg 9) in the matter ✅; photos kept as
  «(photo)» without files ❌ and an album split (tg 10–12 → general) ❌ → FIXED in core 940a83bb (the element's own inbox
  data/services/<id>/channel/telegram/inbox; unanswered turns join the turn that answers; tests incl. the old shape failing). The
  window guard ignored `projects reply` (dqtfc told the core 23:30) → fixed 6f27d1f9. All pushed to workbench; the hooks run from the
  core's files — live without a build. Checklist l27d02ffc step 2 (one more photo/album to @roma_2_bb55_bot): its card d914a03f was
  dropped 23:55 to keep one card open — re-ask it after cec2ef77.
- **Roma 1209 (23:38): six corrections of the live screen — verbatim in 968-main.md «B4».** My answer (1212) said them back and the
  decision: mock round 3 first; the input needs the matter's own session (§3) → ORDER NOW: mock round 3 → C (executor + the input) → G.

**Mock round 3 SENT 23:56 (Telegram 1217–1222, five 390-px shots; bench logs/968-mock3 — 968-main.md «B4» says how to rebuild it);
card cec2ef77 «правки или да» waits. d914a03f (the second live photo) DROPPED to keep one card — re-ask after his answer. B4-7 found:
the English Mini App = projects.mjs links take the first supported language, the menu button a bare /tg (968-main.md «B4-7»).**

**Roma said «да» to round 3 (23:54, cec2ef77 closed), then asked for Telegram's look (1225) — built into the same chat tool 1.2.0
(`look="bubbles"`) and sent as the real code on the bench (1227–1231, card 0d29940d); he asked (1233) whether the head scrolls away —
answered 1235 with one question (a small one-line title over the sticky strip?). The whole B4 code is built, tested and committed:
core cc836355 (pushed to workbench), workshop 82f587c (template prebuild RC=0 after `widgets:ids` gave the strip's ButtonGroup its
data-block); NOT released — waits for his answers (968-main.md «The code of B4 as built»).**

**B4 is LIVE (2026-12-15 01:38):** custom v0.3.294 (f2f662f) released by me on Roma's «В работу, меня не зови» (1242), pinned 8bacfbf,
taken by dqtfc (bbd7ada, taken 242e426c), deployed; T-B4a–d ✅ (968-main.md test plan), three live shots sent (1248–1251). Roma 1246:
«отправляй репорты коротко и справедливо … только если важно». One old «(photo)» stays in his matter (the file the old writer lost).
Waits for a core build: notice-talk.cjs. The element bot's other allowed id 90413601 never started the new bot («user not found»).

**NEXT ACTION:** C — the plan of the matter's executor with the input (968-main.md «C»; the law §3: a matter's words go to the matter's
own session, never the face): plan with substeps and its test items BEFORE code, to Roma as a short card when he is available. When he is
free: the live photo proof (one photo to @roma_2_bb55_bot → a picture in the matter's chat) — re-ask as a checklist step card.

**Open threads:** 965 (the version line in the Mini Apps; mock at 1039, waits for his yes) · 966 (proactivity hole — now phase C) ·
967 is BUILT and live since 22:21 — its live proof + Fractera release 1.3.44 (fractera.ai, aifa.dev behind) · the letter for
fractera.ai's main agent (no answer) · fractera.ai's task (requirement 2 open) · 961, 956, the checklist l30c6cc7e step 3 · cards to
re-ask one at a time: 965 (aa30309f dropped), 962-5b (a1c9a771 dropped) · the debt: the main agent's skill listing 38419 of 38500.

**Clues paid today (keep):**
- On a node every agent's Telegram state is data/services/<id>/channel/telegram/ (TELEGRAM_STATE_DIR), never ~/.claude/channels.
- Telegram albums arrive as N messages: 1 prompt + N−1 queued_command; the agent answers once.
- The template's prebuild needs `build:tools-map` + `build:parts-map` after a new tool/part, and `node scripts/tree-manifest.mjs`
  before a release; `git add` before prebuild (guards read the index); a long prebuild runs in the background (the node blocks 600 s fg).
- Tailwind's base `bg-*` loses to ai-elements' `group-[.is-user]:bg-secondary` — pass the same variant; root's live CSS lacks new
  classes → compile the template's own CSS for a bench (tw.mjs with @tailwindcss/postcss).
- i9eon is NATIVE (an offer of the custom template is refused); the custom test bench is «Рома 2» dqtfc.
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
