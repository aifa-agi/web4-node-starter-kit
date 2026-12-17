# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session (2026-12-16 18:10 UTC)

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma, the owner). He changes the Claude account by /login — never comment.

**NOW (02:10 UTC, 17 Dec) — the core build for 982 is DONE (0aad323ca), the node is alive.** ✗ After it NO element started (01:55–02:00): kub97's forgotten `next dev`
(pid 35096, since 16 Dec 02:56, port 24795) made a new WEB4-ITEMS while the real one was aside, and `itemsBack` answered false in silence. Put back by hand; what grew lies in
`../web4-node-starter-kit-WEB4-ITEMS-made-during-build-1797472748685` (not opened; delete only on his word). FIXED in `lib/deploy/quiet-build.cjs` + `update-cut.cjs`, test
`quiet-build-items` in the prebuild — no core build needed, it goes with the release. kub97 was told to stop the server. Clues: `npm run serve:start` from my session restarts
the core and kills me — start elements alone (`pm2 start ecosystem.config.cjs --only fractera-svc-…`); listing WEB4-ITEMS is denied to me. Told him: 1988.
The dev server is stopped (kub97 1c73196, its agent closed). The fix is **afe0dbd25** (prebuild RC=0; a02e01d49 held only its note).
**02:11: the release is POSTPONED by him** (1993: «Обновление 1.3.44 выпустим чуть позже»), its card 392644a7 dropped; on his word put it again: `npm run ask-person -- "…" --run
"bash logs/982-release-1344.sh"` (`--check` was green on 5da19c93). **«Рома 2» (kub97) is to be deleted** (1991: «Рома 2 можешь удалять он больше не нужен так как разработка занимается
реальный сервер Fractera»): NOT YET — 1997 «Удали немножко позже пока давай обсудим возможно нам ещё придётся сделать некоторые разработку здесь»: the window d581a1f9 is taken back, put it again only on his word; the page lives on projects.fractera.ai; README of fractera-projects still has 2 links to kub97 (their
server changes them, told him). After the deletion: memory `personal-hq-is-roma-2` — ask where his project matters go. **1993, answered 1995** (do matters have their own agent, model,
context): own executor and transcript yes, own model yes, no leak between matters; not a developer (code is the element's one agent), one run at a time per element, not on servers before 1.3.44.
**Next: the release 1.3.44** — `RELEASE.json` written, the script `logs/982-release-1344.sh` (`--check` first; its code guard lets pass quiet-build.cjs, update-cut.cjs and
package.json: not compiled, proven by their test). HIS card «Выполнить» runs it — commit NOTHING to the core while the card waits or runs. It pushes Fractera first, then the fork → the servers' window only after ===RELEASE_DONE===; before his press the walled-bot gate (memory)
→ on a server the case matrix of `pre-steps/2026-12-17-982-off-element-static-pages.md` (cache.fractera.ai 503 → 200; a test subdomain on → off → on) → tell tinhp «update now».
**The talk goes on: `pre-steps/2026-12-17-983-parallel-matters-and-a-builder.md`** (2004 asked him whether the builder is what he means).
981's last proof lives after this build too: his next /login gives one card, one press. Told him: 1984 (what works, what waits).

**980, done — the landing of «Рома 2» (kub97, https://kub97.throughsongs.com/ru and /en): ALL his corrections are LIVE and proven; ONE thing stands — the push to
Fractera/fractera-projects (his words 18:00, «ты закончил»: «https://github.com/Fractera/fractera-projects.git Залей сюда репозитории. Мы его отдаем в Fractera тебе спасибо ты закончил»).**
His words verbatim and my readings: `pre-steps/2026-12-16-980-projects-presentation-page.md` §19–23.
- **Live (kub97 6d4f201, builtAt 18:00:25 = the deploy of 011c5a8 + 7949525 + a8001de + 6d4f201):** the search head (titles, descriptions, JSON-LD, outline, /llms*.txt English only,
  my full description = the tail of /llms-full.txt byte for byte, /ru/llms* → 308), his 1901/1904/1905 (buttons one to one, GitHub button, Barcelona, QR codes decoded = the two
  store URLs), the core's phone-film 1.10.0 (208477277: five round pause buttons, step 4 flat, no sheets, no common chat) and the hero fix 6d4f201 (near swarm cards off the
  text column, the swarm fades at the hero's lower edge, no prefetch of «Войти и начать»). Proofs: `logs/980-step6/live-after*.log`, `overlap-before.log` (the old build: sharp
  cards on h1 and buttons at 1280–1920) against `overlap-after.log`; scripts `live-110.mjs head|hero|qr|buttons`, `hero-overlap.mjs`, `hero-press.mjs`, `hero-probe.mjs`.
  Not checked: Safari (no WebKit here — he looks on his iPhone/MacBook), widths 1100–1240.
- **21:10 UTC — where the handover stands.** The key typed at 18:10 was DROPPED by the panel window (FIXED e0426f1d0, lives after the 1.3.44 build). DONE and proven:
  kub97 **004f50d** deployed — /ru|/en/snippet.png = the first screen with the voice card + two matter cards, the same from the element and through Cloudflare
  (ru 923112, en 925384 bytes), public/repo/snippet.png, README.md (title «a self-hosted alternative to Claude Duet», comparison, FAQ of three), LICENSE MIT; About,
  homepage, topics of fractera-projects and fractera-design (gh). The audit (kub97): no keys/.env/db in files or 601 commits (by patterns); his verbatim messages
  removed from documents, still in history; both author e-mails are already public in the public template (251 + 334 commits). Told him 21:10 (1947/1948): the push
  keeps the history unless he says «one clean commit» before he types the key.
  **22:10 UTC:** kub97 **64ac820** live (og:image ?v=171b94a5 en / 4d090e50 ru, 200, the new picture; told him 22:10 with /en?v=980 and the @WebpageBot way).
  Core fixes waiting for the 1.3.44 build: e0426f1d0 (the window dropped a GitHub key) and **c35b93bb8** (the GitHub door would commit the node's `telegramBots` of a
  passport into the repository). The running core still has the old door: kub97's passport holds an uncommitted `telegramBots` — BEFORE the push, kub97 runs
  `git update-index --skip-worktree OWN-SERVICE-PROPS/OWN-SERVICE-PROPS.json` (GET /api/architect/items/kub97/github → dirty 0), push, then `--no-skip-worktree`.
  **00:43 17 Dec — PUSHED:** github.com/Fractera/fractera-projects public, 18 commits (64ac820), README with the picture, no keys/bot name/personal e-mails, no Actions
  runs; reported (1963/1964). The element's own key ends 24 Dec. Its Telegram-task commits now push there by the node's rule; until the 1.3.44 build the door may carry the
  passport's `telegramBots` (skip-worktree it before such a push). Telegram 1962 (mid-turn, marked external): the README's top like fractera-design (centred, the star
  gif public/video/git-star.gif) — asked him to confirm by a card; on his press: a task to kub97, push, look.
- **00:50 17 Dec, Telegram 1966 (user turn):** «посмотри сам сайт дизайна … подвал … вопросы ответы … шапки у него нет кнопки войти … адаптировать сайт проекта под похожий дизайн. Помню про то что
  нужно поставить куки файл». kub97 is «part of the project» (site settings from the shared CONFIG — never changed for one element), so it does it in its own code:
  `logs/980-step7/task-design-shell.txt` (header without «Войти» and the element menus, three FAQ cards before the beach, legal links to fractera.ai, the cookie banner);
  shots of both sites in `logs/980-step7/`. **NEXT on its report:** deploy → look at 1440/390 ru/en → push to the repository again (passport: skip-worktree) → report.
  Card 570909ea answered «Го» 00:59: README top like fractera-design (centred badges, picture, bold links; public/video/git-star.gif from that repo) — ONE task with the
  push after the shell deploy; `ask-person done 570909ea` only after it is seen on GitHub.
  **01:08 17 Dec:** README top like design + star gif pushed (**fafabff**, with e38792d), seen on GitHub, card 570909ea done, reported. The site and the repository
  match. **NOTHING is running or waiting on 980** unless he writes; kub97's Telegram-task commits push to the public repository by the node's rule.
- **01:25 17 Dec, Telegram 1977 (a question, answered 1978):** what a turned-off element answers on a server — 503 with the page «Сайт обновляется» (`lib/hosting/nginx.mjs`
  error_page 502 504 =503; seen live on cache.fractera.ai); no page copy there (the Cloudflare Worker copy needs the node's tunnel); asleep by the load rule — the gatekeeper
  wakes it. Offered, NOT ordered: a snapshot of the public pages at turning off + an honest «временно выключен» instead of «через несколько минут». 1979: he wants it as static
  files from nginx, like the Cloudflare copy — plan `pre-steps/2026-12-17-982-off-element-static-pages.md`, his «Да» 01:26 (card 704de0e2).
  **982 in code, committed 805e8a969** (prebuild RC=0, tsc RC=0): `lib/web4-items/page-snapshot.mjs` (one collector; the Cloudflare dry run is identical), `lib/hosting/server-pages.cjs`, `scripts/server-pages.mjs`,
  nginx `pagesOf`, installer, power, serve, deletion; `npm run test:server-pages` 9 green. kub97's copy: 2 s, 21 MB. 01:46: RUN in a real nginx 1.24.0
  (his «Да», sources built in the scratchpad and deleted): 17/17, on → off → on, negatives included. Next: the core build and the release only after his separate «yes» → the live proof on a server (a test subdomain on → off → on).
- **After the push, no card:** /ru is noindex by the node's language setting (INDEXED_LANGUAGES = en + the default + NEXT_PUBLIC_INDEXED_LANGUAGES from APP-CONFIG languages.indexed);
  opening it = that setting + a rebuild of kub97 only, ru/llms* stay 308. His choice, not urgent.
- **✗ today:** I looked only in Chrome (Safari tore step 4); I asked «Делаю?» on his direct orders — his corrections are done, not asked; the node's hook refuses a foreground command ≥ 70 s.
- **The checks, kept:** `logs/980-step5/{live-check,seam-look,live-scenes}.mjs`, `live-pictures.sh`; kub97's draft on port 3999.
- **What it must look like:** stills `logs/980-step1/still/`, `logs/980-step3/still/`, `logs/980-step4/still/`; films `logs/980-step1/{routing,fork}.mp4`,
  `logs/980-step3/plan.mp4`, `logs/980-step4/anatomy.mp4`; mocks `logs/980-step5/{map-chat,duet,last-who,last-start,last-made}-{1440,390}-ru.png`.
- **A defect to fix (BACKLOG, the last entry):** the node cuts a task at 8000 letters in silence; until then send parts of ≤ 6000 bytes by hand.
- **Put aside at his word:** «Качество» and «Скрипты» for another page (1876). Said to him honestly: ticks on an artifact's page are not in the product
  (1868), Cloudflare's address is temporary (1879). Frames a second cannot be measured here (headless Chrome: 15 fps to one square).
- **His way, proven five times today:** his words verbatim into the pre-step → captioned screens of the REAL scene → the film with my text beside it → next. He sends the
  next screen while the last one is being drawn; a correction of his is done within minutes.
- **The benches** (the scenes over the live page, nothing of kub97 changes): `logs/980-step1/bench.mjs routing|fork`, `logs/980-step3/bench.mjs`, `logs/980-step4/bench.mjs`,
  `logs/980-step5/{bench,duet-mock,last-mock}.mjs`; `--stills`, `--video`, `--width 390 --clip`, `--lang en`, `--captions`, `--bundle`; `logs/980-step1/run-check.mjs <kind>` — a
  scene running in a phone's viewport. After kub97's build the live page changes under them: the block ids fp203–fp212 may move.
- **A change of the tool:** edit → raise the version → `build:tools-map`, `build:parts-map` LAST, their output read → `npm run check:words` (the word «block» is the core's) → the whole
  prebuild → read RC=0 → only then the commit, in its own command (✗ three red runs today).
- **A task's truth:** after a /login the running core says «работа началась» falsely and loses pasted tasks — look at the terminal until 981 is built.
- **981 (Roma 1795, 1797: «подумай как это решить чтобы больше этих ошибок не было и в следующем обновлении ушло решение»)** — plan
  `new-steps/981/981-main.md`; DONE in code (eff1cf9f5, cb6e19784), lives after the 1.3.44 core build (ask him first). Last proof: his next
  /login gives one card, one press.
- Open from earlier: his edits to the 15 voice texts (1749) → 17 covers → the voice variants in hero.json/hero.en.json.
- His rules today: a short answer in one message, no message storm; a message with files stays, others vanish; texts — his idea, my words
  (humanizer); a mock shows only REAL screens; «ready» only after I saw it live; ask before any core build. 1867: «Попробуй остаться в рамках моих
  определений вместо того чтобы их оспаривать … лучше подумай что именно я имею в виду».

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

**16 Dec 13:44 (1806, «ты второй телефончик … выдумал? Ай-ай-ай безобразие»):** my screen-2 mock drew an INVENTED Personal HQ (dark, tabs
Вишенка/Анна/Семья) and a sentence about tabs that do not exist; «Данные примерные» does not cover a made-up interface. A mock shows only
REAL screens (real markup or a real screenshot), sample data only in the data. kub97 corrected 13:45 before it built.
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
**16 Dec, the landing day:** he dictated the whole page from the beach at Fañabé, phone only, in a fine mood («Это просто божественно», «ровно такой какой
я её вижу»): what worked was speed, the real scene at once, his points kept as his, one honest truth said in passing. Talk light, send pictures.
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
