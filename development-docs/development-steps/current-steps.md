# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session (2026-12-15 04:20 UTC, by me for myself; before the night core build — it stops every agent, me too)

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma, the owner). He SLEEPS since 02:36; no messages to him until the morning
report unless something needs his hand. The main session moved to his other Claude account at a limit at ~04:00 (told once on 29 Nov —
memory claude-second-account-rule; no lecture again).

**His words (keep verbatim):** 1262 «Ты как-то разговариваешь со мной на китайском языке может быть? …» → to him plain words only (a
field, a button, when, why — ten words each). 1265: the input on real ai-elements with model, effort and voice, «пусть они отработают в
хвостам режиме пришли экраны» — done, 6 screens sent (1268–1274). 1275: «Я ухожу спать пожалуйста продолжай дальше без меня очевидно
что я хочу тестировать следующие вариант только в том случае если он будет иметь все новые элементы для выводы и отправки текста».
The night CORE BUILD: his «Да» at ~02:37 in card 52632a0f (he then pressed «Отменить» on the hanging card at 02:38:56 — read as
dismissal; 1278 told him I took the yes). What I promised: in the morning only a version where the field really sends text, photo,
document and voice to the matter's agent, and it answers in the same talk.

**What is built (968-main «C», phases C1+C2+B3+C3):**
- CORE, committed d4e3527a + ff4a0825: `lib/agent-kit/matter-run.cjs` (the queue, one slot per element, `--session-id`/`--resume`, the
  task on stdin, records `logs/matters-<id>.jsonl`, `data/services/<id>/matters.json`) + `matter.md` (the executor's laws, joined to the
  element's own prompt file by `withLaws`); bridge.cjs `agentArgs` (one assembly for the face and the run), `matterLaunch`, C3 in
  `deliver`; mount.cjs `__web4AgentMatter`; door `app/api/agents/matter`; the chat tool 1.3.1 (composer). tests 7/7, live probe on
  dqtfc outside the server (PROBE-OK → KASHTAN by --resume).
- TEMPLATE (workshop, staged, NOT committed): chat tool 1.3.1 taken; `lib/chat/store.mjs` `sessionOf`; `lib/matters/dispatch.mjs`
  (+ test); `lib/cron/wake.ts` `runMatterClock` + runner.ts; doors: `tg/api/chat` POST (files → «Хранилище», model/effort kept, dispatch
  why words), new `tg/api/transcribe`; `matter-field.client.tsx` (pickers, send, «Агент дела работает…», stay at the end) +
  `matter-chat.client.tsx`, screens.tsx/file.client.tsx; `npm run chat -- file` (a photo for the executor into SERVICE_DATA_DIR/tmp);
  ui words en+ru; a note in skill telegram-mini-app. Bench logs/968-b3-bench (shot2.mjs): sent → working → answered, 0 errors.

**DONE before the build:** template committed da52b46, released and pinned v0.3.296 (ed1ab5ba; NOT offered to dqtfc yet); core prebuild
RC=0; the case matrix in 968-main «C». **THE CORE BUILD started detached at ~04:28 UTC** (`node scripts/spawn-free.mjs scripts/serve.mjs
rebuild`, log logs/rebuild-*.log).

**NEXT ACTION, in order (when you come back with the build's line):** 1) read who came back and the build's end; FAILED → read the log, fix,
again detached; 2) the door answers: `curl -s localhost:24680/api/agents/matter?service=dqtfc -H "X-Node-Key: <dqtfc's own key>"` (never
print the key); 3) `bash logs/968-release-b3.sh` (skips release/pin, offers v0.3.296 to dqtfc) → its agent merges → `npm run template --
taken custom dqtfc v0.3.296` → push workbench → `node scripts/deploy-elements.mjs dqtfc` in the background; 4) PROVE LIVE on dqtfc
(T-B3, T-C1, T-C2, T-C3 in 968-main): words + a photo through the Mini App door → the run → its answer in the same talk; a voice file
through tg/api/transcribe; a calendar entry of a matter → its executor, not the face; `npm run eyes` on the matter screen; 5) ONE morning
report to Roma in plain words with 3–4 screenshots of the live screen, what to press, what it costs. Servers later (969 + 968 with the
next Fractera release).

**Open threads:** root + other custom elements take v0.3.295 (next offer); servers get 969-1 with the next Fractera release (1.3.44 also
waits: 967) · notice-talk.cjs waits for a core build (rides C's) · the live photo proof on «Рома 2» (checklist l27d02ffc step 2) · 965
(version line in Mini Apps) · 966 (closed by C) · fractera.ai's letter and requirement 2 · 961, 956, checklist l30c6cc7e step 3 · cards to
re-ask one at a time: 965 (aa30309f), 962-5b (a1c9a771) · the 969 skill proposal for the next «разбор» (before-a-build / use-deploy: prove
a changed screen also on the SAVED previous page).

**Clues paid (keep):**
- zsh: NEVER `path` as a variable (it is PATH — every command vanished); a list is an array `F=(a b); git add "${F[@]}"`.
- Playwright here: `chromium.launch({ channel: 'chrome', headless: true })` — its own Chromium/WebKit are not installed.
- A foreground command over ~200 s is refused by the node: background + end the turn. The core's grep over everything is refused too:
  `git grep` inside lib/scripts.
- Cards: `npm run ask-person -- list | drop <id> | done <id>`; a card is the last message of a turn.
- On a node every agent's Telegram state is data/services/<id>/channel/telegram/ (TELEGRAM_STATE_DIR).
- The template's prebuild: `node scripts/tree-manifest.mjs` before a release, `git add` before prebuild, run it in the background.
- A shared template skill: its ONE source lib/instructions/skills/…/SKILL.src.md (`@K` core · `@E` element · `@C` custom), then
  `npm run instruction:element -- templates` and `check:skill-classes --strict`.
- A release on the owner's node: logs/969-release.sh (`TEMPLATE_GITHUB_TOKEN="$(gh auth token)"`, pin, workbench, offer); then
  `npm run template -- taken custom <id> <v>`, push workbench, `node scripts/deploy-elements.mjs <id>` in the background.
- Next 16: a page's Cache-Control is written only when none is set (send-payload.js:60); next.config `headers()` runs first.
- Fractera's mailbox: `require('./lib/node/creator-inbox.cjs').ask(root,'pull')`. The core's build refuses a computed require. Run tsc
  before a core build. i9eon is NATIVE; the custom bench is «Рома 2» dqtfc.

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
