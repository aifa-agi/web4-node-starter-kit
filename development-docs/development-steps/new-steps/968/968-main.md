# 968 — a chat store by the AI SDK's model: chat → messages → parts, one chat per matter

Roma, 2026-12-14, Telegram 1094–1105 (the whole talk with my answers: pre-steps/2026-12-14-968-chat-store.md). His last word, 1105:
«Да я согласен если ты знаешь какие куски можно взять целиком это лучше чем писать их если то чтобы перенести минимально рабочие
прототип а затем добиться всего что нужно. То что для меня важно это именно архитектура работы с сообщениями и их частями в базе данных».
His picture, 1094: «идентификатор чата плюс идентификатор сообщений плюс идентификатор частей сообщения … части могут быть текстами …
медиа … документами». Status: the plan, sent for his «yes». No code before it.

## The architecture (the part he cares about)

Tables in the element's OWN space of «Данные» (SQLite, its own database file — 654-1), declared once in the element's code like
THREAD_TABLES (`lib/projects/threads.mjs`), put into `lib/db/index.ts` SCHEMA, with one writer file. No Drizzle, no new engine.
**Changed after the critical review (Roma 1119, below): the parts live as JSON inside the message row, as in the AI SDK's own docs and
Vercel Chat — not in a separate parts table.**

- `chat_chats (id PK, title, created_at, last_at, session_id, tg_thread)` — id = the matter's id (`tg_nodes.id` of the file): one id
  for the chat and its chronology (Roma 1094); `tg_thread` = its Telegram topic (Roma 1121, below). Talk with no matter goes to the
  element's chat `general`.
- `chat_messages (id PK, chat_id, branch, role, at, via, author, tg_chat, tg_msg, reply_to, parts JSON, text, metadata JSON)` — the UIMessage
  row of Vercel Chat's `Message_v2` with our columns: id from the AI SDK's `generateId`; role user | assistant | system; via telegram |
  miniapp; `parts` = `UIMessage['parts']` exactly, checked by `validateUIMessages` BEFORE it is written; `text` = its text parts joined,
  for the word search; `(tg_chat, tg_msg)` UNIQUE, so one Telegram message is never written twice; index `(chat_id, at, id)`.
  A part's identity is its address `<message id>#<index>`: a message is never rewritten part by part, so the address holds.
- `chat_files (message_id, idx, storage_id, media_type, filename)` — an index of the file parts only, rebuilt from `parts` when lost:
  it finds the storage objects to delete and a chat's gallery without reading JSON.
- Text lives in the database (both Vercel references keep it there: it is the feed and the word search). Photos, voice, documents and
  the agent's pictures live in the element's «Хранилище», private; the part keeps the storage id. The browser gets a file only through
  the element's door with an access check (912-7 measured: the open media route serves anyone holding the id).
- `loadChat(chatId, { around | before | after: messageId, limit = 10 }) → UIMessage[]`: one query, `{ id, role, metadata: { at, via,
  author, tg }, parts }`, checked by `validateUIMessages`. AI Elements draw it as it is, and `convertToModelMessages` gives it to a
  model as it is. The cursor is `(at, id)`: Vercel's paging compares the time only and skips messages with an equal time.
