# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session (2026-12-16 ~10:15 UTC, by me for myself before a reset Roma asked for)

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma, the owner). He did /login to another Claude account — never comment.

**NOW — 980 hero LIVE on kub97 (12:20 UTC, link sent). Open: Roma's edits to the 15 voice texts (1749) → 17 covers → the 15 variants;
the template parts-map fix (BACKLOG 980); his word on the page — see `new-steps/980/980-main.md` §2a.** The whole talk verbatim (his 1736):
`pre-steps/2026-12-16-980-talk-verbatim.md`; the agreed spec: `pre-steps/2026-12-16-980-projects-presentation-page.md` §1–7; mocks and
scripts: `logs/980-hero/` (mock.mjs swarm, phone.mjs, frames.mjs real 971 cards with covers, reminder.mjs + map.svg). On his yes: 980-1
(the card kit as a core tool `_tools/phone-film/`), load the interface skills first.

**NOW — a LONG DISCUSSION with Roma about the REDESIGN of the landing** (his 1683, 1685: «прежде проработать с тобой дефекты страницы
которые ты создал … приступаем к продолжительным дискуссии по поводу редизайна страницы. Сбрасывай контекст и мы начнём диалог»).
It is a TALK: no card, no plan to approve, no build until he asks (9 Dec lesson below). Listen, say back his shapes, give my leaning,
one question at a time. The page: https://kub97.throughsongs.com/ru (and /en) — the home page of «Рома 2» (kub97), built at night by
kub97's agent from its study `study/2026-12-16-design-fractera-ai/notes.md` (13 screens of design.fractera.ai, 1440 + 390 shots,
tokens, motion). Commits in kub97: e2725d7 (landing), eb1c1c0 (fixes). The material: `pre-steps/2026-12-16-980-…md` (Duet facts, his
thesis, honesty where Duet is stronger). Defects I KNOW: the phone screens show the Mini App in ENGLISH on /ru (kub97 refused to fake
them — needs two Russian screenshots from him); the film and motion were copied from code, never watched live; «fractera.ai» in the
hero became a text link on its own line (a workaround). Fixed at night (live 03:04): the «Карта» section contrast/order, image widths,
the third hero button. Any change is kub97's work: `npm run task -- kub97 "Build process: …"` with his words; then I deploy
(`node scripts/deploy-elements.mjs kub97`, background) and look with my own eyes (Playwright: scroll to the place — a full-page shot
does not load lazy images; Chrome's capture repeats past 16k px).

**Waiting after the page (do not start before he says):**
- **Fractera 1.3.44** — the core build here + the release: 284 commits 962–980 (the matter executor `lib/agent-kit/matter-run.cjs`
  is NOT on origin/main = 1.3.43). Card b51b4af5 was DROPPED at his 1683 — ask again after the page. Before his server press: the
  walled-bot gate (memory). Then tell tinhp «update now».
- **tinhp** (his personal HQ element on a server, 9 Fractera matters paused) — answered by a file (1680): wait for 1.3.44.
- **970 the router:** 970-2/3/4 released in custom **v0.3.306** (pinned 173aa8844), taken by kub97 (5ee828c), LIVE: `projects hand
  … --kind hint` → Haiku, the ledger line with kind/by/tokens. Found: `claude -p --resume` reports the WHOLE conversation's cost and
  modelUsage → fix 950c0833 (`ownOf`, `result.own`) waits for the core build. Not done: 970-5 stamps, 970-6 Pult page (a mock first),
  970-7 the weekly review, 970-8 a build on Opus max / a low week asks. His Telegram phrase in «Рома 2»'s bot = the router's last plane.
- **Backlog:** the Mini App's languages (his 1685) — recorded in `development-docs/BACKLOG.md`, not now.

**Night lessons (2026-12-16):** «ты рому этой ночью уже не трожь» was about HIM sleeping, not «Рома 2» — I stopped the work and he was
upset (1661): when a word can name him or an element, the one that stops work is the wrong reading — keep working, ask nothing. He was
upset that the router was not finished when he gave the landing (1663): say plainly what is NOT finished before taking a new task.
`npm run wake` makes an element's BOT ask him — at night use only `npm run task` (it turns the agent on by itself). Zsh eats
`backticks` inside double quotes — single-quote task texts that hold code words.

**Clues paid (keep):**
- A core build: `node scripts/spawn-free.mjs scripts/serve.mjs rebuild` (detached), only after the core prebuild log ends RC=0, only
  after Roma's explicit yes; `npm run serve:status` after. check-steps wants «Surfaces seen: logs/eyes/<…>.png» in a summary naming .tsx.
- The template: the WHOLE prebuild before every push, git add before it; new files → `node scripts/tree-manifest.mjs` (the release's own
  prebuild changes it after a new tag — commit it and re-run); a new Mini App door needs THREE lists: `scripts/check-routes.mjs` ALLOWED,
  `OWN-SERVICE-PROPS/A2A-CARD.json` private, `npm run widgets:ids` for its widget; no `text-…/80` opacity on text (check-contrast).
- A release: logs/972-release.sh (bump V, the message), then `npm run template -- taken custom <id> <v>`, push workbench,
  `node scripts/deploy-elements.mjs <id>` in the background; wait on logs/deploy-state.json `running:false`; a failed build's cause is in
  logs/deploy.log (grep «Failed to collect» and read 60 lines above).
- A narrow tsc: a tsconfig inside the workshop with literal `files` (a `[lang]` glob in `include` matches nothing and says RC=0); check it
  with `--listFilesOnly`, delete it after. The bench of a Mini App widget: logs/972-6-badge-bench (esbuild + Tailwind + Playwright-answered
  doors, Telegram's light and dark theme as on his iPhone).
- What he sees in a matter's talk, with no model: `node logs/972-6-look.mjs <matter id> …`; his artifact and its link picture:
  `node logs/972-6-artifact.mjs <matter id> <out dir>`.
- The node's hook refuses a foreground Bash ≥ ~80 s (background + end the turn) and a `cd` into a `[lang]` path before reading (use
  absolute paths); a Telegram turn must end with a Telegram reply; an answer naming a slash command needs «⟦без окна: …⟧».
- zsh: never `path` as a variable. Telegram: `editMessageMedia` carries the caption again; a photo card is only as wide as its photo.
- My own reset: prepare (this letter + `npm run done -- --note`), then `npm run session -- clear --continue` — never bare clear.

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
