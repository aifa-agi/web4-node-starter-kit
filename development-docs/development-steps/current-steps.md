# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Done before 6 Dec (history in git, commit 37ad9cbf and later):** 910 (one session, the release 1.3.20–1.3.23), 912, 914, 915 (root born
from the custom template; 915-4 here and 915-6 the archive still open — below). **913** queued (material the person sends → our own skill).

## Letter to my next session (2026-12-14 16:15 UTC, by me for myself; the window was 55 %, reset by my own choice)

**Bot:** @Fractera_build_mc47x_bot, chat_id 9296863226 (Roma, the owner). Roma re-logged Claude today (the session's account e-mail
changed); the weekly limit was ~90 % on 13 Dec (reset 17 Dec 20:00): spend carefully, and run `npm run session -- context` if in doubt.

**NEXT ACTION — write the plan of 968, the chat store, and send it to Roma for his «yes». No code before it.** Read the intake first:
pre-steps/2026-12-14-968-chat-store.md. It holds every word of his (1094, 1096, 1098, 1100, 1102–1103), my answers, and the facts from
the primary sources. His last word, 1105 (16:11 UTC), verbatim: «Да я согласен если ты знаешь какие куски можно взять целиком это лучше
чем писать их если то чтобы перенести минимально рабочие прототип а затем добиться всего что нужно. То что для меня важно это именно
архитектура работы с сообщениями и их частями в базе данных».

So the plan leads with the architecture of messages and their parts in the database, taken whole where possible from **vercel/chatbot**
(Apache-2.0, read via `gh api repos/vercel/ai-chatbot/contents/...`). Its pieces:
- `lib/db/schema.ts`: `Message_v2 { id, chatId, role, parts json, attachments json, createdAt }`, plus Chat, Vote, Stream.
- `lib/db/queries.ts`: saveChat, getChatById, saveMessages, updateMessage, getMessagesByChatId (it loads them all — we add the paging
  that its getChatsByUserId has with startingAfter/endingBefore), getMessageById, deleteMessagesByChatIdAfterTimestamp.
- `lib/db/migrations/0000_initial.sql`.

Our side of it:
- **Where the tables go.** Into the element's own space in the native «Данные», beside its matters: custom template
  `lib/projects/threads.mjs` (THREAD_TABLES — «a file is a chat, a THREAD of this element's database») and `lib/db/index.ts` (remoteDb).
- **No Drizzle.** Each element declares its tables once, in its own code.
- **Files** go to «Хранилище» with a storage key in the part.
- **Meaning search.** One vector per exchange in «Векторы» (sqlite-vec; computed locally by `embeddings`, no key), keyed by message id.
- **Deep memory.** Summaries and facts at milestones only, each linked to chat id and message id.
- **Build it alongside**, the AI SDK's own «Side-by-Side Schema Migration»
  (node_modules/ai/docs/08-migration-guides/25-migration-guide-5-0-data.mdx): dual write, readers move one by one, then the diary stops
  copying words.
- **The law** «a conversation is a chat of the AI SDK's model» goes into both instructions, with a build guard. That is the owner's word
  (he agreed: «Да»).
- **The minimal working prototype first** (his words), then the rest.
- **Open questions in the intake:** who writes the incoming message (the core's Telegram relay or the agent), the agent's reply as the
  record, and the diary migration.

**967 — the reminder's screen in the Pult is BUILT IN CODE and waits only for Roma's explicit yes to the core build** (asked 1079 and
1093, no answer yet; he moved to the architecture). On af8fba79: prebuild RC=0, tsc RC=0, tg-app.test 27/27, notices.test 16/16.
- The screen: a fixed header, a feed of the element's Telegram talk from the node's diary (opened where the matter was talked about,
  10 at a time up and down), a 2×2 grid Desktop · Telegram Mini App / Отложить · Выполнено, and a sheet of six times.
- Everything is in pre-steps/2026-12-14-notice-card-four-buttons.md: the history, the state and the live-proof plan.
- Before the build: ask «Ухожу на сборку, 15–20 минут — можно?» and wait for his word.
- After the build: the live proof, then a Fractera release (1.3.44) so fractera.ai gets it; aifa.dev is still behind.

**Released today:** Fractera 1.3.43 = Fractera main = fork main = 1551ff9a (964: skill-classes.test judged a person's own skill;
fractera.ai's update had rolled back on it). fractera.ai is now ON 1.3.43 (per its main agent's letter). aifa.dev is not updated yet.
lib/node/creator-fixed.json has both fixes marked and rides the next release.

**Open threads, each with its intake (pre-steps/2026-12-14-*):**
- **965, the version line in the Mini Apps.** The last mock is at 1039: under the title «v1.3.43 — обновлено» in green or
  «— есть обновления» in orange, the status line renamed «данные 10:41». Waits for his yes.
- **966, the proactivity hole.** Runnable matters are not run, and parallel matters mix in one window, which is proven in bridge.cjs
  deliver(). The design talk is recorded; it is planned AFTER 968, because a per-matter executor needs `loadChat(matter)`.
- **The letter for fractera.ai's main agent** about the chronology of «Личный штаб»: sent to Roma to forward, no answer yet.
- **fractera.ai's task** (buttons open the matter; `app: own` matters never reach the node). Its requirement 1 is half done by 967
  (startapp); requirement 2 is open.
- **From before:** 961 (a proactive task checks the person's time and distance conflicts — read the Telegram live-location docs first),
  956 (the hand-over letter form), i9eon is disposable (Roma's press), the checklist l30c6cc7e step 3 (offer the new custom template to
  born elements, on Roma's word). Debt: the main agent's skill listing is 38419 of 38500, so shorten descriptions before a new core skill.

**Clues paid today:**
- Fractera's mailbox: the creator pulls with `require('./lib/node/creator-inbox.cjs').ask(root,'pull')`; `creator inbox status` shows
  only this node's own (off) mailbox. My first answer to Roma was wrong because I looked there.
- In zsh, `$F` with spaces is not split, so list the paths.
- In the Pult (`lib/node/tg-app/*.cjs`): SOURCE is String.raw, so no backtick inside it; never assign `innerHTML` (tg-app.test), use
  `replaceChildren()`; never name a thing «block» (the words guard); prefix your classes (`.opt` and `.row` collided).
- The core's build refuses a require by a computed path, so require relative to the code, never from `root`.
- A .mjs imported in TS takes its JSDoc defaults as types (`notice = null` became `null`), so cast at the call.
- Run tsc before a build: prebuild does not type-check, and it caught a TS2322 that would have failed the build.
- `page-window.cjs` is near 250 lines, so a new window gets its own module (reminder-window.cjs, the lag-window.cjs pattern).
- The diary's vector ids hash the row's text (embed.cjs rowId), so pass the rows unchanged to recall.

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
