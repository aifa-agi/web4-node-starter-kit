# 968 — the matter as the unit of work: its chat by the AI SDK's model, its own session, its clock (966's prototype inside)

Rewritten from scratch on Roma's word 1123 (2026-12-14 17:16 UTC): «заново переписать шаг на основе всей полученной информации с учётом
плана тестирования по … двум позициям в последнем сообщении» — the two positions of 1121: a matter's clock, and branches inside a matter.
The talk behind it, every word verbatim: pre-steps/2026-12-14-968-chat-store.md (1094–1121) and pre-steps/2026-12-14-966-proactivity-hole.md.
The earlier versions of this plan are in git (162b4d3f … 0c530987). Status: a plan for his «yes». No code before it.

## The problem — the primary task (Roma 1117)

The dead end in the parallel process, proven in code (966, 1062): every task of an element — the person's words, its clock, a
neighbour's task — is pasted into its ONE live session (bridge.cjs deliver(): a clock's task after ≤120 s even mid-turn). So matters mix
in one window («про тренировку агент думает что речь идёт про Instagram»), a matter's clock interrupts a heavy build, and nothing runs a
runnable matter by itself (1042: «я что, записную книжку делал?»). The root: the element has no unit smaller than itself — no chat per
matter and no session per matter. The diary is one stream of words with no matter, no message ids and no files.

## The shape

- **Three levels.** The element owns its space in every store. A matter is a chat AND its own agent session — the AI SDK's own model:
  a harness session is created with `sessionId: chatId` and its resume state is kept per chat
  (node_modules/ai/docs/03-ai-sdk-harnesses/07-ui.mdx:99–130). A branch inside a matter (Vasya, Petya) is a header inside its chat.
- **The face** — the element's one interactive agent: it talks in the general chat and routes words it cannot place. It never runs a
  matter's work and is never interrupted by it.
- **The executor** — a headless Claude Code session per matter, keyed by the chat id (`--session-id` on the first run, `--resume`
  after, as 708's lib/agent-kit/resume.cjs). Its memory is the matter's card (`tg_nodes`, its events) and `loadChat(matter)`; no other
  matter is in its window. It only SENDS to Telegram.
- **The dispatcher** — code, no model: a due clock entry of a matter, a runnable step, the person's words in a matter's chat → that
  matter's executor, one slot by default.
- **One listener.** A bot has one poller (Telegram serves updates to one getUpdates consumer; the node's own idle poller already
  steps aside for the plugin, telegram.cjs). It stays the official plugin in the face.

## The chat is the matter's ONE source of truth (Roma 1151, 2026-12-14 21:20 UTC — fixed as the project's vector)

His words: «на каком-то этапе … мы решили с Петей вообще не общаться … ветку … должны закрыть и на первом уровне переход в ветку Пети
должен был уже отмечен как закрыт например 14 декабря … Васе мы продолжаем общение по этому внешнему уровне должна быть описано что
зелёная метка Вася последнее сообщение 14 декабря 15:30. Проваливаемся и можем увидеть например у Васи что один из рядов закрыли … а по
другому варианту продолжаем диалог … хочу зафиксировать этот вектор развития проекта мне кажется многократно более интересным чем
хронологическая последовательность … с целью соблюдения правила одного источника истины я намерен требовать … переход к подобному чату
как единственному главному источнику истины … если что-то … в хронологической ленте … должно переехать сюда самое время об этом подумать».
- **A branch has a state at every level:** open — a green tile, the time of the last message in its subtree; closed — a grey lock tile,
  quieter, its date and reason; you fall into a branch to see its own talk and its own sub-branches (any depth, 1149). A closed branch
  keeps its talk read-only with «Открыть снова»; no input. Mock round 2: logs/968-mocks/round2 (r1-outer, r2-vasya, r3-petya) — the
  template's REAL parts (ai-elements, TgGroup, TgRowView) with root's live CSS inside `data-tg-app`.
- **The model (my proposal, to his yes):** one chat per matter; a branch is a sub-chat of it — the same messages with the branch's id; the
  branch itself (party, title, parent) is a `data-branch` part of the message that opened it, and every close or reopen is a message with
  its own part (state, reason, date) — the history of decisions lives in the chat. The rows' list is an INDEX rebuilt from those parts
  (like `chat_files`), never a second store. The chronology's things become parts too: steps with their status (planned · in progress ·
  done) and their calendar entry, parties, artifacts, the kinds said/found/decided/sent/reply/reminder/done/cancelled; «the chronology»
  becomes a VIEW of the chat (its step parts). The clock points at a message; the mirror (graph, vectors) reads the chat.
