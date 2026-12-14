# 968 — a chat store by the AI SDK's model: chat → messages → parts, one chat per matter

Roma, 2026-12-14, Telegram 1094–1105 (the whole talk with my answers: pre-steps/2026-12-14-968-chat-store.md). His last word, 1105:
«Да я согласен если ты знаешь какие куски можно взять целиком это лучше чем писать их если то чтобы перенести минимально рабочие
прототип а затем добиться всего что нужно. То что для меня важно это именно архитектура работы с сообщениями и их частями в базе данных».
His picture, 1094: «идентификатор чата плюс идентификатор сообщений плюс идентификатор частей сообщения … части могут быть текстами …
медиа … документами». Status: the plan, sent for his «yes». No code before it.

## The architecture (the part he cares about)

Three tables in the element's OWN space of «Данные» (SQLite), declared once in the element's code like THREAD_TABLES
(`lib/projects/threads.mjs`), put into `lib/db/index.ts` SCHEMA, with one writer file. No Drizzle, no new engine, no second owner.

- `chat_chats (id PK, title, created_at, last_at)` — id = the matter's id (`tg_nodes.id` of the file): one id for the chat and its
  chronology (Roma 1094). Talk with no matter goes to the element's chat `general`.
- `chat_messages (id PK, chat_id, role, at, via, author, tg_chat, tg_msg, reply_to, metadata JSON)` — id from the AI SDK's
  `generateId`; role user | assistant | system; via telegram | miniapp; `(tg_chat, tg_msg)` UNIQUE, so one Telegram message is never
  written twice; index `(chat_id, at, id)` for the feed.
- `chat_parts (id PK, message_id, ord, type, text, media_type, filename, storage_id, url, data JSON, provider_metadata JSON)` — one row
  per UIMessage part, its own id; type = text | file | reasoning | source-url | source-document | data-<name> | tool-<name>; typed
  columns for the kinds we use, JSON for the rest; CHECK: a text part has text, a file part has media_type and storage_id or url;
  index `(message_id, ord)`.
- Text lives in the database (both Vercel references keep it there: it is the feed and the word search). Photos, voice, documents and
  the agent's pictures live in the element's «Хранилище», private; the part keeps the storage id. The browser gets a file only through
  the element's door with an access check (912-7 measured: the open media route serves anyone holding the id).
- `loadChat(chatId, { around | before | after: messageId, limit = 10 }) → UIMessage[]`: one JOIN, assembled to the AI SDK's own shape
  `{ id, role, metadata: { at, via, author, tg }, parts }`, checked by `validateUIMessages`. AI Elements draw it as it is, and
  `convertToModelMessages` gives it to a model as it is (966's executors). The cursor is `(at, id)`: Vercel's paging compares the time
  only and skips messages with an equal time.
- `saveMessage(chatId, UIMessage, { via, author, tg })` — the message and its parts in one transaction; `moveMessages(ids, chatId)` —
  «перенеси в другое дело»; `deleteMessage(id)` — its parts and their storage objects with it.

## Taken whole, and from where

1. **The AI SDK itself** (`ai` 7.0.89, already in the core and the custom template): the types `UIMessage` and its parts, `generateId`,
   `validateUIMessages`, `convertToModelMessages`. We write no message format of our own.
2. **AI Elements** (already in both): Conversation, Message, Response, Attachments, PromptInput draw UIMessage parts.
3. **Vercel Chat** (vercel/chatbot, Apache-2.0, 21k stars): its data API one to one — `saveChat`, `saveMessages`,
   `getMessagesByChatId`, `getMessageById`, `updateMessage`, `deleteMessagesByChatIdAfterTimestamp`, the `limit + 1 → hasMore` paging
   of `getChatsByUserId` applied to messages, and `convertToUIMessages`. Later its `api/files/upload` (to «Хранилище» instead of Blob)
   and `hooks/use-messages` with `components/chat/messages.tsx` for the Mini App's scroll. The logic is taken whole; the dialect is ours
   (SQL through our door instead of Drizzle/Postgres). SOURCE.md carries its Apache-2.0 notice.
4. **The parts table** — the scheme of the AI SDK team's example «Persist Messages with AI SDK» (vercel-labs/ai-sdk-persistence-db,
   233 stars): chats → messages → parts with an id, an order, typed columns by prefix, CHECK constraints, and the indexes
   (chat, time) and (message, order). Its repository has NO licence (GitHub: none; package.json: none), so its code is not copied; the
   mapping UIMessage ↔ rows is ours, about 60 lines.

