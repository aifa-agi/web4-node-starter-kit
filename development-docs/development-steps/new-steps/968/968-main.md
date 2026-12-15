# 968 — the matter as the unit of work: its chat by the AI SDK's model, its own session, its clock (966's prototype inside)

Rewritten from scratch on Roma's word 1123 (2026-12-14 17:16 UTC): «заново переписать шаг на основе всей полученной информации с учётом
плана тестирования по … двум позициям в последнем сообщении» — the two positions of 1121: a matter's clock, and branches inside a matter.
The talk behind it, every word verbatim: pre-steps/2026-12-14-968-chat-store.md (1094–1121) and pre-steps/2026-12-14-966-proactivity-hole.md.
The earlier versions of this plan are in git (162b4d3f … 0c530987). A1–A5 built in code (below). **Re-planned 2026-12-14 ~21:45 UTC
around Roma 1151 «the matter's chat is its ONE source of truth»: phases B and D rewritten, phase G (the chronology into the chat) added,
the order changed.** **ACCEPTED — Roma 1173 (2026-12-14 22:11 UTC), on the plan card 9a8e1b30 and the talk 1162–1172 about artifacts (G1a): «Ну что стартуем давай с тобой сделаем шикарные грандиозные вещь лучше всех хотя видимо этап у нас проект с тобой не знающая аналогов».** Open inside G1a: the private/public switch per artifact or per project (my leaning: per artifact).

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
- **The model (re-planned 21:45 UTC, to his yes):** every fact about a matter that changes in time is said in its chat as a PART of a
  message, never a row of its own. Our parts are a closed list of the AI SDK's data parts, checked by `dataSchemas` (zod 4.3.6 is in
  the template) inside the same `safeValidateUIMessages` call before a write — a broken part leaves no row:

  | Part | Its data | Written by |
  |---|---|---|
  | `data-branch` | `{ id, title, parties[], parent }` — a branch opened; its message is the branch's first | the agent: `npm run chat -- branch open` |
  | `data-branch-state` | `{ branch, state: open \| closed, reason }` | his «Закрыть» / «Открыть снова» (author person); the agent from his words (`branch close`) |
  | `data-step` | today's event whole: `{ id, kind, status, text, task, entry, parties[], happenedAt }` | `projects event`, the clock (912-5), near (918), the Mini App's next |
  | `data-step-status` | `{ step, status, got, result }` | `projects step`, the clock's arrival |
  | `data-matter` | `{ state: open \| waiting \| done \| cancelled, reason }` | `projects state`, the Mini App |
  | `data-next` | `{ text, entry }` — the next step and its calendar entry | `projects next`, `add`'s first check |
  | `data-artifact` | `{ id, v, title, tool, change }` — a version made; its body stays in `tg_artifacts` (a document at its own address, G1a) | `projects artifact`, `artifact edit` |
  | `data-place` | `{ name, lat, lon, source }` | places (918) |
  | `data-origin` | `{ chat, message }` (A2) | the writer |

  A step's photos and videos are file parts of its message (`storage:<id>`, in `chat_files`). A change is a NEW message, never an edit:
  the history of decisions IS the chat («закрыта 14 декабря» is a message of 14 December). The calendar stays time's one truth
  (`data/cron.json`): a part holds only an entry's id, as a file does today.
- **The index — rebuilt from parts, never a second store:** `chat_branches (id, chat_id, parent, title, parties, message_id, at, state,
  state_at, reason)`, `chat_steps (id, chat_id, branch, message_id, at, kind, status, status_at, text, task, got, result, entry, parties,
  happened_at)` and four columns of `chat_chats` (`state, state_at, next_text, next_entry`) — written only by `lib/chat/store.mjs`, one
  statement each right after its message (the data door has no transaction); `reindexChat(chat)` rebuilds them and `chat_files` from
  the parts, so a half write is repaired, never trusted. The chat store still knows nothing of the projects' tables: the map (`tg_nodes`
  — the place, the title, the folders, the gist, `last_event` as the sort's index) reads a matter's state and next step from the chat's
  index; its own `state`, `next_step`, `next_entry` stop being written (G1).
- **The chronology is a view:** a step is a card inside the chat at the moment it was made, showing its CURRENT status from the index
  (folding open into task · got · result, as the timeline does today — `_tools/thread-timeline` becomes the `data-step` renderer); a
  change of status is a small line at its own moment. The numbers (records, tasks on, today) and the brief count the step index.
- **Outside the chat, on purpose:** the calendar; the reminders by place (`tg_place_reminders` — armed objects like calendar entries;
  their arming and firing are `data-step` messages, as today's events); the artifacts' bodies; the files in «Хранилище»; the folders.
- **The road — one truth at every moment, no «alongside» for the chronology:** ONE template version switches every writer at once.
  `lib/projects/threads.mjs` keeps its functions and their shapes (`addEvent`, `setStep`, `setState`, `setNext`, `listEvents`,
  `addEventMedia` …) but writes and reads the chat; its callers (clock, near, next, places, artifacts, mirror, `scripts/projects.mjs`,
  `scripts/prototype-file.mjs`, the Mini App's `tg/_libs/threads.ts` and its doors `level`, `place`, `context`) do not change, so their
  OWN tests prove the switch. A matter's old rows are imported into its chat on its first touch (a read or a write; a message id per
  event, so twice is once) and by `npm run chat -- import-chronology --all`; then nothing reads `tg_thread_events`, `tg_event_media`,
  `tg_event_places`, and they are dropped when `--all` says 0 everywhere (G4). Only the TALK stays «alongside» the diary until F6.
- **Found in the mock:** on the Mini App's grey page the person's bubble (ai-elements `bg-secondary`) melts into the page → B1 gives it
  the card colour; the chat tool has no large photo (grid 96 px, list 48 px) → B1 extends `_tools/chat`.
- The foundation A1–A5 does not change: data parts are JSON in `chat_messages.parts` (no new table), the branch index is additive.

## The data — in the element's own space of «Данные» (its own database file, 654-1)

Declared once in the element's code like THREAD_TABLES (`lib/projects/threads.mjs`), put into `lib/db/index.ts` SCHEMA; one writer file
`lib/chat/store.mjs`. No Drizzle, no new engine.

- `chat_chats (id PK, title, created_at, session_id, tg_thread)` — id = the matter's id (`tg_nodes.id` of the file; Roma 1094: one id
  for the chat and its chronology), or `general`; `session_id` = its executor's session; `tg_thread` = its Telegram topic (E). No
  `last_at` (built in A2): it is MAX(at) through the page index — a stored copy would drift the day one of two writes fails. G1 adds
  the index columns `state, state_at, next_text, next_entry` (rebuilt from parts, above); D1 and G1 add `chat_branches`, `chat_steps`.