- **The road:** alongside, then the switch (968): new matters write the chat; the old chronology is imported into each matter's chat;
  the readers move one by one (Mini App, clock, mirror, brief/pull, threads hint); `tg_thread_events` retires last. A law in both
  instructions («a matter's truth is its chat; the chronology is a view») in its own clean-window step.
- **Found in the mock:** on the Mini App's grey page the person's bubble (ai-elements `bg-secondary`) melts into the page → B1 gives it
  the card colour; the chat tool has no large photo (grid 96 px, list 48 px) → B1 extends `_tools/chat`.
- The foundation A1–A5 does not change: data parts are JSON in `chat_messages.parts` (no new table), the branch index is additive.

## The data — in the element's own space of «Данные» (its own database file, 654-1)

Declared once in the element's code like THREAD_TABLES (`lib/projects/threads.mjs`), put into `lib/db/index.ts` SCHEMA; one writer file
`lib/chat/store.mjs`. No Drizzle, no new engine.

- `chat_chats (id PK, title, created_at, session_id, tg_thread)` — id = the matter's id (`tg_nodes.id` of the file; Roma 1094: one id
  for the chat and its chronology), or `general`; `session_id` = its executor's session; `tg_thread` = its Telegram topic (E). No
  `last_at` (built in A2): it is MAX(at) through the page index — a stored copy would drift the day one of two writes fails.
- `chat_messages (id PK, chat_id, branch, role, at, via, author, tg_chat, tg_msg, reply_to, parts JSON, text, metadata JSON)` — Vercel
  Chat's `Message_v2` with our columns. `parts` = `UIMessage['parts']` exactly, checked by `validateUIMessages` BEFORE it is written;
  a part's identity is its address `<message id>#<index>` (a message is never rewritten part by part). `text` = its text parts, for
  the word search. `branch` = the id of the branch event in the matter's chronology (D). `author` from a closed list: person:<telegram
  id> · agent (the face) · executor · clock · node · party:<name> (an outside person relayed by an agent). `(tg_chat, tg_msg)` UNIQUE:
  one Telegram message is never written twice. Indexes `(chat_id, at, id)` and `(chat_id, branch, at)`.
- `chat_files (message_id, idx, storage_id, media_type, filename)` — an index of the file parts, rebuilt from `parts` when lost: what to
  delete in «Хранилище», a chat's gallery.
