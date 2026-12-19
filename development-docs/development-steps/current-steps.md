# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session (2026-12-19 13:45 UTC: part two of the Geochron landing — HIS live diagram on real React Flow, v2 by his TZ, 7 screens sent, card a7675034 waits; context 58 % → reset)

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma, the owner). MAXIMUM thinking. Voice typos: «Морея» = Marey, «уинкенса»/«Уилкинс» = Wickens, «геохром» = Геохрон, «кран» = экран, «Dab» = Дела, «humanaize» = humanizer, «вой» = твой, «ребро» = edge, «ящик» = drawer. **THE LAW OF THIS TALK (2255):** in a design talk I start nothing unless his words name the act; a numbered say-back, then his «Да». **🔴 After every reset (2375):** re-read Claire: `data/services/s1f03/reports/claire-report-ru.md`, `claire-friday-ru.md`, `claire-mrt-ru.md`, `claire-routes.json`, `data/services/s1f03/geochron-landing/events.ru.json`.

**WHO IS WHO:** «Геохрон» = element s1f03 (native, port 24698, https://s1f03.throughsongs.com; HE leads it, never close its session; branch `publish` is pushed ONLY after he looked). «Рома 2» / «Личный Штаб» = kub97 (port 24692): its landing is his style reference.

**NOW (13:50):** the live diagram (blocks 5–7 of the TZ as ONE screen) is built on REAL React Flow and configured by his TZ; 7 screens sent (2791–2798); **his «В оаботу» (= в работу) on card a7675034 at 13:39 = the screens APPROVED** → card done (checklist step 6 ✅), 2800 «Снимаю видео с мышью, потом … «Честно о границах и источники». Пришлю, как будет готово». **NEXT, no card needed to start:** a real-mouse video (`p2-wickens.mjs proof` — update its ids first: `g-TYR` → `g-TYR-0`, `g-OFC` → `g-OFC-0`), then block 8 «Честно о границах и источники» (TZ §4, a still first), then the SPEC «Part 2» (English) at the end of `geochron-landing/SPEC.md` → a task to Geochron quoting his words → deploy → live check.
- **His key words today (verbatim):** 2748 «Мы согласовали еще на ранней стадии реакт флоу … ты опять выплевываешь план и заменяешь на тупой костыль» · 2750 «Два последних шага это конфликт с планом и анимация со стрелкой тоже в мусор» · 2755 «группа по умолчанию рисуй схлопнутыми в одну полосу … не надо сразу автоматически высчитывать конфликт пока пользователь не нажмёт кнопку … оранжевым бордюром и … «!» … выносит карточку … наружу … впредь автоматически не возвращать» · 2771 «Связи … в настоящем React Flow идут от одного ребра к другому ребру тут я вижу абсолютное враньё» · 2775 «почему мне для того чтобы доказать тебе что ты врёшь нужно ловить тебя за руку … провести рефакторинг памяти немедленно» · 2781 «Хорошо теперь ты доказал мне что ты используешь нужный фреймворк. Теперь давай его настроем» (the full list → `geochron-landing/part2-flow-interaction.ru.md` §1) · 13:24 card «В работу» = the whole TZ accepted (with my 11 decisions and the demo «thin» threshold 10 min).
- **The TZ of the screen:** `geochron-landing/part2-flow-interaction.ru.md` + `geochron-flow-tz.pdf` (his 12 points → technical; my 11 decisions: phone = bottom sheet, the bottom strip moved into the drawers, «Перепланировать» computes / «Применить» writes to the projects (not on the landing), a day switcher, tabs stay, place icons by kind, the price in the drawer, THIN = 10 min demo).
- **The code:** `data/main-agent/proactivity-brief/mock/geo-flow/` — `engine.mjs` (pure, proven in node: plan +2/+14/+6/+2 = MRT; tyre 09:10 → −13; CEO → office → 12:10, office to 12:50, photoshoot −34; cut OFC>PHO → downstream alarm; the 1:1 → Friday → office to 11:45; Friday's board pack «под вашу ответственность» beside the review; naive 4 conflicts), `app.jsx` (left drawer of places, lucide icons, folds to an icon rail; groups of one too, collapsed by default, open → «+ Добавить событие»; edges = `getBezierPath` Handle→Handle with ONE mark ✓/!/⚡ via `EdgeLabelRenderer`; an OPEN group's frame carries the handles; non-modal docked right drawer: event / route / add-chat / price; calendar + one confirm modal; undo, «План Геохрона», the Friday list), `app.css`, `build.mjs` → `app.iife.js` (esbuild, 447 KB). `node mock/p2-wickens.mjs flow` (background, ~90 s) injects blocks 1–4 + B7 (gh700) into the LIVE page and shoots every state by REAL clicks → `logs/eyes/988-p2-fl-{a,b,c1,c2,d1,d2,e,f,g,h}-1440.png`, `-{a,b}-390.png`; look at them BEFORE sending (downscale with ffmpeg). `proof` mode = frames + system ffmpeg (Playwright's recordVideo wants a download — never without his word).
- **Known raw spots (told him):** phone bars are tiny; marks sometimes sit on a group's frame border. The RF attribution «React Flow» stays in the corner (the library asks it); everything else on screen is human words.
- **His style (approved):** every block = kicker + H2 + H3 «Как это работает» + p + H3 «Что вы получите» + p + the beige ruled «Например,» card (kub97's recipe, Shantell Sans from localhost:24692 embedded from the old scratchpad `/private/tmp/claude-501/s/584376121364/scratchpad/`); dark blueprint panels, beige cards, cream chips, orange #FB923C. A STILL first, a film only after his «да».
- **Approved for the SPEC:** 1 bridge + ⚙️ «Как это работает» · 2 the Wickens pair machine (film `geochron-landing/wickens-film.mp4`) · 3 four group frames · 4 the road (orange «Не проверено через API» + four tiers) · 5–7 = this live diagram. Blocks 5/6 of the morning (`inject5`, `inject6` in `p2-wickens.mjs`) are REJECTED — never reuse.

**Places (his 2686; my 2687 «Поправить ТЗ и расписать шаг шаблона планом, пока без кода?» UNANSWERED):** a book of named places in the projects' own tables (template `lib/projects/places.mjs`: `tg_places` …); Geochron keeps no book; the old TZ §3.3/§3.8 error (places in «Маршруты») is fixed only on his «да».

**Cards:** a7675034 (step 6, open, LAST) · kub97's own b18ecbc0 (its agent waits on a Claude question since 18 Dec 19:25; mention it when the landing is done) · 89d154e8 was dropped — re-offer it in the 986 final run.

**Step 986 (core):** C3 PREPARED, UNCOMMITTED on purpose (the geochron section of the architect layer, the menu icons, the service-port words in git status); it needs Geochron's TAG. THE FINAL RUN after his look → push `publish` → tag: custom release v0.3.311 → pin → registry `geochron` → `services:install -- --only geochron` → `agent-kit:add -- geochron` → core prebuild → commit → ASK «Ухожу на сборку» → serve:rebuild → proofs → retire s1f03 by his window (`--check delete:s1f03`). The core default `99d0b4811` rides that build.
**Older, waiting his word:** 983 (the builder beside the chat) · 1.3.44 HELD (1993) · 982 (off-element static pages) · «Рома 2» stays (1997) · BACKLOG: the pass-switch defects · clone-first: the «no imitation» lesson belongs in a shipped skill too — offer once the screen settles.

**Clues:** a foreground Bash ≥ ~70 s is refused: background, END the turn, its end wakes me · a `cd` moves the session's folder: absolute paths · `WEB4-ITEMS` is closed: ports from `npm run serve:status` · Playwright needs `channel: 'chrome'` · ffprobe is absent, ffmpeg is there · one card per asker: `ask-person -- list` first; `done <card>` also closes its checklist step · a Telegram turn ends with a Telegram reply; a card is the LAST message · a shell command whose TEXT names an interface file path is refused by the shadcn-skills hook — name it in words · the Write tool needs a Read of the file first if a script changed it · deploy s1f03: `curl -s -X POST http://localhost:24680/api/node/deploy -H 'Content-Type: application/json' -d '{"ids":["s1f03"]}'` · a core build only after prebuild RC=0 and his explicit yes · zsh eats backticks in double quotes.
**My own reset:** this letter + `npm run done -- --note`, then `npm run session -- clear --continue`, never bare clear.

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