## Decisions (mine, with why)

- **Who writes: the node's turn hooks, with no model, at the moment it happens.** The person's message: the UserPromptSubmit hook (the
  one that adds the came-from line) sees the `<channel … chat_id message_id ts>` with its text, `image_path` or `attachment_file_id`.
  The agent's reply: PostToolUse on the Telegram reply (progress.cjs already reads its chat_id, text, files and the sent ids). Both
  hand the message to the ELEMENT's writer (its command, like `scripts/projects.mjs`): the element writes into its own space with its
  own key, before its server ever opened the database too, and on a walled server as its own user. The core keeps nothing.
- **The agent's Telegram reply is the assistant's record; its terminal words never become a chat part** (Roma 1082).
- **Which chat:** «Перейти в чат» (came-from, exact) → the matter the agent worked in that turn (its `npm run projects … <id>`, exact;
  the turn's messages are filed at Stop) → `general`. The meaning guess (threads.cjs, about 4 in 5) never files a message: a wrong
  chat is worse than the general one. The person moves a message with «перенеси в дело …».
- **Alongside, then the switch** (Roma 1096; the AI SDK's own «Side-by-Side Schema Migration»): the diary keeps working untouched, new
  messages go to both, the readers move one by one, and the diary stops copying Telegram words when the last one has moved.
- **No import of the past:** no matters on the servers yet (Roma 1096); the diary keeps the old talk readable and searchable.
- **An app of its own keeps its chats to its owner:** the core's Pult reads only project elements through the element's door.
- **967 rides in this MVP's build:** one core build instead of two, and the reminder's feed starts on the right store.

## Substeps

968-1 The law, before any code (Roma 1096: «если мы изначально в самом начале не зафиксируем требования»; his «Да» 1097): «A
      conversation is a chat of the AI SDK's model — chat → messages → parts in the element's own space; `lib/chat/store.mjs` is its only
      door; no second message store» in the core's CLAUDE.md §3 and the element's instruction; the template guard `check:chat-store`
      (the tables' shape, the only writer, `loadChat` passes `validateUIMessages`).
968-2 Template: `lib/chat/tables.mjs` (CHAT_TABLES) and `lib/chat/store.mjs` (saveMessage, loadChat, moveMessages, deleteMessage, the
      mapping). Tests: every part kind round-trips through `validateUIMessages`, paging with equal times, a Telegram message written
      twice stays one, CHECK refuses a broken part. Measured: one page at 100 000 messages in a chat (target under 20 ms).
968-3 Template: the writer `npm run chat -- save` for the hooks; the doors `GET /api/chat/<chat>` (around, before, after, limit) and
      `GET /api/chat/file/<part>` (access checked), both `// @api`.
968-4 Core: the turn hooks write — the person's Telegram text and photo, the agent's reply with its files; the chat by came-from, the
      turn's matter, or general.
968-5 Core: the Pult's 967 feed reads the element's door instead of the diary (an anchor, 10 up and 10 down).
968-6 MVP proof on a live element, two planes: Roma writes to an element's bot about a matter, with a photo → (a) its space holds the
      message and its two parts with the Telegram ids; (b) the Pult's feed shows the text and the photo at the anchor. Negative control:
      another matter's feed does not show it; the diary's path is unchanged. Then a template release, one core build after Roma's yes
      (967 inside), a Fractera release.
— the minimal working prototype ends here; then the rest —
968-7 Voice and documents into «Хранилище»; the element's Mini App matter chat on AI Elements.
968-8 Meaning search: one vector per exchange in «Векторы», keyed by message id («Векторы» measured first at 100 000+ rows); his
      scenario «около двух лет назад» → a date window + meaning + words → the message id → «Показать» opens the chat at that message.
968-9 The deep memory: summaries and facts at milestones (a decision, the matter closed, once a day for a live chat), each linked to
      the chat and message id.
968-10 966's executors read `loadChat(matter)`; native elements get the same store (their general chat); the diary stops copying
      Telegram words; the servers updated.

## Price

The prototype (968-1…6): 2–3 sessions. All of it: 5–8 sessions (said in 1104). The week's limit was about 90 % on 13 Dec (reset 17 Dec
20:00): 968-1 and 968-2 are cheap; the live proof and the build go on his word.