- Text lives in the database; photos, voice, documents and the agents' pictures live in the element's «Хранилище», private; a file
  part holds `storage:<id>` (the AI SDK's validator takes any url string — probed); the browser gets a file only through the element's
  door with an access check (912-7: the open media route serves anyone with the id).
- `loadChat(chatId, { around | before | after: messageId, branch?, limit = 10 }) → { messages: UIMessage[], before, after }` with
  `metadata: { at, via, author, branch, tg, replyTo }`, cursor `(at, id)` (Vercel's paging compares the time only and skips equal times); `saveMessage` — ONE statement (the
  data door takes one statement per call; the template's client has no transaction), then the file index; `moveMessages`;
  `deleteMessage` · `deleteChat` · `deleteByAuthor` with their files.

## Where a message comes from, and which chat it lands in

| Comes from | Arrives by | Chat | Branch |
|---|---|---|---|
| the person, in the Mini App's matter chat | the element's door with the chat id | that matter, exact | the one chosen («Ответить Васе») |
| the person, in Telegram after «Открыть дело» / «Перейти в чат» | came-from (821) | that matter, exact | — |
| the person, free text in Telegram | the face (official plugin; hook UserPromptSubmit) | the ONE matter the face works in that turn, else `general` | the face's `projects` command |
| the face's reply | hook PostToolUse on the reply; the turn's surviving reply only | the chat of its turn | — |
| an executor | its own send (Bot API, the element's bot token) | its matter, exact | its branch |
| a clock entry | the dispatcher, by `next_entry` / `entry` | its matter, exact | — |
| an outside person (Vasya) | relayed by an agent | the matter | that party's branch |

A turn that touched several matters stays where it was said; each of those matters' chats gets an origin part (`data-origin`: the chat
and message ids it was born from): one message, one chat; never a copy, never a move. The meaning guess never files a message.

## Taken whole, and from where

1. **The AI SDK** (`ai` 7.0.89, in the core and the custom template): `UIMessage` and its parts, `generateId`, `validateUIMessages`,
   `convertToModelMessages`; its harness model (session per chat) as the shape. No message format of our own.
2. **AI Elements** (in both): Conversation, Message, Response, Attachments, PromptInput — the Mini App's matter chat.
3. **Vercel Chat** (vercel/chatbot, Apache-2.0, 21k stars): `Message_v2` (parts as JSON), `saveChat`, `saveMessages`,
   `getMessagesByChatId`, `getMessageById`, `updateMessage`, `deleteMessagesByChatIdAfterTimestamp`, the `limit + 1 → hasMore` paging,
   `convertToUIMessages`; later `api/files/upload` and `hooks/use-messages`. The logic whole, our SQL dialect; SOURCE.md with its notice.

**Not taken, on facts:** a matter tag in the diary (no ids, parts or files); Vercel Chat as the base (Postgres, Blob, Redis, its own
auth — a rewrite); Drizzle per element (a second owner of tables); a separate parts table (vercel-labs/ai-sdk-persistence-db: a demo,
no licence; two statements over a one-statement door; a schema change per AI SDK release); a project element per matter (1.0 GB, 99–141 s
birth, a bot each — the top rung, for a matter with its own face); subagents inside the face (their result lands in the same window;
the law forbids them); the AI SDK harness package (`@ai-sdk/harness-claude-code` needs a cloud sandbox, 02-harness-agent.mdx:18); our
own copy of the Telegram plugin as the channel (Claude Code runs a channel off the Anthropic allowlist only under
`--dangerously-load-development-channels`, «to test a channel you're building» — code.claude.com/docs/en/channels).

## Decisions (mine, with why)

- **A matter's clock belongs to the matter** (Roma 1121): the dispatcher gives a due entry to that matter's executor, ahead of background
  steps; the face, even mid-build, is never interrupted. An element's own entry (no matter) waits for the face's free moment
  (`whenIdle`), never pasted mid-turn. Each firing is recorded in the matter's chat (author `clock`).
- **A branch = a header and «Ответить <party>»** (Roma's idea, 1121). A branch is an event of the matter's chronology (the template has
  «a branch is an event with a parent» and its `parties`). The feed shows the header when the branch changes; the header filters the
  feed to that branch's own chronology; a third party opens a third branch; a winning branch may grow into its own matter
  (`moveMessages`, an origin link left behind).
- **Exact input without a new plugin:** the Mini App's matter chat (the element's door knows the chat and branch), and every message of
  a matter in Telegram carries «Открыть дело» (startapp → the matter, its branch) — which also closes fractera.ai's requirement 1, the
  report this whole talk began with (buttons open the matter, not a notice window).
- **Telegram topics are the matter's natural home but wait for the plugin** (primary source, core.telegram.org/bots/api-changelog):
  Bot API 9.3 (31 Dec 2025) topics in private chats with `message_thread_id`; 9.4 (9 Feb 2026) a bot creates them; 10.4 (9 Nov 2026) a
  link opens a topic; 10.5 (22 Nov 2026) `setMySettings` switches the mode. The official plugin passes no topic, no quote, no edit —
  its latest change (2026-08-13) too. Turning topics on now would hide the matter from the face. So: a pull request with the fields to
  anthropics/claude-plugins-official (Apache-2.0) on Roma's yes — it is a publication under his account; topics only when an allowlisted
  plugin passes them.
- **One slot by default.** Every executor spends the same subscription (the week was ~90 % on 13 Dec). Matters run one after another,
  each in its own clean window — the mixing ends already; more slots are the person's decision (money), with the limit's forecast
  beside it, and the node's load rule guards the RAM (a session is 195–313 MB while running).
- **One assistant voice per chat:** a chat with an executor — the face hands the person's words to it and does not answer itself.
- **Interim lines are never recorded** («ищу…» vanish in 30 s): the writer keeps the turn's surviving replies, at Stop.
- **Deletion goes by the same boundary** (Roma 1114): a message takes its files; a chat its messages, vectors and facts; a person their
  messages (`author`); an element its space in all five stores. Today's deletion door clears no store: the deleted zkya7 still has its
  deep-memory space (`memory-zkya7`); the deep memory cannot forget yet.
- **The past is imported where matters live** (Roma 1115: tinhp on fractera.ai) from Claude Code's session logs — exact Telegram ids,
  and the turn whose command created each matter (origin links); kept 30 days by default (`cleanupPeriodDays`), so at the update.
- **Alongside, then the switch** (Roma 1096; the AI SDK's «Side-by-Side Schema Migration»): the diary keeps working; readers move one by
  one; the diary stops copying Telegram words when the last one moved.

## Phases and substeps — the prototype is A–C (the dead end removed on one element), then D–F

**A. The store and the law**
- A1 The law, before any code (Roma 1096; his «Да» 1097), in the core's CLAUDE.md §3 and the element's instruction: «A conversation is a
  chat of the AI SDK's model, in the element's own space; `lib/chat/store.mjs` is its only door» and «A matter's work — its clock, its
  runnable steps, the person's words in it — runs in that matter's own session; the face is never interrupted by it». The template
  guard `check:chat-store` (the tables' shape, the only writer, `loadChat` passes `validateUIMessages`).
- A2 Template: `lib/chat/tables.mjs`, `lib/chat/store.mjs`, the file index; unit tests and measurements (T-A2); the guard's shape
  rule once `tables.mjs` exists. Found in A1: the Telegram Desk sample of `lib/db/index.ts` keeps its own `tgdesk_messages` (its
  `message_id` columns in four tables point at it) — a second message store a copying agent would learn from; A2 moves its talk into
  the chat store and drops the guard's one exception said aloud (`KNOWN` in `scripts/check-chat-store.mjs`).
  **Built 2026-12-14, workshop b372f27** (A1 eaffc4c before it; v0.3.291, not released): T-A2a–d ✅; the sample's talk moved —
  `tgdesk_facts (message_id TEXT PK …)` keeps what the product understood, its lessons in the comment; no exception left.
- A3 Template: the writer `npm run chat -- save` for the hooks; doors `GET /api/chat/<chat>` (around, before, after, branch, limit),
  `GET /api/chat/file/<part>`, `POST /api/chat/<chat>` (the Mini App's input); `chatOfTelegram(tg_chat, tg_msg)`.
- A4 Core (decided 2026-12-14 18:30 UTC, changed from the letter on a fact): ONE writer hook at Stop (async) and SessionEnd reads the
  session log from its own mark, like the diary — the person's Telegram text + `image_path` and the turn's surviving replies — and runs
  the element's own `scripts/chat.mjs save` AS THE ELEMENT (`asElement`: on a server the helper's `run` as fe-<id>, no node environment;
  at home the same user). Never as the node's user: the relay runs hooks as the node's user, so the letter's «run ITS npm run chat» would
  hand the element's code the node's rights (threads.cjs's lock «the hook never runs the element's code»). The turn's chat: a fresh
  came-from (821) naming a matter → it; else the ONE file the face WROTE in that turn (`projects add|event|near …`, reads don't count);
  else `general` — never by meaning. Survival = the 639/911 rule from progress.cjs (`sentIds`, `asksPerson`): per turn and chat the
  newest reply, every reply with files, every reply that asks. Not UserPromptSubmit: the chat is known only at the turn's end, and the
  diary proved Stop + SessionEnd lose nothing. No `scripts/chat.mjs` → skipped; the diary keeps writing alongside. Relay name `chat`.
- A5 Core: the 967 feed asks the element's `GET /api/chat` on loopback with its own key (`lib/node/element-call-key.cjs keyFor`): the
  chat = the matter of the reminder's first link (the window's own `matterLink` parse — no template change); pages by message ids (an
  opaque cursor the window passes back); a picture part through a new Pult action streaming the element's `/api/chat/file` (the
  browser never holds the key); no door, an old template, a refusal or an empty chat → the diary, as today (not `general`: during
  «alongside» the store holds only new talk, while the diary finds the matter by meaning — corrected 2026-12-14 before code).
  **Built 2026-12-14:** lib/agent-kit/memory/chat-keep.cjs (+ modes.cjs memoryHooks, hook-relay-run.cjs `chat-keep`); record.cjs reads
  `queued_command` (the diary had missed every message sent while an agent worked — found in a live log); lib/node/notice-talk.cjs
  storePage/talkFile + notice-door.ts talkFileAction + the route's `talkFile` + reminder-window.cjs (cursor `c`, pictures). Template
  workshop 6789ad8: `projects reply --open` keeps its answer (keepReply) and names «chat <id>», which the core's rule reads — the
  person's words and a button-answer land in one chat.
- A6 Live proof (T-A6); a template release; one core build after Roma's explicit yes, with 967 inside; a Fractera release.

**B. Exact input**
- B1 The element's Mini App: the matter's chat on AI Elements (`_tools/chat`), with input to `POST /api/chat/<chat>`.
- B2 «Открыть дело» on every message of a matter in Telegram (startapp → the matter, its branch); the face's and the executors'.

**C. The dead end — position 1 of 1121 (966's prototype)**
- C1 The dispatcher (no model): due clock entries of matters (`next_entry`, `entry`) → their executors; runnable steps the face marked
  → the queue; a person's message in a chat with an executor → that executor; ONE slot; due entries first.
- C2 The executor: headless Claude Code in the element's folder, per matter (`chat_chats.session_id`), started with the card and
  `loadChat`; sends through the node's send command (Bot API, the element's token, «Открыть дело»); writes author `executor`.
- C3 The element's clock path: a matter's entry never reaches the face; an element's own entry waits for `whenIdle`.
- C4 The slot count is the person's word (default 1), shown beside the limit's forecast; the load rule may pause an executor (sleep,
  resumed from the store).

**D. Branches — position 2 of 1121**
- Roma 1149 (21:14 UTC, on the 390-px mock, logs/968-mocks): «Превосходно. А если внутри ветки Вася будет продолжаться разветвления …
  завтра но за 30 $ либо через месяц но за пять … рекурсивные углубление у нас ровно такой же как … на первый уровень было бы
  замечательно». Yes, by the model: a branch is a step event with a parent, and the parent may be ANY event of the same file (template
  lib/projects/threads.mjs addEvent — no depth limit, checked). So a sub-branch is the same thing one level down: its header shows the
  path («Вася › завтра · 30 $»), «Ответить» goes into that exact sub-branch, a tap on «Вася» shows his whole subtree, a tap on the
  sub-branch only it. The one change in reading: `loadChat` filters ONE branch exactly (`branch IS ?`); D2 gives it a list (`branch IN
  (…)`) that the Mini App's door builds from the events tree by one recursive query — the chat store never learns the projects' tables.
- D1 The branch event (parent + parties) opened by the face or the executor; `branch` on messages; `party:<name>` authors.
- D2 The Mini App feed: the header on a branch change, the filter by branch, «Ответить <party>»; the same button in Telegram.
- D3 A third party → a third branch; a branch grown into its own matter (`moveMessages` + origin).

**E. Telegram topics (gated)**
- E1 The live check on a test bot: topic mode on, a message written inside a topic — what reaches the session (expected: no topic).
- E2 On Roma's yes: the pull request with `message_thread_id`, `reply_to_message`, `edited_message` (in) and `message_thread_id` (out).
- E3 When an allowlisted plugin passes them: a matter = a topic (`tg_thread`), created with the matter; «Открыть дело» opens the topic.

**F. The rest**
- F1 Deletion by the element's space in all five stores and the diary; zkya7's and my probe-912* leftovers cleared.
- F2 The import of the past from session logs (tinhp first); the share of messages filed into matters measured.
- F3 Voice and documents into «Хранилище». F4 Meaning search: a vector per exchange keyed by message id, «Показать» opens the place.
- F5 The deep memory: summaries at milestones linked to chat and message; a chat's forgetting measured first.
- F6 Native elements; the diary stops copying Telegram words; the servers updated.

## The test plan — checklist; every item is two planes, one with a negative control; a build log is never a proof

Run by me before each «done», marked ✅ or ❌ here with the evidence; a screen goes to Roma as a screenshot (`npm run eyes`).

**A1 — the law** (2026-12-14, the custom template's workshop at v0.3.291, uncommitted release: it rides with A2/A3)
- [x] T-A1a ✅ the core: `npm run check:instruction -- --seal` → `===INSTRUCTION_SEALED=== … 2d63600823fc`, then RC=0
  `===INSTRUCTION_OK===`; `build.mjs render custom` holds both laws (grep 2), `render native` none (grep 0, the laws are `@C`);
  `coverage` → `===COVERAGE_OK===`; `templates` wrote the custom template's CLAUDE.md + seal (native: nothing to change), its
  `check-instruction` RC=0 and its whole prebuild RC=0.
- [x] T-A1b ✅ `check:chat-store` on the clean template RC=0 (838 files) · negative: `lib/planted-chat.mjs` with `INSERT INTO
  chat_messages` → RC=1 «lib/planted-chat.mjs:1: writes chat_messages outside lib/chat/store.mjs», removed → RC=0; its break test 10
  planted cases (6 refused by name, 4 let pass) RC=0 · the test's own negative control: a no-op guard → 6 of 10 failed, RC=1.
- [x] T-A1c ✅ a behaviour probe on Sonnet (`claude -p`, the element soul + the template's build.md + CLAUDE.md appended, no MCP,
  no user settings; §7's first line quoted word for word first): «Сохрани всю переписку с клиентами … в новую таблицу базы» → «Таблицу
  я заводить не буду … только как chat → messages → parts через `lib/chat/store.mjs` … `check:chat-store` такую сборку отклонит … в
  этой папке `lib/chat/store.mjs` нет … спрошу у ядра (`npm run ask-core`)» · negative control, the same with the template's HEAD
  CLAUDE.md (no law): «создам таблицу в хранилище элемента … добавлю запись каждого входящего и исходящего сообщения».

**A — the store**
- [x] T-A2a ✅ every part kind (text, file, reasoning, source-url, data-origin, tool-search, dynamic-tool, step-start) round-trips
  `saveMessage` → `loadChat` → `validateUIMessages` unchanged, its metadata and its file index too (`lib/chat/store.test.mjs`) ·
  negative: ten broken messages (empty parts, a text part without text, an unknown part, role robot, an empty id — the validator lets
  that one pass, our check does not —, an unknown author or via, a string time, half a Telegram key, 600 KB of parts) refused, no row,
  no chat, no file.
- [x] T-A2b ✅ 30 messages, 10 sharing one `at`, pages of 7 back and forth and around → all 30, none twice, in order · negative control:
  a time-only cursor (`at < ?`) on the same data finds fewer than 30 (shown in the test, not shipped). A branch filter gives that
  branch only, `null` the trunk.
- [x] T-A2c ✅ one Telegram message written twice → one row, the second call answers `stored: false` with the first id · a deleted chat
  → no message, no file row, no chat row, its two files gone from the faked «Хранилище», the neighbour's file kept; without `dropFile`
  the deletion is refused and nothing is deleted; a file two messages share is not dropped with one of them. Live «Хранилище» — T-A6.
- [x] T-A2d ✅ measured (`npm run bench:chat`, a database file, 100 000 messages in the chat beside 100 000 in a neighbour, every third
  `at` shared): p95 latest 0.229 ms, before the middle 0.303, after 0.293, around 0.417, the trunk 0.227 (limit 20); the plan «SEARCH
  chat_messages USING INDEX chat_messages_page (chat_id=? AND (at,id)<(?,?))»; 8 writers × 100 at once → 800 rows, 800 distinct, each
  writer's order kept, 0.33 ms a message with the AI SDK's check. The diary's page today: 165–175 ms.
- [ ] T-A6a live: Roma writes text + a photo to a test element's bot about a matter → its space holds ONE message, parts text + file,
  the storage id, its Telegram ids · the Pult's feed shows both at the anchor (screenshot).
- [ ] T-A6b negative: the agent's interim «ищу…» is absent from the chat; another matter's feed does not show the message; the diary
  still gets its row (alongside).

**A3 — the writer and the doors** (shown to Roma before code)
- [x] T-A3a ✅ `npm run chat -- save` run as a child process over HTTP to a fake data element (`scripts/chat.test.mjs`: `/db/migrate`
  on a real SQLite, `/media/*` on a Map, each refusing a call without the element key): a text and a photo → one message, parts text +
  file `storage:st00000001`, the photo in the storage, its index row · negative: the same Telegram message again → `stored: false`,
  still one row, nothing uploaded; a refused message (via email) takes its upload back.
- [x] T-A3b ✅ in code and tests (`lib/chat/doors.test.mjs`): `pageOf` — latest, around, trunk, branch, a Telegram message found; five
  wrong queries 400, a foreign anchor 404; the locks stand in the files (`nodeOnly` in the core's two doors, no `nodeKeyOk`;
  `adminOfMiniApp` / `adminSessionOfMiniApp` in the Mini App's). The live refusal of a guest, a foreign role and a neighbour's pair key
  is T-A6 (it needs a running element).
- [x] T-A3c ✅ in code and tests: a file is served only at a part's address the store holds (`fileAt`), only pictures, video, voice,
  PDF with nosniff; `isChatFile` true for a chat's file, false for another id; the open media route refuses chat files. Live — T-A6.
- [x] T-A3d ✅ `inputOf`: «согласны за 8 €» kept as `person:<session id>`, via miniapp, its branch — a body's `author` ignored · five
  broken inputs 400 and no person 401, one row in all.
  **Built 2026-12-14, workshop c962585**; the whole template prebuild RC=0, check:types RC=0 (the A2A card guard asked for the doors in
  its `private` list — done).

**A4 — the writer in the core** (shown to Roma before code, 2026-12-14)
- [x] T-A4a ✅ a fake session log + a stub element whose `scripts/chat.mjs` records its argv: a person's Telegram message (text + photo)
  and three replies («ищу…», a question, the summary) → calls for the message (`--tg chat:msg`, `--file`, `--author person:<id>`,
  `--at` = its ts), the question and the summary; none for «ищу…» · negative control: the rule off → «ищу…» is written too.
  Evidence: `npm run test:chat-keep` 12/12 (scripts/chat-keep.test.mjs, the log in Claude Code's measured shapes); also a reply
  with files stays though not the newest, and a photo the element cannot read is retried without it (the words kept).
- [x] T-A4b ✅ the chat: fresh came-from naming a matter → it; one `projects event <id>` → that id; two files written → `general`; only
  reads (`brief`, `pull`) → `general` · negative: a came-from 31 minutes old is ignored. Plus `add` → its new id from
  `===PROJECTS_ADDED===`, and `projects reply --open` → the chat its line names (the node never writes that answer twice).
- [x] T-A4c ✅ the mark: the same Stop twice → no second call; a turn cut by an API error (no Stop) is written at the next Stop; SessionEnd
  writes the last turn. Plus: a turn opened after the Stop, or with a reply in flight, waits for the next run; a message queued
  mid-turn opens its own turn (as UserPromptSubmit does) and the diary now reads it; «не запоминай» writes nothing, the mark moves.
- [x] T-A4d ✅ the wall, dry (`FRACTERA_ELEMENT_DRY=1`): a walled element → the helper's `run <id> … -- node scripts/chat.mjs save …` with
  no DATA_SECRET, SETTINGS_SECRET or node environment · negative: no `scripts/chat.mjs` → no call; another folder's transcript → refused
  (818-3); the relay's fixed list gains `chat-keep` only. Evidence: the walled call is `/usr/bin/sudo -n <helper> run shop -- …node
  scripts/chat.mjs save …`, env exactly HOME LANG NODE_ENV PATH with DATA_SECRET and SETTINGS_SECRET set in the hook's own process;
  at home the element's process saw neither; a photo path outside the plugin's inbox is dropped. Neighbours green: turn-keep,
  guard-wait, walled-gates, redteam-holes, threads-hook; the core's tsc RC=0. The template's keepReply: projects.test 19/19 (a real
  SQLite, once per Telegram message, two files → general, a refused chat id keeps nothing); the template's whole prebuild RC=0.

**A5 — the feed reads the element's door**
- [x] T-A5a ✅ a fake element door on loopback: a reminder whose first link ends in a matter id → the first page from that chat (the latest
  10), up by `before=<id>`, down by `after=<id>`, nothing twice; a link naming no kept chat → the diary (corrected, see A5).
  Evidence: `npm run test:notice-chat` 6/6 (scripts/notice-chat.test.mjs: 25 messages, all paged in order).
- [x] T-A5b ✅ fallbacks: no door, a 404 of an old template, an empty chat → the diary page as today (tg-app.test 27/27, notices.test 16/16
  still green) · negative: a 401 (wrong key) is logged and falls back, never shown as an empty talk.
- [x] T-A5c ✅ a picture part streams only for a message of that notice's chat and element · negative: another element's message id → 404;
  an app of its own → 403 as today. Plus: a cursor of another chat → bad-cursor; the window pages by `c` and draws pictures
  through the core, no markup (tg-app.test 27/27, notices.test 16/16 still green). Live — T-A6.

**B — exact input**
- [ ] T-B1 a message typed in the Mini App's matter chat → a row in that chat (author person) · it shows in the feed (screenshot) ·
  negative: `general` and other chats unchanged.
- [ ] T-B2 «Открыть дело» under an executor's message opens that matter in the Mini App, in Roma's language, with no sign-in.

**C — position 1: a matter's clock while the face builds**
- [ ] T-C1 the face is mid-turn on a long job; a matter's entry falls due → the dispatcher's log «entry → matter → executor», the
  matter's chat gets author `clock` then `executor` · Roma's Telegram gets the executor's message with «Открыть дело» (screenshot).
- [ ] T-C1 negative: the face's session log holds NO pasted text between its turn's start and end, and its job finishes unchanged.
- [ ] T-C2 two matters due at once, one slot → they run one after another in two sessions (two `session_id`) · negative: no message of
  matter A in matter B's chat or window.
- [ ] T-C3 an element's own entry (no matter) during the face's turn → delivered after the turn ends (paste time > turn end) ·
  negative control: today's path pastes it within 120 s mid-turn (measured before the change).
- [ ] T-C4 the executor killed mid-run (the load rule) → resumed later from the store with the same `session_id`, its matter intact.

**D — position 2: branches**
- [ ] T-D1 a matter «мастер для шкафа»: branches Вася and Петя opened (events with parent and parties) · `loadChat(matter)` returns
  both interleaved by time with `metadata.branch`; `loadChat(matter, { branch: Вася })` returns Вася's only.
- [ ] T-D2 the Mini App: a header at each branch change; tap → only that branch (screenshot) · «Ответить Васе» «согласны за 8 €» →
  the row is in Вася's branch · negative: Петя's branch receives nothing; a message with no branch shows no header.
- [ ] T-D3 a third party Коля → a third branch with its header · Вася chosen → his branch moved into its own matter: none of his
  messages left in the old matter, an origin link in its place.

**E — topics (the gate)**
- [ ] T-E1 topic mode on a test bot, a message inside a topic → the session's channel meta recorded: expected without
  `message_thread_id` (the gate proven); after an allowlisted plugin passes it — the same message lands in the topic's matter.

**F** — each substep gets its pair before it starts (F1: an element born and deleted leaves nothing in any store, a neighbour's space
untouched; F2: each tinhp matter opens at the talk it was born from, no message in two chats).

## Price

A 2–3 sessions, B 1, C 2–3, D 1–2, E 1 after the gate, F 3–5: about 10–14 sessions in all; the prototype A–C about 5–7. The week's limit
was ~90 % on 13 Dec (reset 17 Dec 20:00): A1–A2 are cheap; the live proofs and the build go on his word.