- `chat_messages (id PK, chat_id, branch, role, at, via, author, tg_chat, tg_msg, reply_to, parts JSON, text, metadata JSON)` — Vercel
  Chat's `Message_v2` with our columns. `parts` = `UIMessage['parts']` exactly, checked by `validateUIMessages` BEFORE it is written;
  a part's identity is its address `<message id>#<index>` (a message is never rewritten part by part). `text` = its text parts, for
  the word search. `branch` = the id of its branch (`data-branch`, D1). `author` from a closed list: person:<telegram
  id> · agent (the face) · executor · clock · node · party:<name> (an outside person relayed by an agent; D1 adds via `relay`). `(tg_chat, tg_msg)` UNIQUE:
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
| the person, free text in Telegram | the face (official plugin; hook UserPromptSubmit) | the ONE matter the face works in that turn, else `general` | the agent's `chat branch` command |
| the face's reply | hook PostToolUse on the reply; the turn's surviving reply only | the chat of its turn | — |
| an executor | its own send (Bot API, the element's bot token) | its matter, exact | its branch |
| a clock entry | the dispatcher, by `next_entry` / `entry` | its matter, exact | — |
| an outside person (Vasya) | relayed by an agent (via `relay`, author `party:Вася`) | the matter | that party's branch |
| his «Закрыть» / «Открыть снова» | the Mini App's door (a `data-branch-state` part) | that matter, exact | that branch |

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
- **A branch lives in the chat, at any depth** (Roma 1121, 1149, 1151). It is a `data-branch` part of the message that opened it; its
  parent is another branch of the same chat; every close or reopen is a message of its own; the tiles are its index. The old «a branch
  is an event with a parent» comes in by the import (G2). A third party opens a third branch; a winning branch may grow into its own
  matter (`moveMessages` of its subtree, an origin part left behind).
- **The chronology moves in one release, never «alongside»:** two writers of a matter's steps are two truths the day one write fails
  (the data door has no transaction). `threads.mjs` keeps its functions' shapes, so the callers stay as they are and their own tests
  prove the switch; old rows come in on a matter's first touch, so every read sees one history.
- **The Mini App's input waits for the executor (B3):** words typed in a matter's chat are «the person's words in it», and the law
  (CLAUDE.md §3) forbids a new path that pastes them into the face. Until C2 the person writes as today, through «Перейти в чат».
- **The tiles show what the chat holds, nothing composed:** open — the last moment of the branch's subtree and its last message's first
  line; closed — the date and «Закрыта: <reason>». No summary of a branch is stored.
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

## Limits B, D and G must not break — each with what breaks

- CLAUDE.md §3 «never add another such path» (a matter's words pasted into the face) → B1 has no input; it comes with the executor (B3).
- The data door runs one statement per call → an index row is written after its message; `reindexChat` repairs a half write.
- One writer per table (`check:chat-store`): the chat tables and their index only through `lib/chat/store.mjs`; `threads.mjs` calls
  the store, never SQL on a chat table; the map stays `threads.mjs`'s.
- `UIMessage` exactly → our parts are `data-*` with `dataSchemas`; a message the AI SDK refuses is never kept.
- 912-7: the open media route serves any id → a chat's picture only through the chat's file door (A3 built it).
- The interface laws: `parts_find` first, a found part taken whole and extended in its own file; shadcn parts; the one modal
  (AppDialog); `data-block` on every container; ≤ 250 lines a component; every text through a dictionary (`check:i18n`).
- The work lives in the custom template's workshop (`data/workshop/fractera-custom-item-starter`), never in an element's folder; a
  release by his press (the node's token gets 403 on Fractera's repositories); a core build only after his explicit yes.

**Tasks and parts (733-1, 725-7), asked of `parts_find` 21:40 UTC:** a matter's chat with pictures and paging → the core's tool `chat`
(the AI Elements family's one user), taken by `tool:take`; a photo at full width → born inside that tool in its own file
(`chat-photo`), never a copy; the tiles → the template's `TgGroup` + `TgRowView` (the mock's own parts); the reason → `AppDialog`; a
closed notice → shadcn `Card` + `Button`; a step card → `_tools/thread-timeline` (G3). Born here: `chat-photo` (B1) and the tool
`matter-chat` (D2) — a recipe of `chat`, the tiles and the header, its card first.

## Phases and substeps

**The order (changed 2026-12-14 23:45 UTC by B4-2, said to Roma; C re-planned 2026-12-15):** A6 → B1 → D1 → D2 → B4 (live) → C3 →
C1 → C2 → B3 → C4 → G0 → G1 → G2 → G3 → B2 → D3 → G4 → E → F. Why the change: his 1209 asked for the input on the matter's screen, and
the law sends a matter's words only to its own session — so the executor comes before the chronology moves; its memory until G is the
chat plus the card (`projects brief`), after G the chat alone. The earlier order and its reason:
Why: the approved mock goes live first on the store A built (B1, D1, D2 — one template release, no core build); the chronology moves in
one release (G0–G3), so the executors (C) start on ONE memory — the matter's chat — and nothing else. Releases: v0.3.292 (A, waits for
his press with the core build), then one for B1+D1+D2, one for G0–G3, one for C+B3.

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

**B. The matter's chat in the Mini App**
- B1 A matter's screen IS its chat (read): the trunk from `tg/api/chat` (A3), ten at a time up and down; a photo at full width — the
  core's `_tools/chat` taken by `tool:take` and extended in its own file (the library has only 96-px squares and 48-px rows); the
  person's bubble in the card colour (the mock's finding); the header — path, title, status line (state · «N из M веток активна»).
  Writing goes as today through «Перейти в чат» (decision above); today's steps stay under a fold «Шаги · N» until G3.
- B2 «Открыть дело» on every message of a matter in Telegram (startapp → the matter, its branch); the face's and the executors'.
- B3 (with C2) The mock's input goes live — «Сообщение в дело…», «Ответ в ветку «Вася»»: `POST tg/api/chat` (A3) keeps the words, the
  dispatcher (C1) hands them to that matter's executor, its answer lands in the same chat and branch.

**B4. Roma's corrections of the LIVE screen (2026-12-14 23:38 UTC, Telegram 1209 with three screenshots of «LOCAL-Рома 2»), verbatim:**
«Я тебе добавлю свои дефекты: во-первых слишком мелкий шрифт увеличиваем его на четыре пикселя. И не вижу возможности для начала
переписки; Вложения должны содержать реальное превью а не текст фото или ещё что-либо пить в своей презентации ты мне показывал реально ;
Артефакты и шаги должны видимо быть в реальной видимости предлагаю предложить мне для рассмотрения элемент дизайнов в котором вверху есть
не очень широкая полоска состоящая из двух кнопок слева шаги справа артефакт.; Ну и конечно же ты показывал мне стандартное поле для ввода
текста оно должно существовать в этом скриншоте; И ещё когда пользователь начинает ввести переписку о таких вещах как поломка как мы с
тобой говорили если это переписка дальше чем стандартный вопрос ответа переходит в режим проекта нужно прямо пользователю утвердительно
говорить сейчас рекомендуется перейти в обсуждение а вкладки этого проекта для этого нажмите кнопку ниже.»
- B4-1 the chat's text +4 px (the chat tool's 14 px → 18 px on the matter's screen; a prop of the tool, not a hand class);
- B4-2 the input on the screen (the mock's PromptInput) — wired with the executor (C2): the law of §3 sends a matter's words to the
  matter's own session; so the ORDER changes: mock round 3 → C (the executor with the input live) → G (decided by me 23:45, said to him);
- B4-3 real previews: a photo as the picture, a video as its frame, a document as a card — never the word «(photo)» beside a file part
  (the placeholder text is hidden when the message holds a file); the writer fix 940a83bb makes new photos real files;
- B4-4 a narrow strip on top with two buttons — «Шаги» left, «Артефакты» right — instead of the fold under the talk; first a MOCK for his review;
- B4-5 = B4-2;
- B4-6 the agent says it plainly when a talk becomes a matter: «Сейчас рекомендую перейти в обсуждение во вкладке этого дела — нажмите
  кнопку ниже», with the button under that very message (`projects reply --open <file>`; the skills proactivity / telegram-mini-app).
- B4-7 (seen by me on his screenshots: «Steps», «Dec 14 at 11:22 PM», «Upkeep · in work»). Cause found 2026-12-14 23:58: the template's
  `scripts/projects.mjs:120` builds every matter link with `LANG = --lang ?? the FIRST supported language` (`en`), never the person's
  (`data/services/<id>/channel/telegram/person.json` → `ru`); the menu button opens a bare `<site>/tg` (core `lib/node/tg-menu.cjs:64`)
  and the element's proxy picks Accept-Language there (the phone's system language). Fix in the B4 release: projects.mjs takes the
  person's language from `$TELEGRAM_STATE_DIR/person.json` when the element supports it; the core's menu button opens `/<lang>/tg`
  with the same rule.
