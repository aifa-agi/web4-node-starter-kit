# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session (2026-12-15 10:00 UTC, by me for myself; reset before the artifact page — a new piece of work, clean window)

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma, the owner). AWAKE, writing (1288 at 09:54). Plain words to him, always.

**Live since the night (968 C1+C2+B3+C3; 968-main «Live on dqtfc»):** the core built (3ed0b531), dqtfc on custom v0.3.297. ROMA USED THE
FIELD himself 09:39 and 09:41: the matter's agent (Opus high) answered in 52 s in the talk AND in HIS Telegram (msg 21) — the last
unproven part is proven; then made an artifact with 4 drawings in 2 min 46 s ($1.23). Voice: his new OpenAI key (10:20 UTC) works — spoken into the
live field of dqtfc, the words appeared as text (door 200, no errors; not sent).

**His 1288 (verbatim):** «Начало неплохое … –вопросы: – – правильно ли я понимаю что наша текущий архитектура позволяет для каждого чата
внутри проектов определить свою собственную модель и её усилия? – – Правильно ли я понимаю что дефакто артефакт это кон дельный страница
доступная по собственному адресу которая встраивается в FRAME с использованием ai-element for frame в раздел чат/вртифакт – Пожелания: – –
мне пришлось требовать артефакт это неправильно модель должна и изначально предлагая вариант решение рекомендовать создать Artifact в
котором будет концентрироваться технический результат взаимодействия в чате например текст, документ, медиа контент, функциональный
инструмент. В этот раз мне пришлось просить и только потому что я знаю о чем я прошу агент не предложил это сделать. – – На странице
артефакта нет никакого признака что этой страницы артефакта когда я перешёл по ссылке в чат я был бы не мог понять куда я попал и куда
делась поле чата поэтому эта страница должна достаточно круглый иметь название слова артефакт как заголовок первого уровня и уже потом
шрифт гораздо меньше название проекта. А кнопка назад должна явно называться вернуться в чат – – должна существовать кнопка открыть
страницу которая позволит пользователю открыть страницу в отдельном окне потому что насколько я понимаю мы встраиваем артефакт как
внешнюю страницу, на пустят по крайней мере так должно было бы быть. – – В одном уровне должна быть кнопка скопировать – – и видимо в этой
же панели управления должно быть кнопка сделать публичным?» (1289 — a photo of 02:10, the old screen; its labels are English «Steps»:
his Mini App opens under /en — check.)

**My answer (to 1288), what I promised:** a SCREEN first, then the build. The page: big «Артефакт», small the matter's name, back =
«Вернуться в чат», one panel «Открыть · Скопировать · Сделать публичным»; copy = the artifact's text, a public one also «Скопировать
ссылку»; private by default, the talk never public; artifacts move to the element's SITE `/<lang>/artifacts/<id>` (agreed 1168–1169,
968-main G1a — read it whole first). ASKED: public per artifact (my pick) or per matter — his answer pending; per artifact until he says.

**His 1295 (10:00 UTC) — plan first: the new entities, then what makes it work; a public artifact is made for search and for a link that
looks good in Telegram (title, description, snippet).** DONE: the plan = 968-main G1a-1 (whole, with tests T-G1a-1…3), the screens
logs/968-g1a-bench (build.mjs, tw.mjs, shot.mjs, tg-card.mjs; render-pic.mjs = the renderer's change). **HIS YES — 1307 (10:18 UTC), on the plan, the screens and the
order «first the artifact's page, then the router»: «Отлично! Движемся поэтапно.»** Card 4dcd21fb closed. NO release and NO deploy of
dqtfc without his separate yes (I told him so, 1308).
**G1a-1 BUILT in the workshop (uncommitted until the stand is green; 10:38 UTC), points (a)–(i):** the store `tg_artifact_pages`
(description, lang, public_at — a table, not columns: two executors create it) · lib/artifacts/{public.ts,text.mjs,picture.mjs} · the branch
`(publicLayer)/artifacts/` (page, index.md, snippet.png, READMEs) · components/artifacts (card, use-copy) · the Mini App's screen with the
panel · `tg/api/artifact` GET ?id, POST {id, public} (only from a page: Origin) · the media route (public pictures re-drawn without EXIF/GPS)
· renderSnippet `picture` · sitemap, llms · `projects artifact --description` · a clock keeps the chosen model · the offer in every run's task,
matter.md, skills (proactivity + use-route-parameters sources in the core, uncommitted there too).
**My design change to tell him:** inside Telegram the artifact stays a SCREEN of the Mini App (with ☰), «Открыть» leads to its own page on the
site; one page for both would flash the site's header in Telegram. **Stand:** logs/968-g1a-bench/stand (build.sh, run.sh → seed.mjs,
prove.mjs; ports 4996/4997; `server.pid`). **Then:** look at its screenshots → prebuild in the background → commit → the live screen to him
→ ask for the release and the deploy of «Рома 2» (one question) → T-G1a-1…3 live. Open: (j) his Mini App in English.

**970 — the router of matters (Roma 1303, 10:06 UTC), a SEPARATE step, under discussion, after G1a-1:** one phrase in the element's main
feed about two matters → a card per matter (name, description, the artifact's picture, «Перейти в чат») and «если неправильно, уточни».
Words, facts, probes, mock: pre-steps/2026-12-15-970-matter-router.md. Asked him: a surely known matter hears its words at once (my
pick) or after his press; no plan and no code before he has talked it over. 1307 «Отлично!» answers it too, but names no choice: say my pick again in its plan.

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