- `saveMessage(chatId, UIMessage, { via, author, tg })` — ONE statement (the data door runs one statement per call: no transaction in
  the template's client), then the file index; `moveMessages(ids, chatId)` — «перенеси в другое дело»; `deleteMessage(id)` — with its
  storage objects.

## Taken whole, and from where

1. **The AI SDK itself** (`ai` 7.0.89, already in the core and the custom template): the types `UIMessage` and its parts, `generateId`,
   `validateUIMessages`, `convertToModelMessages`. We write no message format of our own.
2. **AI Elements** (already in both): Conversation, Message, Response, Attachments, PromptInput draw UIMessage parts.
3. **Vercel Chat** (vercel/chatbot, Apache-2.0, 21k stars): its data API one to one — `saveChat`, `saveMessages`,
   `getMessagesByChatId`, `getMessageById`, `updateMessage`, `deleteMessagesByChatIdAfterTimestamp`, the `limit + 1 → hasMore` paging
   of `getChatsByUserId` applied to messages, and `convertToUIMessages`. Later its `api/files/upload` (to «Хранилище» instead of Blob)
   and `hooks/use-messages` with `components/chat/messages.tsx` for the Mini App's scroll. The logic is taken whole; the dialect is ours
   (SQL through our door instead of Drizzle/Postgres). SOURCE.md carries its Apache-2.0 notice.
4. **The Telegram channel plugin** (claude-plugins-official/telegram 0.0.7, Apache-2.0): our own copy, before 966, adds what it
   does not pass today — the quoted message (`reply_to_message`), edits (`edited_message`) and the topic (`message_thread_id`, in and out).
- **Considered and NOT taken: the separate parts table** of vercel-labs/ai-sdk-persistence-db (233 stars, a demo, no licence). Against
  it: the AI SDK's own docs (25-migration-guide-5-0-data.mdx: `parts: jsonb().$type<UIMessage['parts']>()`) and Vercel's production
  chat keep parts as JSON; a message + its parts in two tables is two statements over a one-statement door (a half-written message);
  every new part kind of the AI SDK would be a schema change (that demo adds columns per tool).

## Decisions (mine, with why)

- **Who writes: the node's turn hooks, with no model, at the moment it happens.** The person's message: the UserPromptSubmit hook (the
  one that adds the came-from line) sees the `<channel … chat_id message_id ts>` with its text, `image_path` or `attachment_file_id`.
  The agent's reply: PostToolUse on the Telegram reply (progress.cjs already reads its chat_id, text, files and the sent ids). Both
  hand the message to the ELEMENT's writer (its command, like `scripts/projects.mjs`): the element writes into its own space with its
  own key, before its server ever opened the database too, and on a walled server as its own user. The core keeps nothing.
- **The agent's Telegram reply is the assistant's record; its terminal words never become a chat part** (Roma 1082).
- **Which chat:** «Перейти в чат» (came-from, exact) → the ONE matter the agent worked in that turn (its `npm run projects … <id>`,
  exact; the turn's messages are filed at Stop) → `general`. The meaning guess (threads.cjs, about 4 in 5) never files a message: a
  wrong chat is worse than the general one. The person moves a message with «перенеси в дело …».
- **A message lives in ONE chat, where it was said; everything else is a link by id** (Roma 1115: in «Личный штаб» one talk in the
  general feed gave six to eight matters). A turn that created or touched several matters stays where it was said, and each of those
  matters' chats starts with an origin part (`data-origin`: the chat id and the message ids it was born from) — open the matter, see
  its beginning, tap it, land in the general feed at that place. Never a copy (a second store of one message) and never a move (one
  message may give several matters). Asked of the main agent, the place is found by meaning and shown with «Показать»; the person's
  words go to the element's agent (`npm run task`), whose answer the element records in the matter's chat.
- **Alongside, then the switch** (Roma 1096; the AI SDK's own «Side-by-Side Schema Migration»): the diary keeps working untouched, new
  messages go to both, the readers move one by one, and the diary stops copying Telegram words when the last one has moved.
- **The past is imported where matters already live** (changed after Roma 1115: fractera.ai's «Личный штаб», tinhp, holds matters made
  today; 1096's «no matters on the servers yet» no longer holds). The source is Claude Code's session logs, not the diary: they keep
  every Telegram message with its chat_id and message_id, every reply with its sent ids, and the turn whose command created each
  matter, so the origin links are exact. Claude Code removes old session logs (`cleanupPeriodDays`, 30 days by default — the node's
  setting is checked first), so the import runs at the update. Elements with no matters start empty; the diary keeps the rest.
- **An app of its own keeps its chats to its owner:** the core's Pult reads only project elements through the element's door.
- **967 rides in this MVP's build:** one core build instead of two, and the reminder's feed starts on the right store.
- **Deletion goes by the same boundary** (Roma 1114: «возможность связанного удаления данных в случае удаления элемента?»). The
  element's own space in each store IS the registry of its chats: no second list. A message takes its parts and their files; a chat
  takes its messages, vectors and its facts in the deep memory (each fact keeps its chat and message id); a person inside an element
  takes their messages (`author`); the element takes its space in all five stores. Measured 2026-12-14: today's deletion door
  (`lib/web4-items/element-delete.ts`) clears the process, the address, the registry, its folder in the core, the logs and the code —
  no store. The deleted zkya7 still has `memory-log--zkya7.md`, `graph-labels--zkya7.json` and the graph space `memory-zkya7`. The
  deep memory cannot forget yet. Dropping an element's whole memory space is one move. Dropping one chat from merged graph entities
  (912-1: a repeated insert replaces an entity's description) is measured before it is promised.

## Why 968 comes first, and what 966 needs from it — fixed now (Roma 1117)

Roma 1117: «в рамках этого задания мы решаем прежде всего первичную основную задачу тупика в параллельном процессе и как теперь чат
позволяет либо препятствует либо помогает этой задачи». The dead end (966, proven): every task of an element (the person, its clock, a
neighbour) is pasted into its ONE live session (bridge.cjs deliver(), pasteWhenReady), so matters mix and wait.

- **The AI SDK's own answer is a session per chat.** Its harness model (node_modules/ai/docs/03-ai-sdk-harnesses/07-ui.mdx:99–130):
  the agent session is created with `sessionId: chatId`, and «persist only the opaque resume state returned by session.detach()» —
  per chat. So chat = matter (968) and an executor per matter (966) are the AI SDK's model, and a session cannot hang on a chat that
  does not exist: 968 first. Its Claude Code adapter (`@ai-sdk/harness-claude-code`) «require[s] using real network sandbox like
  @ai-sdk/sandbox-vercel» (02-harness-agent.mdx:18), a cloud sandbox outside the node, so the shape is taken, not the package: our
  executor is a local Claude Code session keyed by the chat id, resumed by our own `--resume` (708, lib/agent-kit/resume.cjs).
- **What the chat gives the parallel process:** each matter's memory (an executor starts from the matter's card and `loadChat`, with no
  other matter in it); exact routing of the person's answer (a Telegram quote → `(tg_chat, tg_msg)` → the chat → its executor —
  only with our copy of the channel plugin: today's passes no quote, see the review); one
  failure domain per matter (an executor killed by RAM, a limit or a reset loses nothing and resumes from the store); a visible feed
  of each matter's progress (`data-*` parts drawn by AI Elements).
- **What the chat does not do:** stop the mixing — while the bridge pastes everything into one window, the window is one (966's
  dispatcher and executors do it); the budget — a session is 195–313 MB while running (measured 966) and every session spends the
  same subscription's limits; one git working tree for code-changing matters (one at a time, or a workshop branch — 966's ladder).
- **Fixed in 968 now, so 966 needs no migration:** `chat_chats.session_id` (nullable: the executor's Claude Code session, its resume
  key); `author` from a closed list — person:<telegram id> | agent (the element's face) | executor (of this chat) | clock | node; one
  assistant voice per chat — when a chat has an executor, the face hands it the person's message instead of answering (966 enforces,
  968 records the author); interim lines that vanish («ищу…») are never recorded: the writer keeps the turn's surviving replies at
  Stop; `chatOfTelegram(tg_chat, tg_msg)` in 968-3 for the router; 968-2 measures parallel writers (8 writers × 100 messages, nothing
  lost, order kept).
- **The order changes:** 968's prototype (968-1…6) → our channel plugin copy (quote, edits, topics) and the live topic check → 966's prototype (its own plan: the dispatcher without a model, an executor
  per runnable matter, the face as router) → then 968-7…12. The dead end is the primary task; 968's later steps wait for it.

## The critical review (Roma 1119: «Давай максимально критично нашей лучшее решение из того что мы раньше рассматривали»)

The direction holds against everything considered, on facts: the Bot API exposes no history (we must keep messages ourselves); the
AI SDK hangs an agent session on a chat; the element's own space gives the owner and the one-move deletion. Lost on facts: a matter
tag in the diary (no ids, parts or files); Vercel Chat as the base (four second stores, a rewrite); Drizzle per element (a second owner
of tables); a project element per matter (1.0 GB folder, 99–141 s birth, a bot each — the ladder's top, for a matter with its own
face); Claude Code subagents inside the face (their result lands in the same window; the law forbids them); the AI SDK harness (a cloud
sandbox). Weak points found in MY plan, each fixed:

1. **The parts table → JSON parts** (above): atomic over a one-statement door, no schema change per AI SDK release, taken whole.
2. **My 1118 claim «a quote finds its matter» was wrong for today's plugin.** Its inbound meta (server.ts:970–985) is chat_id,
   message_id, user, user_id, ts, image_path, attachment_*: no quoted message; its handlers (server.ts:738–882) take no
   `edited_message`. Fix: our copy of the plugin (Apache-2.0) with both, before 966; 968's MVP routes by came-from and the turn.
3. **Parallel is not «all at once».** Every executor spends the same subscription (the week was ~90 % on 13 Dec): the dispatcher
   starts with ONE background slot — matters run one after another, each in its own clean window, so the mixing ends already; more
   slots are the person's decision (money), with the limit's forecast beside it.
4. **One bot has one listener:** Telegram serves a bot's updates to one getUpdates consumer (a second one gets 409 Conflict).
   Executors only SEND; one receiver routes — by code first (came-from, the quote, the matter whose open question waits for an
   answer), the face only when unclear.
5. **The general chat may swallow most of the talk** (the filing is conservative): measured on tinhp's import (968-8) — the share of
   messages that landed in matters; low → the face files more by its own `projects` command.

## A matter's clock, and branches inside a matter (Roma 1121)

- **A matter's clock belongs to the matter, never to the face.** Today an element's clock → template lib/cron/wake.ts → /api/agents/wake
  → bridge.cjs deliver() pastes it into the ONE live session after ≤120 s even mid-turn (proven 1062; talked over 1062–1063, never
  written as a rule until now). With 966: a clock entry is tied to its matter already (`next_entry` of the file, `entry` of a planned
  step — ids in data/cron.json, «time's one truth is the calendar»), so the dispatcher (no model) gives it to that matter's executor,
  ahead of background steps because it is due; the face, even mid-build, is never interrupted. An element's own entry (no matter)
  waits for the face's free moment (`whenIdle`), never pasted mid-turn. Each firing is recorded in the matter's chat (author `clock`).
- **A matter = a Telegram topic** (primary source, core.telegram.org/bots/api-changelog, read 2026-12-14): Bot API 9.3 (31 Dec 2025)
  «Topics in private chats» — `message_thread_id` and `is_topic_message` in private chats, sending into a topic; 9.4 (9 Feb 2026) a bot
  creates topics in a private chat (`createForumTopic`) and may forbid the user to create or delete them; 10.4 (9 Nov 2026) a link
  `https://t.me/<bot>/<message_thread_id>` opens the topic; 10.5 (22 Nov 2026) `setMySettings` switches the forum topic mode and the
  topic sidebar. So the person writes INSIDE the matter's topic and the update carries the topic: routing is exact and by code, the
  face is not asked; «Перейти в чат» and «Показать» open the topic itself. `chat_chats.tg_thread` holds it; the general chat is the
  bot's main thread. Our plugin copy passes and sends `message_thread_id`. A live check on Roma's phone (topic mode on one element's
  bot) comes before anything is built on it.
- **A branch inside a matter = a header and a reply button** (Roma's idea, 1121: «Вася написал … кнопку ответить Васе»). Telegram's
  topics are one level deep, so a branch cannot be a topic inside a topic — the header is the right tool there. `chat_messages.branch`
  = the id of the branch event in the matter's chronology (the template already has «a branch is an event with a parent» and its
  `parties`), index `(chat_id, branch, at)`. The feed shows the branch's header when it changes from the message above; the header
  filters the feed to that branch (`loadChat(matter, { branch })` — its own chronology, which may diverge in time from the others); «Ответить
  Васе» presets the branch of the person's next message; a quote of Vasya's message gives the same branch (our plugin copy). A third
  party opens a third branch. A branch that wins (Vasya chosen) may grow into its own matter by `moveMessages`.

## Substeps

968-1 The law, before any code (Roma 1096: «если мы изначально в самом начале не зафиксируем требования»; his «Да» 1097): «A
      conversation is a chat of the AI SDK's model — chat → messages → parts in the element's own space; `lib/chat/store.mjs` is its only
      door; no second message store» in the core's CLAUDE.md §3 and the element's instruction; the template guard `check:chat-store`
      (the tables' shape, the only writer, `loadChat` passes `validateUIMessages`).
968-2 Template: `lib/chat/tables.mjs` (CHAT_TABLES) and `lib/chat/store.mjs` (saveMessage, loadChat, moveMessages, deleteMessage,
      deleteChat, deleteByAuthor, the file index). Tests: every part kind round-trips through `validateUIMessages`, paging with equal
      times, a Telegram message written twice stays one, a broken message is refused before it is written, a deleted chat leaves no
      row or file. Measured: one page at 100 000 messages in a chat (target under 20 ms); 8 parallel writers × 100 messages (nothing
      lost, the order kept).
968-3 Template: the writer `npm run chat -- save` for the hooks; the doors `GET /api/chat/<chat>` (around, before, after, limit) and
      `GET /api/chat/file/<part>` (access checked), both `// @api`.
968-4 Core: the turn hooks write — the person's Telegram text and photo, the agent's reply with its files; the chat by came-from, the
      turn's matter, or general.
968-5 Core: the Pult's 967 feed reads the element's door instead of the diary (an anchor, 10 up and 10 down).
968-6 MVP proof on a live element, two planes: Roma writes to an element's bot about a matter, with a photo → (a) its space holds the
      message and its two parts with the Telegram ids; (b) the Pult's feed shows the text and the photo at the anchor. Negative control:
      another matter's feed does not show it; the diary's path is unchanged. Then a template release, one core build after Roma's yes
      (967 inside), a Fractera release.
— the minimal working prototype ends here; then 966's prototype (the dead end, the primary task); then the rest —
968-7 The element's deletion takes its space in every store: «Данные», «Хранилище», «Векторы», the graph, the deep memory, and its
      rows in the node's diary while the diary still copies words. Each store's agent is asked for its «drop the space» door first
      (`npm run task`), the deletion door names each store in its answer, the loss sheet lists them. Proof: an element born and
      deleted leaves nothing in any store; negative control: a neighbour's space is untouched. Then zkya7's leftovers and my own
      graph probe spaces (probe-912*) are cleared.
968-8 The import of the past for elements with matters (tinhp first): the session logs → the general chat with exact Telegram ids;
      every matter gets its origin part from the turn that created it. Proof on tinhp: each of its matters opens at the talk it was
      born from; a message is never in two chats.
968-9 Voice and documents into «Хранилище»; the element's Mini App matter chat on AI Elements.
968-10 Meaning search: one vector per exchange in «Векторы», keyed by message id («Векторы» measured first at 100 000+ rows); his
      scenario «около двух лет назад» → a date window + meaning + words → the message id → «Показать» opens the chat at that message.
968-11 The deep memory: summaries and facts at milestones (a decision, the matter closed, once a day for a live chat), each linked to
      the chat and message id; a chat's deletion takes its facts (measured first: one source dropped from merged graph entities).
968-12 966's executors read `loadChat(matter)`; native elements get the same store (their general chat); the diary stops copying
      Telegram words; the servers updated.

## Price

The prototype (968-1…6): 2–3 sessions. All of it: 5–8 sessions (said in 1104), plus 1–2 for the deletion across five stores and the import (968-7, 968-8). The week's limit was about 90 % on 13 Dec (reset 17 Dec
20:00): 968-1 and 968-2 are cheap; the live proof and the build go on his word.