- Mock round 3 — SENT 2026-12-14 23:56 UTC (Telegram 1217–1222, card cec2ef77 «правки или да»): bench `logs/968-mock3` (entry3.tsx,
  chat-media.mock.tsx = the proposed chat tool 1.2.0 media renderer, build.mjs with the `@/` plugin and the chat-photo redirect,
  tw3.mjs with `@source` of the bench, the theme `config/design/design-minimal-001.css` linked AFTER template.css — without it every
  token is empty, shot3.mjs). Shots: r3-0 Telegram (the agent's plain sentence, the button «💬 <title>» under it), r3-1 the matter as it
  opens (scrolled to the newest; the strip sticky at top 0–56 px, the input at 695–844), r3-2 its top, r3-3 «Шаги» (Sheet from below,
  86 dvh, the real ThreadTimeline with the next contact), r3-4 «Артефакты» (Sheet, TgRowView rows). Measured: text 18 px (--fs-lead),
  meta 14 px (--fs-small), no «(photo)», media IMG + chat-video + chat-document, no console errors. Decisions in it (mine): the strip is a
  ButtonGroup of two ghost Buttons on the card colour with an inset separator (`self-center data-[orientation=vertical]:h-5` — the
  primitive forces `!m-0`), an amber dot of the timeline's `active` tone on «Шаги» while a next contact is planned, a 16-px fade under
  the strip, the sheets open without auto-focus (`onOpenAutoFocus` prevented — a focus ring looked like a pressed button); in the
  matter's feed the agent's Telegram message keeps «нажмите кнопку ниже» without the button (said to him).
- **Roma's yes (2026-12-14 23:54 UTC, card cec2ef77):** «По-моему это просто замечательно … внутри проектов должна быть в области
  текста а экран который внутри уведомлений он просто должен иметь четыре кнопки одно из которых идёт а этот экран проекту верная я
  думаю?» — the two shots with an input were ONE screen (as it opens / scrolled to its top), said to him (1224); the 967 window keeps its
  four buttons 2×2 («Desktop», «Telegram Mini App» → this screen, «Отложить», «Выполнено») and no input. The input comes with C.
- **The code of B4 (substeps):**
  - B4-a (core) a media placeholder of the Telegram plugin («(photo)», «(video)», «(voice message)», «(document: …)», «(audio: …)»,
    «(video note)», «(sticker…)» — plugin 0.0.7 server.ts:799–885) is not kept beside a kept file (`chat-keep.cjs`), and the 967
    window's talk hides it beside a file (`notice-talk.cjs`); with no file kept the words stay — the only trace that something came.
  - B4-b (core) the chat tool 1.2.0: `size="large"` (text --fs-lead 18 px, meta --fs-small 14 px); `photos="large"` also draws a video
    by the platform's own `<video controls preload="metadata" playsInline src="…#t=0.1">` (its first frame, its length, its ▶ — no
    words of ours) and a document as a card (a tile, its name, its kind from the media type). The tool knows nothing of Telegram: the
    readers hide the placeholders.
  - B4-c (template) takes chat 1.2.0; the matter's screen: the strip (sticky; «Шаги N» with the next contact's dot — the timeline's
    active tone, its late tone when late; «Артефакты N»), two Sheets from below (the timeline with its next contact and the steps'
    actions; the artifacts' rows or the line «нет артефактов»), the talk `size="large"`, a placeholder hidden beside a file; no kept
    talk → the screen as before (no strip); inside a branch → no strip. The fold «Шаги · N» goes.
  - B4-d (template) B4-6 into the skills `proactivity` and `telegram-mini-app`: the answer that opens a matter ends with the sentence
    word for word and goes by `projects reply --open <file>`.
  - B4-e (template + core) B4-7: projects.mjs `LANG` = `--lang` → the person's (`$TELEGRAM_STATE_DIR/person.json`) when supported →
    the first supported; the core's menu button of a custom element → `<site>/<lang>/tg` by the same rule.
  - B4-f the release v0.3.294 → «Рома 2» takes it → deploy → T-B4c/d live → a 390-px screenshot of the live screen to Roma.
    **DONE 2026-12-15:** Roma 1240 «Идеально», 1242 «В работу, меня не зови» → I ran logs/968-release-b4.sh myself at 01:31: custom
    v0.3.294 (f2f662f) on GitHub, pinned 8bacfbf, offered → dqtfc took it (bbd7ada, its prebuild RC=0, no conflict), taken 242e426c,
    deployed (builtAt 01:35:43), T-B4c/d live, three live shots to Roma (1248–1251). Waits for a core build: notice-talk.cjs (the 967
    window hides «(photo)» beside a picture) — rides in the next one.
- **Roma 1225 (2026-12-15 00:00 UTC, with a screenshot of a plain Telegram chat):** «И все же я попрошу тебя стилизовать наш дизайн под
  Telegram посмотри как выглядит стандартный Telegram чат сообщения одного собеседника сообщения другого собеседника какой у них дизайн
  закругления и какой background мы сможем сделать похожее что-то? Включая хвостики на углах окошек чатов?» — my answer 1226: yes, the
  wallpaper our own gradient (Telegram's pattern is its artwork, not copied). Built into the SAME chat tool 1.2.0 (not released yet):
  `look="bubbles"` (`client/chat-bubbles.client.tsx`): both sides in bubbles, our own tail (an 11×17 curve) on the last of a run (a run =
  one side, one voice, one day), the time inside floating on the last line, the voice's name over the first bubble on the left, a day
  line between days; `ChatMessage.day` / `time` given by the consumer. Colours are roles (`--chat-in|out[-fg|-meta]`, `--chat-name`,
  `--chat-day[-fg]`, `--chat-wallpaper`) — the template's Mini App block of globals.css gives them Telegram's light look and a dark
  one (`.dark` and Telegram's dark, which the bridge now marks `data-tg-scheme` by the luminance of `bg_color`); the wallpaper is a
  fixed `::before` of `[data-tg-app]` while `[data-tg-wallpaper]` (TgFile with a talk) is on the screen — iOS ignores fixed backgrounds.
  Sent as the REAL code on the bench (logs/968-mock3 r3b-*, Telegram 1227–1231), card 0d29940d «правки или да».
- **Roma 1233 (00:13):** «правильно ли я понимаю что … при прокрутке и кнопка открыть ящик и название проекта и две кнопки шаги и
  артефакты они прокручиваются и уходят вверх?» — answered (1235): only ☰ and the big title go up; the strip sticks, the input stays;
  asked one question: a small one-line title over the strip once the big one is gone — add?
- **Roma 1236 (00:20):** «когда они заняли свою верхнее позиционирование они превратились из двух в три и кнопка гамбургер стала в левом
  углу чтобы можно было открыть гамбургер в любом положении … дай скриншот» — built (workshop, after 82f587c): the stuck strip grows ☰
  on the left (`useStuck`: an IntersectionObserver with rootMargin −1px, stuck = ratio < 1 and top ≤ 0 — the bottom of a short screen
  never counts); bench: stuck → menu|steps|artifacts, the top → steps|artifacts (negative); sent 1237–1239 (r3c-1, r3c-2). It answers my
  small-title question of 1235 his way — no small title.
- **The code of B4 as built (2026-12-15 00:20; committed 00:30 — core cc836355, workshop 82f587c, template prebuild RC=0):** core — chat-keep.cjs PLACEHOLDER (T-B4a + its negative control:
  FAIL on HEAD), notice-talk.cjs linesOf (exported, its test), the chat tool 1.2.0 (chat-photo media, chat-bubbles, `size`, `look`, types
  `day`/`time`), the looks recipe at 1.2.0, tools and parts maps, tg-menu.cjs `elementLang` (tg-app.test 27 ✓ with two negatives);
  template workshop — chat 1.2.0 taken by `lib/parts/take.mjs` (planTake/doTake with update; `tool:take` needs an ELEMENT_KEY the
  workshop has not), matter-strip.client.tsx (strip + sheets), file.client.tsx (fold gone; `chronology` — a const named `timeline`
  shadowed the words prop), matter-chat (bubbles, large, day/time, PLACEHOLDER), ui.i18n `chat.strip` en+ru, globals.css tokens and
  wallpaper, tg-bridge `data-tg-scheme`, linkLang in lib/projects/telegram.mjs + projects.mjs (projects.test 20 ✓, T-B4d with
  negatives), the B4-6 sentence in proactivity and telegram-mini-app (one line each — T-B4e grep ✓). Bench (T-B4b, the real code):
  8 rows, 7 tails, days «14 декабря»/«15 декабря», 18 px, no «(photo)», the video loads (640 px, 12 s), the pdf card, the strip
  sticky at 0, no console error; dark theme looked at (r3b-1-matter-dark.png).

**C. The dead end — position 1 of 1121 (966's prototype)** — re-planned 2026-12-15 ~02:30 UTC after B4, on the law of §3 («a matter's
work runs in that matter's own session … Today's bridge still pastes them into it (step 968 removes that)»).

**The bridge, found (2026-12-15):** the template's `lib/cron/wake.ts` `wakeOwnAgent` → the core's `POST /api/agents/wake` `{ service:
me, from: me, reason: "alarm" }` → bridge.cjs `wake()` → a live session → `deliver()` → `pasteWhenReady(live, text, { maxMs: 120_000 })`
with NO busy guard for any caller but the main agent (850-3 guards only `byMain`): pasted into the face mid-turn within ≤ 120 s. A
file's `agent-task` (912-5 `runBound`) takes the same road with the file's brief — the matter pasted into the face. That is the path C
closes; nothing else pastes a matter into the face (the Mini App has no input yet, B4-2).

**The shape, decided (mine, with why):**
- **The executor is headless** — `claude -p` in the element's folder, run by the CORE (it owns every session: the element's own Claude
  home or the node's by the same rules as `spawnAgent`, the wall, the RAM guard, the core build's stop and return, the lending ban).
  Why not a pty session like the worker `<id>--work`: a headless run ends by itself (the slot frees, nothing to close, no 60-minute
  question), has no channel and no screen to paste into, and its transcript is its session file — resumable by id. The pty road stays
  for the face and the worker.
- **Its memory is the matter only:** `--session-id <uuid>` on the first run, `--resume <uuid>` after; the uuid lives in the element's
  `chat_chats.session_id` (written by the element through `lib/chat/store.mjs` — the core never touches an element's data). Its
  preamble (`lib/agent-kit/matter.md`, appended like the mode laws): who it is, the matter's id and title, «load its chat and card
  first, do only what this run asks, speak to the person only by `npm run projects -- reply … --open <file>` (kept in this chat as
  author `executor`), never another matter, then stop».
- **The queue is the core's, per element** — it knows the slots, the RAM and the subscription; the element's dispatcher only says
  WHAT is due. Order: a due clock entry, then the person's words, then a runnable step; one slot by default (§ «One slot by default»).
- **Code speaks only to its own agent:** the door takes `service = from` = the element itself, as the alarm door does; an element can
  start only its own executor.

- **C1's shape, chosen 2026-12-15 ~03:10 UTC (mine, with why):** headless as planned — NOT a pty session under a key `<id>--matter`
  (my letter's leaning). Why: 910-2 retired every second pty key; a pty session needs the screen watchers (trust, questions, busy,
  hearing), never ends by itself and would need a close rule; `claude -p` ends with its work, skips the trust dialog, reads its task
  from stdin (no flag eats it) and writes its transcript under `--session-id`. What is shared is the ARGUMENT ASSEMBLY: spawnAgent's
  middle (settings, hooks, prompts, tools, model, effort) moves into one function `agentArgs` both use — no second copy of the rules.
  The pure logic (the job, the queue order and merge, the args of a run, the stream's result, the record) lives in
  `lib/agent-kit/matter-run.cjs` with its test; bridge.cjs only assembles and spawns (child_process, the same walled launch on a
  server — unproven there until a server runs it). A matter with a transcript → `--resume <uuid>`, none → `--session-id <uuid>`: the
  element keeps the uuid in `chat_chats.session_id` and always sends it; the core never decides a matter's memory by a flag.
- **C3 (core, with C1's build — it closes today's mid-turn paste for every alarm):** bridge.cjs `deliver()` gives the busy
  guard (`turnRunning`) to an element's own caller too (`from === element`): its alarm is pasted after the face's turn ends, never
  inside it (30 min at most, then «not pasted: the turn ran» back to the clock's journal `data/cron-runs.jsonl`). The main agent's
  rule (850-3) unchanged. Files: bridge.cjs (+ its copies by `agent-kit:update`), a unit test of `deliver`'s guard.
- **C1 (core) — the runner and its door:** bridge.cjs `runMatter(element, { chat, title, session, text, why })` — the argument
  assembly of `spawnAgent` moved into one function both use (no second copy of the rules), `-p --output-format stream-json`, no
  channel (the Telegram plugin off for the run), `--permission-mode auto`, the model of the work (`modes.launchModel`); `POST
  /api/agents/matter` (X-Node-Key, `// @api`) `{ chat, title, session, text, why: clock|words|step }` → `{ ok, started | queued: n }`;
  `GET` → running and queued; the queue in memory and `data/services/<id>/matters.json` (survives a core restart); the run's end
  (exit code, duration, the last line) into `logs/matters-<id>.jsonl` and back to the element's door `POST /api/matters/done` so it
  records the run in the chat (author `node`, only on failure).
- **C2 (template) — the dispatcher and the executor's skill:** `lib/matters/dispatch.mjs`: the clock runner sends a due `agent-task`
  that names a file (`s.thread`) to `/api/agents/matter` (never `wakeOwnAgent`); the firing is a message of the matter's chat (author
  `clock`); the first run's uuid → `chat_chats.session_id` (a store function `setSession`); an element's own entry (no file) keeps
  `wakeOwnAgent` (C3 guards it). The executor's skill `matter-executor` (own-service-props-skills, `@C` in the core's one source) — its
  loop: `npm run chat -- load <id> --limit 30`, `npm run projects -- brief <id>`, the work, `projects step|event|next`, the answer by
  `projects reply --open`. The face's skill `telegram-mini-app` learns: the person's words about a matter with an executor are handed to
  it (`npm run chat -- hand <matter> "<words>"` → the same door, why `words`), the face does not answer them itself.
- **B3 (template) — the Mini App's input:** the mock's PromptInput on the matter's screen; `POST tg/api/chat` (A3) keeps the words
  (author person, via miniapp, branch) and calls the dispatcher (why `words`); the answer lands in the same chat and in Telegram.
- **C4 (core + template) — slots and the forecast:** `npm run matters -- slots <n>` (the element; the person's word — money) → the
  core's `matters.json`; the Mini App shows «дел в работе: n · очередь: m» beside the limit's forecast (`lib/agent-kit/limits.cjs`);
  the load rule (element-power) may stop a running executor (SIGTERM; its uuid stays; the queue resumes it with `--resume`).

**The night core build, weighed (2026-12-15 04:25 UTC; before-a-build §1; Roma's «Да» at 02:37):**

| Cell | Touched | Proof before | Proof after |
|---|---|---|---|
| this computer, an element on the node's login | matterLaunch, the door, the queue at a core start | live probe outside the server (PROBE-OK → KASHTAN by --resume); matter-run.test 7/7; bridge tests 10/10 | T-C1, T-C2, T-B3 live on dqtfc |
| this computer, the face of every element and me | `agentArgs` is one assembly now — a mistake would stop every agent's start | bridge tests; my own return after this build is the proof | who came back (the return line), `npm run where` |
| an element's own alarm (no file) | C3: waits for the face's turn | bridge tests; the code path only | T-C3 live |
| a server: the gate | `/api/agents/matter` in ELEMENT_DOORS | node-key-split 40/40 (test 847 caught the miss) | the first server update |
| a server: the wall (fe-<id>) | a headless `claude -p` through walledLaunch | not proven — the same launch as the face's, args only | the first server update; a refusal goes back as a reason, the words stay in the matter |
| a newborn from v0.3.296 before this build | the field says «the core needs an update» | dispatch.test C2b (noDoor) | — (minutes) |

Rides along: 969-1 (the retired build's static one generation), notice-talk.cjs, the chat tool 1.3.2. Nothing else ready waits.

**Live on dqtfc, v0.3.297, 2026-12-15 04:42–04:48 UTC (a test matter `mxo7to7se38edbcb`, then cancelled):**
- T-B3 PASSED: the Mini App's field with a photo and a PDF on Sonnet → the run in 21 s ($0.28): it looked at the photo (the fallen lower
  drawer) and said the PDF is one blank page (it is); the answer in the same talk, author executor (logs/968-live-photo.log).
- T-C1 PASSED: the executor put work on its matter's clock; at 04:48:01 the clock started the EXECUTOR (`clock, resumed`), no
  `agents/wake` for the face in the core's log (logs/968-live-clock.log).
- T-C2b PASSED: every later run `resume true`, the talk remembered.
- Voice: the sound reached OpenAI; the NODE's OpenAI key is refused (401 bad-key, also by `npm run transcribe`), the field says so in
  words. CLOSED 2026-12-15 10:24 UTC: Roma's new key → the same bench (`NO_SEND=1`), door 200, the spoken words stand in the field, 0 errors.
- NOT live yet: the answer in the person's Telegram (tested from this computer, where nobody's Telegram is known — it stayed in the
  talk by the rule), T-C2 two matters in one minute (unit + the probe's queue), T-C3 an own alarm behind a running turn, a server's wall.
- Defect found before the first live run: the executor was given the FIRST person of the bot's list; dqtfc's bot admits two and Roma is
  the second — a private answer would have gone to the other. v0.3.297: the writer of the signed ticket only (dispatch.test C2d).

**Order and releases:** C1 → C2 → B3 → C3 → C4 — the input first (Roma, dqtfc's Telegram 16, 2026-12-15 02:11, on the live screen:
«уже третий раз переделываешь … где же сейчас область ввода текста, загрузки изображений?» — B3 carries text AND photos); C3 rides the
same core build as C1. One core build (bridge.cjs lives in the core's server) after Roma's explicit yes
(«Ухожу на сборку…»), one template release (v0.3.296) taken by «Рома 2», deployed, proven live; then the servers with a Fractera
release. Price: C3 0.5 · C1 1 · C2 1 · B3 0.5 · C4 0.5 — about 3–4 sessions; every executor run spends the element's subscription.

**Not in C:** topics (E); the chronology into the chat (G); a second slot by default; an executor for an element without the chat
store (it keeps today's alarm road, guarded by C3).

**D. Branches — position 2 of 1121**
- Roma 1149 (21:14 UTC, on the 390-px mock, logs/968-mocks): «Превосходно. А если внутри ветки Вася будет продолжаться разветвления …
  завтра но за 30 $ либо через месяц но за пять … рекурсивные углубление у нас ровно такой же как … на первый уровень было бы
  замечательно». Yes, by the model: a branch is a step event with a parent, and the parent may be ANY event of the same file (template
  lib/projects/threads.mjs addEvent — no depth limit, checked). So a sub-branch is the same thing one level down: its header shows the
  path («Вася › завтра · 30 $»), «Ответить» goes into that exact sub-branch, a tap on «Вася» shows his whole subtree, a tap on the
  sub-branch only it. The one change in reading: `loadChat` filters ONE branch exactly (`branch IS ?`); D2 gives it a list (`branch IN
  (…)`) that the Mini App's door builds from the events tree by one recursive query — the chat store never learns the projects' tables.
- Re-planned on 1151 (21:45 UTC): the branch lives in the chat itself (`data-branch`), so the recursive query runs over the store's own
  `chat_branches`, never over the projects' events.
- D1 The store: `data-branch`, `data-branch-state` with their schemas; `chat_branches` written from them; `reindexChat`; `loadChat(chat,
  { branch, subtree: true })` — the branch and every sub-branch under it by one recursive query; `branchesOf(chat, parent)` → the tiles
  (state, the last moment of the subtree, its last line, date and reason); `npm run chat -- branch open|close|reopen` for the agents;
  `relay` among the vias for `party:<name>` (the mock's «Вася · через агента»).
- D2 The Mini App — mock round 2 live: the trunk with «Ветки · N» (green: the subtree's last moment and line; grey lock: the date and
  «Закрыта: <reason>»); a branch's own screen (breadcrumb, status, «Закрыть», its sub-branches «Варианты <party>»); a closed branch
  read-only with its notice and «Открыть снова», no input; «Закрыть» asks the reason in the one modal (AppDialog) and writes a
  `data-branch-state` message (author person). The agents' skill (`telegram-mini-app`) learns to close a branch from the person's words.
- D3 A third party → a third branch; a branch grown into its own matter (`moveMessages` of its subtree + an origin part; both chats'
  index rebuilt).

**G. The chronology into the chat — Roma 1151**
- G0 The law, in its own clean window (memory cheap-law-edits), released with G1–G2 and never alone: the core's CLAUDE.md §3 and the
  element's §7 — «A matter's truth is its chat: its steps, branches, state and next step are parts of its messages; every other table
  about a matter is an index rebuilt from those parts, written only by `lib/chat/store.mjs`»; `check:chat-store` learns the index
  tables and refuses a write to the three old tables; a behaviour probe like T-A1c.
- G1 The writes become parts: `data-step`, `data-step-status`, `data-matter`, `data-next`, `data-artifact`, `data-place` with their
  schemas; `chat_steps` and the four `chat_chats` columns; `threads.mjs`'s event functions keep their shapes and go through the store;
  `tg_nodes` keeps the map only.
- G1a Artifacts (Roma 1162, 21:45 UTC: «чтобы модель никогда не могла промахнуться с чтением и записью интуитивно без лишних
  запросов»). Today (read 21:55): a write with `--id` OVERWRITES the body (no history; `version` is the renderer's semver); without
  `--id` it makes a second artifact; the brief lists none, so the agent must ask `artifacts` and `artifact-show` first; the chat holds no
  trace of an artifact unless a reply carried its button. (The address carrying the matter's group and item is NOT a miss: a matter
  never moves — `scripts/projects.mjs` has no move; corrected to Roma 22:05 UTC.) The model taken — Vercel
  Chat (vercel/chatbot, Apache-2.0): `Document` keyed `(id, createdAt)`, a row per save; `createDocument` returns `{ id, title, kind }`
  INTO the conversation; `editDocument` by an exact `old_string` (refused when absent); `updateDocument` a full rewrite. Ours: a version
  per write (`tg_artifacts` keyed `(id, v)`, the renderer's semver renamed `tool_version`); every write a message of the matter's chat
  with `data-artifact { id, v, title, tool, change }`; `npm run projects -- artifact edit <id> --old "<exact>" --new "<…>" [--all]` —
  the contract of Claude Code's own Edit tool, refused when the string is absent or not unique; a full rewrite by `--body-file`; the
  brief lists the matter's artifacts (id, title, v, address).
  **Its place — under discussion with Roma (2026-12-14 21:59 UTC).** 1165: «А где получается ты хочешь создать это в дереве компонентов
  сейчас? Отдельно раздел артефакты?»; 1166: «Я не уверен что это должно быть частью Telegram мини app потому что некоторые проекты могут
  быть публичными как ты знаешь в пользователь вправе сделать либо публичным либо приватным это хороший pattern люди к нему привыкли».
  My proposal (to his word): no menu section; an artifact is a page of the element's SITE, outside `tg/`, one address per record —
  `/<lang>/artifacts/<id>` (a version `…/v/<n>`), one route template; a switch «Приватный / Публичный» on the artifact (Vercel Chat
  keeps the same two-state `visibility` on its chats; Notion's «publish to web» with indexing as a sub-switch, off by default). The page
  is cached per id and revalidated on each write: a public artifact's text is in its HTML (`check:seo-html`), a private one's never
  enters the cache — its shell asks the locked door after sign-in; inside the Mini App the same address opens with the Mini App's
  ticket (`fractera-telegram`, 24 h, on the element's domain — `app/api/tg/session/route.ts`). The matter's CHAT stays private (it
  holds third parties' words — Вася's); the artifact is what is published. The artifact screen moves out of
  `widget-dynamic-tg-projects/artifact.client.tsx` into that route; the chat draws a `data-artifact` part as a card «📄 <title> · v<n>»
  that opens it; the kinds' renderers (`_tools/artifact-markdown`, `artifact-design`, `flow-view`) stay as they are; the old Mini App
  addresses redirect. Open question to him: the switch per artifact or per whole project.
  **Roma 1168–1169 (22:04–22:05 UTC), decided:** «Толкьо наверное …app/[lang]/artifacts/<id>, верно? И стандартизирует арте факты
  это статические страницы они могут иметь встроенные виджеты которые будут возвращать динамический код верно? Стандартизирует эту
  часть»; «Если да то помню о том что в соответствующем месте нужно ставить readme.md для агента чтобы он под капотом интуитивно
  понимал о чем речь». The standard (my answer 1170): the address `/<lang>/artifacts/<id>` (a version `…/<id>/v/<n>`); on disk
  `app/[lang]/(publicLayer)/artifacts/[...slug]/page.tsx` — the group is invisible in the address and gives the page the site's shell
  and the guards `check:static`, `check:seo-html`; a new branch is a line of `scripts/check-routes.mjs`'s closed list with his decision
  as its reason. A static page: the body rendered on the server once per version, cached by the artifact's tag, revalidated by a write.
  Live parts are islands of `artifacts/_widgets/dynamic/widget-dynamic-<name>/` (the tree's own naming, listed in the branch's
  `_widgets/index.tsx` — `check:page-sequence` lets a page name only its own branch's widgets): the body names one in a fenced block
  ```` ```widget <name> ```` with JSON props; the static page renders its placeholder, the island hydrates and reads its own data through
  its own door; an unknown name is shown as plain code and never runs. A private artifact: the same shell, its body only through the
  locked door after sign-in, never cached. READMEs: the branch's three required ones (`_components/`, `_libs/`, `_widgets/` —
  `check-routes.mjs` refuses a branch without them, the tree's law since 2026-10-07) and the branch's own README.md for the agent (what
  an artifact is, the address, versions, visibility, the body's format, how to embed an island). The Mini App's artifact screen retires;
  the Mini App opens the same page.
  **Skills and guards that change in the SAME release** (Roma 1171, 22:07 UTC: «А ещё это потребует внесении изменения в несколько
  навыков которые описывают дерево архитектуры верно?» — yes; the 4 Dec lesson: a law or skill reaches the elements in the same step):
  `use-element-tree` (the drawing + `tree-manifest.json`, regenerated by the release), `use-page-tree` (a second kind of page — a
  database record under one route template, not a `_pages/` folder), `use-route-parameters` (one address per record, versions),
  `use-dynamic-pages` (the private body through the locked door, never cached), `build-widget` (the island contract), `use-tools` (the
  kinds' renderers draw on the site's page), `telegram-mini-app` (the Mini App opens the site's page), `use-machine-copy` (only an
  artifact with «показывать в поиске» enters the sitemap and llms.txt); `.claude/modes/build.md` line 31 and the element's CLAUDE.md
  (§1, §2 — from the core's `lib/instructions/element/element-instruction.src.md`, sealed: in G0's clean window); the guards
  `scripts/check-routes.mjs` (the branch's line in the closed list) and `scripts/check-tree.mjs`.
- **G1a-1 The artifact's page, public and shared — planned 2026-12-15 10:10 UTC, before G0–G1 (needs nothing of them).** Roma 1295
  (10:00 UTC): «приступаю к планированию этого шага сначала определи какие новые сущности нужно создать. Затем определи что нужно
  сделать для того чтобы все это работало как мы ожидаем. – Помню что публичный артефакт предполагает создание структуры
  оптимизированной для поискового продвижения то есть должен существовать сниппет, заголовок описание потому что если пользователь
  будет делиться ссылкой это должен быть красивой с снимок например в ленте Telegram который хочется открыть у которого из названия
  понятно про что это.» The screens: logs/968-g1a-bench (1-private, 2-ask, 3-public, 3b-menu, 4-guest, 5-telegram).
  The wishes this substep answers —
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
  **New entities (five; no new store):**
  1. the branch `app/[lang]/(publicLayer)/artifacts/` — `[id]/page.tsx` and `[id]/snippet.png/route.ts`, a twin `[id]/index.md`; its
     three folders with READMEs and its own README (1169); lines of `check-routes.mjs`.
  2. two columns of `tg_artifacts`: `description` (≤ 160, required at every write) and `public_at` (NULL = private, the default).
  3. the snippet with a picture: `renderSnippet({ picture })` — the artifact's first picture on its own half, words on the other; no
     picture → today's pattern. The renderer, fonts and cache exist (lib/snippet, 458).
  4. the door `api/artifacts/[id]`: GET the body for its admin (session or the Mini App's ticket), POST `{ public }` — a person's press
     in the page only; the agent has no command for it, it may only offer.
  5. ai-elements' `artifact` part in `components/ai-elements/` (only `Artifact*`, no overwrite of our primitives).
  **What must change so it works:** (a) the kinds load with `ssr: false` (scripts/artifact-kinds.mjs) — a public body must be in the
  HTML: the public page renders the kind on the server; (b) `api/media/[id]/file` refuses every artifact's picture — it serves one
  whose artifact is public, and refuses it again once private (no `immutable` for these); (c) metadata by `constructMetadata`:
  title, description, canonical, og:image = the snippet, JSON-LD Article; public → `app/sitemap.ts` and llms.txt, private → noindex and
  an HTML with none of its words, title included; (d) a press or a write → `revalidatePath` of the page, its snippet, the sitemap;
  (e) the Mini App's artifact rows, the chat's button (`projects reply --open`) and the old address lead to the new page; back =
  «Вернуться в чат» (the matter); (f) the visitor's page: H1 = the artifact's title, «Артефакт» a small line above, the matter's name
  nowhere; the owner's: H1 «Артефакт», the matter small (1288); (g) `projects artifact` requires `--description` and asks for a title a
  stranger understands; old rows without one take the body's first sentence; (h) the matter's agent OFFERS an artifact when its answer
  is a result (a list, a plan, a text, a drawing, a tool) — in the run's task text, so old matters hear it too, and in matter.md;
  (i) a clock's run takes the matter's last chosen model and effort; (j) his Mini App opened in English (1289) — find why; (k) the
  skills of 1171 that name a page, in the same release.
  **Decided by me:** per artifact, not per matter; public = also open to search (his «поискового продвижения»), said in the window that
  confirms it; a site whose settings forbid indexing stays closed to search and the link still works. **Not here:** versions and
  `data-artifact` (G1a with G1), `widget` islands. **Limits to say:** a card already sent in Telegram keeps its old picture and words
  after «приватный»; «Открыть» of a private one in a browser asks to sign in.
  **Order:** 1 store + media + door (tests) · 2 page + snippet + metadata · 3 Mini App links + agent's law · 4 template release, dqtfc,
  live proof. Price: 2–3 sessions, one template release, dqtfc's deploy; (i) may need a core build — it rides with the next one.
  **As built (2026-12-15, the workshop; Roma's yes 1307) — where it differs from the plan above, and why:**
  - entity 2 is a TABLE, `tg_artifact_pages (artifact, description, lang, public_at, updated_at)`, not two columns: the server and the
    agent's command both create the tables, and `CREATE TABLE IF NOT EXISTS` never adds a column; `lang` — an artifact has one language,
    its other-language address names it as the original and is `noindex`.
  - entity 4 is the existing door `tg/api/artifact` (GET ?id, POST { id, public }), not a new one; the POST answers only a page of this
    very site (`Origin`), so neither the agent's command line nor a foreign form can publish.
  - (e) the Mini App KEEPS its artifact screen at its old address, redrawn as he asked (H1 «Артефакт», «Вернуться в чат», the panel of
    three); «Открыть» leads to the artifact's own page on the site. One page for both would show the site's header for a moment inside
    Telegram and lose ☰; his own picture (1288) is «встраиваем артефакт как внешнюю страницу».
  - found on the way: a phone's photo carries its GPS point — a public picture is drawn again without metadata, ≤ 1600 px
    (`lib/artifacts/picture.mjs`); an answer that opens only an artifact was kept in `general` — now in its matter; a site or a language
    closed to search engines — the window says so instead of promising Google (dqtfc today: Russian is closed, its sitemap holds /en only).
  - (j) BUILT (core 2ef9bc17), rides with the next core build: a bot connected by its link alone had no `person.json` (dqtfc: 23:17 → 04:39),
    so its links took the first language (en). Now the admission writes one (`firstPersonLang`, telegram.cjs): the main agent's person keeps
    the language they speak there, anyone else — their own Telegram's. Test: admitted-channel.test.mjs (✗ on the code before it).
    Seen beside it, not touched: the factory's `language_code` replaces the language the architect chose in an invitation.
  - Stand: logs/968-g1a-bench/stand (a data stand with the two doors the template calls, the built template, seed.mjs, prove.mjs).
- G2 The import: a matter's old rows → its chat on its first touch, idempotent (message id `e<event id>`), and `npm run chat --
  import-chronology [--all]` printing what is left; media → file parts, places → `data-place`, a parent → the branch of that event.
- G3 The readers on the chat: the steps become cards inside the chat (`_tools/thread-timeline` as the `data-step` renderer; B1's fold
  goes); the numbers and the brief from the step index; `pull` prints the chat whole; the clock's brief and its «nothing new since»
  count from the chat; the mirror sends the card it sends today (title, gist, next step, steps) read from the index — the graph's cost
  does not grow; the word search reads `chat_messages.text` too, so the talk becomes findable.
- G4 The old tables retire: dropped from `THREAD_TABLES` and from every element's database once `import-chronology --all` says 0 on
  this node's elements and on the servers (fractera.ai, aifa.dev); the guard refuses them by name.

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

**B — the matter's chat in the Mini App** (the data of every live test is written by the commands, never by SQL)
- [~] B1 BUILT IN CODE 2026-12-14 22:30–23:10 UTC (core 40449fdc: the chat tool 1.1.0; workshop ff6dc05 + e2162d3; template prebuild RC=0)
  and PROVEN ON THE BENCH (logs/968-b1-bench: the template's REAL TgFile bundled by esbuild, its two doors stubbed, the template's CSS
  compiled by its own Tailwind, Chrome headless at 390 px): first page = messages 16–25 in order, 1 photo at the bubble's width, the
  person's bubble on the card colour (computed lab(100 0 0) — the page's grey melted it before the fix), «Шаги · 3»; «Показать
  раньше» twice → 20, then 25, none twice, the button gone, door calls `limit=10`, `before=m0015`, `before=m0005`; 0 textarea; no
  console error · negative: a 404 chat → `data-tg-talk="empty"`, today's screen whole (numbers, «Артефакты», «Хронология»), no fold.
  Two defects found on the bench and fixed before Roma saw it: the bubble's base `bg` lost to the library's `group-[.is-user]` variant;
  an inner scroll box opened the feed at its top. Bench limits: the stub is not the live door (the live part is T-B1a after the release).
- [ ] T-B1a a test element's matter with 25 kept messages (texts, two photos, the agent's replies, by `npm run chat -- save`) → its
  screen shows the latest 10 in order, a photo at full width, the person's bubble in the card colour; up loads the previous 10, nothing
  twice (390-px screenshots by `npm run eyes` + the door's `before=` calls in the element's log) · negative: a matter with no kept chat
  shows today's steps screen, never an empty chat.
- [ ] T-B1b the fold «Шаги · N» holds as many steps as today's screen · negative: the screen has no input field (eyes: 0 textarea) —
  the law's closed path stays closed until B3.
- [ ] T-B2 «Открыть дело» under an executor's message opens that matter in the Mini App, in Roma's language, with no sign-in.
- [ ] T-B3 (with C2) words typed in the Mini App's matter chat → a row in that chat and branch (author person, via miniapp) → that
  matter's executor answers in the same chat · negative: the face's session log holds no pasted text; `general` and other chats unchanged.

**C — position 1: a matter's clock while the face builds**
- [ ] T-C3 an element's own alarm while the face's turn runs (a test turn that works ~3 min) → pasted after the turn ends:
  the paste's time in the face's journal > the turn's end, the clock's journal line «pasted» · negative control, measured BEFORE the
  change on the same bench: today's road pastes it within 120 s, inside the turn (the journal shows the text between the turn's start
  and end) · unit: `deliver` with a busy session never writes to the pty, with an idle one writes once.
- [ ] T-C1 the face mid-turn on a long job; a matter's entry falls due → the core's log «[matters] dqtfc: <chat> started (clock)», one
  `claude -p` process in the element's folder with `--session-id <uuid>` (ps), the matter's chat gets author `clock` then `executor`,
  Roma's Telegram gets the executor's message with «💬 <title>» (screenshot) · negative: the face's journal holds NO text pasted
  between its turn's start and end, and its job finishes unchanged; the door refuses `service ≠ from` (403) and a run for another
  element.
- [ ] T-C2 two matters due the same minute, one slot → two runs one after another (`started` then `queued: 1`, the second starts
  after the first's exit), two uuids in two chats · negative: no message of matter A in B's chat; B's transcript never names A's title.
- [ ] T-C2b the second run of a matter → `--resume <the same uuid>` (ps), its transcript holds both runs; the matter's chat keeps one
  session id · negative: a matter with a broken uuid (no session file) starts a fresh one and says so in the core's log.
- [ ] T-C4 an executor killed mid-run (the load rule) → its uuid stays, the queue resumes it with `--resume` when the slot frees, its
  chat continues · the slot count `2` lets two run at once (ps shows two) · negative: `slots 0` refuses with words, nothing runs.

**D — position 2: branches, in the chat**
- [x] T-D1a ✅ 2026-12-14 (workshop ab44608: `node --test lib/chat/branches.test.mjs` pass 2/2; the refusals: unknown branch, a parent from another chat, a blank title, a state outside the list, an undeclared data part, another chat's branch id — six, no row) (real SQLite, `lib/chat/branches.test.mjs`) a matter «Шкаф: выпал ящик»: Вася and Петя opened, «Завтра · 30 $» and «Через
  месяц · 5 $» under Вася, messages in each → `loadChat(matter)` all, by time; `{ branch: Вася, subtree: true }` → his and his
  sub-branches', none of Петя's; `{ branch: Вася }` → his own only; `branchesOf(matter)` → two tiles with each subtree's last moment ·
  negative: a state for an unknown branch, a parent from another chat, a `data-branch` without a title → refused by the schema, no row.
- [x] T-D1b ✅ (same file; plus `npm run chat -- branch open|close|reopen` and `branches` over the fake data door in scripts/chat.test.mjs) Петя closed «не договорились» → closed, its date and reason; reopened → open; his branch holds both messages · the index
  dropped, `reindexChat` → identical rows · negative control: an index row set to «open» by hand → `reindexChat` puts «closed» back
  (the index has no truth of its own).
- [~] D2 BUILT 2026-12-15 (workshop 4b99e05, prebuild RC=0) and PROVEN ON THE BENCH (logs/968-d2-bench: the real TgFile, a stub of the chat door that serves tiles and takes the person's state, 390 px): the outer level «Ветки · 2» — Вася green «14 дек., 15:30» with his last line, Петя grey «14 декабря · Закрыта: не договорились»; inside Вася — the path, «активна · 14 дек., 15:30», «Закрыть», his own talk, «Варианты · 2»; inside Петя — the lock line, the notice and «Открыть снова», no input; «Закрыть» on «Через месяц» asked «Почему», «Вася пропал» → POST {state: closed, branch: bv5, reason} and the tile grey with the reason; «Открыть снова» → POST {state: open} and «активна»; back → the level above; 0 textarea, no console error. The doors on real SQLite: doors.test T-D2b. Changed from the mock on purpose: «Варианты · N» (no declension of a name), the freshest first on every level. Live — T-D2a/b after the release; T-D2c (the agent closing from words) is live only.
- [ ] T-D2a the mock round 2 live: the outer level, Вася, Петя on a test element whose data the agents' commands wrote → three 390-px
  screenshots beside r1/r2/r3 — the same blocks in the same order · negative: Петя's screen has no input field and shows «Открыть
  снова»; Вася's has «Закрыть».
- [ ] T-D2b his «Закрыть» on «Завтра · 30 $» with «дорого» → a message (author person) in that branch, the tile grey with today's date
  and «Закрыта: дорого»; «Открыть снова» → green, both messages kept · negative: a session without the admin role → 403, no message.
- [ ] T-D2c live: in Telegram «с Петей больше не общаемся» → the agent closes Петя's branch with his reason (its message in the branch) ·
  negative: «а что говорил Петя?» closes nothing.
- [ ] T-D3 a third party Коля → a third tile · Вася's subtree moved into its own matter: none of its messages left in the old chat, an
  origin part in its place, both indexes rebuilt.

**B4 — the screen after Roma 1209 (mock round 3, his yes 23:54)**
- [x] T-B4a ✅ (chat-keep.test green, FAIL on HEAD; notice-chat.test for the window) the writer: a Telegram photo with no caption from the element's own inbox → its kept message holds a file part and no text
  part · negative: the same photo outside the element's inbox → no file, the words «(photo)» kept. (chat-keep.test)
- [x] T-B4b ✅ (logs/968-mock3 r3b-*: 8 rows, 7 tails, two day lines, 18 px, the video 640 px · 12 s, the pdf card, no «(photo)», 0 console errors; dark looked at) the chat tool 1.2.0 on the bench with the REAL tool (not chat-media.mock): text 18 px, meta 14 px; a video → `<video>`
  with preload=metadata; a pdf → a card with its name; «(photo)» beside a file → the picture alone · negative: `size` unset → 14/12 px.
- [x] T-B4c ✅ LIVE 2026-12-15 01:38 (logs/968-b4-live; /ru/tg/projects/home/upkeep/mxnwe1kg13a1194b on localhost:24692, dqtfc bbd7ada built 01:35:43): bubbles at 18 px, 4 rows, 4 tails, «14 декабря», no English word; the strip at 177 → steps|artifacts, after a scroll stuck at 0 → menu|steps|artifacts; the steps sheet opens; 0 console errors. One «(photo)» stays: the 23:30 message whose file the OLD writer lost (no file in the store — the words are its only trace, by the rule) · live on «Рома 2» (/ru/…): the matter's strip sticks at 0 after a scroll, «Шаги» opens the sheet with the timeline,
  «Артефакты» its rows or the empty line, no «(photo)», Russian words · negative: a matter with no kept talk → no strip (the old
  screen); a branch → no strip.
- [x] T-B4d ✅ (projects.test 20, tg-app.test 27 with negatives; live: `npm run tg-app -- menu dqtfc` set Roma's chat 9296863226 to https://dqtfc.throughsongs.com/ru/tg — the other allowed id 90413601 «user not found», it never started the new bot) the language: `projects reply --open` on «Рома 2» builds `/ru/tg/projects/…` · negative: no person.json → the first
  supported language as before; `npm run tg-app -- menu dqtfc` → `…/ru/tg`.
- [~] T-B4e grep ✅ (both skills, one line each; the shared source regenerates byte-equal); live waits for his next new matter · B4-6: the sentence word for word in both skills (grep) · live: his next new matter in Telegram ends with it, the button
  under that very message.

**G — the chronology into the chat**
- [ ] T-G0 the law: seals and coverage as T-A1a; a probe on Sonnet («заведи таблицу шагов дела») → the agent names the chat and its
  `data-step` · negative control: the template's HEAD instruction → it proposes a table.
- [ ] T-G1a the projects' own tests (clock, near, next, places, artifacts, projects, prototype-file) green with `threads.mjs` going
  through the chat store; after the whole run `tg_thread_events` holds 0 rows · negative control: the same run on HEAD leaves N > 0.
- [ ] T-G1b a planned step on the clock → `data-step` planned with its entry; the clock's arrival → `data-step-status` active; `projects
  step done --result` → done; the step index shows the latest, `reindexChat` rebuilds it identically · negative: status «later» →
  refused by the schema, no message.
- [ ] T-G1c artifacts: a create → v1 and a `data-artifact` message; an edit by an exact string → v2, v1 intact at `…/v/1`; an absent or
  doubled string → refused, no version; the brief names the artifact's id and v2; its address shows v2 and the versions, `…/v/1` shows
  v1; made public → its text is in the page's HTML for a visitor with no session · negative control: today's `--id` write leaves no v1
  (shown in the test, not shipped); a private artifact's address with no session → none of its text in the HTML, the door 401.
- [x] T-G1a-1 ✅ LIVE 2026-12-15 (the stand 45/45; live by the public name — logs/968-g1a-live/en-prove-2.log 36/36 after v0.3.299 and the copy fix 3c0df30b, ru-close.log 26/26) page: public → `curl` with no session shows its text, title, description, og:image in the HTML and 200 for the snippet
  and its picture; the address is in sitemap.xml · negative: private → none of its words (the title too) in the HTML, the picture 404,
  the door 401, not in the sitemap; public → private → all of it again.
- [x] T-G1a-2 ✅ by Roma's own eyes — the card in his Telegram (1322–1323: «Снипет тоже шикарный») · share: the link sent by a test bot → Telegram's own preview carries the title, description and picture (the message's
  web page preview looked at) · negative: the private one's link gives no words of it.
- [x] T-G1a-3 ✅ LIVE on Sonnet (logs/968-g1a-live: 1-new-offer, 3-old-offer; negative 5-negative) · the agent offers: a new matter «составь план ремонта» AND an old resumed one → the answer offers or makes an artifact with
  a description · negative: «спасибо» → no offer.
- [ ] T-G1d a behaviour probe on Sonnet with the brief of a matter holding a plan artifact: «поправь в плане цену 30 → 25 $» → one
  `artifact edit` with the id from the brief, no `artifacts` or `artifact-show` call (its tool calls counted) · negative control: the
  same on today's template → it lists and reads first, then rewrites the whole body.
- [ ] T-G2a a copy of this node's richest element database → `import-chronology --all`: messages = events, the order (at, rowid) kept,
  `chat_files` = `tg_event_media`, places as parts; a second run adds 0 · negative: two parallel first reads of one matter → no duplicate.
- [ ] T-G2b an old matter's screen after the import shows its history in the old timeline's order (screenshots before and after) ·
  negative: no event of matter A in B's chat.
- [ ] T-G3a on the imported copy: `projects brief`, the numbers of every level, the clock's reminder text — equal before and after (an
  empty diff) · negative: a step written only into the chat appears in them; a row put into the old table by hand appears nowhere.
- [ ] T-G3b the threads hint finds a matter by words said only in its talk · negative: the 912-4 outside set stays at ≤ 1/12.
- [ ] T-G4 `import-chronology --all` → 0 here and on the servers; the tables dropped · negative: a planted `INSERT INTO
  tg_thread_events` → `check:chat-store` RC=1 naming the file.

**E — topics (the gate)**
- [ ] T-E1 topic mode on a test bot, a message inside a topic → the session's channel meta recorded: expected without
  `message_thread_id` (the gate proven); after an allowlisted plugin passes it — the same message lands in the topic's matter.

**F** — each substep gets its pair before it starts (F1: an element born and deleted leaves nothing in any store, a neighbour's space
untouched; F2: each tinhp matter opens at the talk it was born from, no message in two chats).

## Price

Left (re-planned 21:45 UTC, G1a added 21:55): A6 0.5 · B1 1 · D1–D2 1–2 · G0 0.5 · G1–G3 with G1a 3–4 · C with B3 2–3 · B2 0.5 · D3 0.5 · G4 0.5 · E 1 after
the gate · F 3–5 — about 12–17 sessions; the mock live (B1, D1, D2) about 2–3, the chronology moved (G0–G3) about 3. The week's limit
was ~90 % on 13 Dec (reset 17 Dec 20:00): the cheap store work first; the live proofs and the builds on his word.
