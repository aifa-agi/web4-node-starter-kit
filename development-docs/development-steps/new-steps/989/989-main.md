# Step 989 — who is speaking, and the overdue reminder that follows the talk

Proposed 2026-12-19 17:3x UTC; waits for the owner's «да» before any code. His words, Telegram (verbatim in the diary):

- 2942, 2947: an unpressed reminder comes back at the bottom while the person talks with the agent, every one or two agent replies, with
  the overdue time («срок прошёл 16 минут назад») and «Выполнено»; «предыдущее напоминание всегда удаляется, чтобы в ленте переписки
  оставалось только одно последнее».
- 2962: «научиться отличать сообщение от личного штаба, от строителя или от какого-то дела … стандартизировать, кто является
  отправителем сообщения … в одном этапе вместе с … просроченным временем».
- 2963: «чтобы назывался Личный Штаб и Секретарь в зависимости от задачи».
- 2966: the line «✨ Секретарь смотрит на день…» of the landing film — «это надо сделать».

What exists (read in the code on 19 Dec): the notice door `lib/main-agent-cron/notice.ts` (636-8: an element's clock → the main agent's
bot, a header «icon of the kind + the agent's name» and the words as a quote, no model — his 2026-11-03 «верхняя часть должна сообщать о
том какой агент отвечает этим событием»); the card that stays last within a turn (915-10, `cardsDown` in `lib/agent-kit/progress.cjs`,
only this turn's cards); the node's busy line (`lib/agent-kit/busy-line.cjs`, 946-2) and the thinking line 🧠 of the progress layer.
Telegram facts (primary sources, read 19 Dec): a bot shows no sender name over its messages in a private chat — the name must be part
of the text; `date_time` entity format `r` is rendered as a link and updated live by the client (Bot API 9.5); bold works, text colour
does not exist; `deleteMessage` works for the bot's own messages younger than 48 h; `disable_notification` sends silently.

## Substeps (each: code → its proof → one commit → a line in current-steps.md)

| # | What | Proof |
|---|---|---|
| 1 | **One dictionary of voices** (core, shipped to every element by the agent kit): 🗂 Личный Штаб · 🗂 Секретарь (the HQ's agent, chosen by the task: time, the day and people → Секретарь, everything else → Личный Штаб) · 🛠 Строитель (the element's build process) · 📁 <matter> (a matter's own session) · ⏰ Напоминание (a clock, no model) · ⚙️ Узел (the node's service lines). Russian and English. | unit test of the dictionary |
| 2 | **Every message of an element's bot starts with its voice** as a bold first line. A hook on the Telegram reply tool adds it by the session's kind (build / working / matter) when the agent did not write it; the HQ agent picks Секретарь or Личный Штаб itself by the task (one line of its skill). | a test of the hook: present / missing / wrong voice |
| 3 | **The chat store keeps the sender**: `metadata.sender` of every UIMessage, written through `lib/chat/store.mjs` (the only door); the Mini App chat shows the same label. | store test + the Mini App screenshot |
| 4 | **The thinking line speaks with the voice**: «✨ Секретарь смотрит на день…», «✨ Строитель собирает…» — the existing progress line gets the sender's name and the sparkle; it vanishes when the answer comes, as today. | screenshot in «Рома 2»'s bot |
| 5 | **A reminder of an element comes into that element's own chat** when its person talks there (the notice door targets the element's bot); an element without a bot keeps the main chat. The header is the voice line ⏰. | live reminder in «Рома 2»'s bot |
| 6 | **The open reminder follows the talk**: one record per reminder; after every second agent reply in that chat the old copy is deleted and a new one is sent at the bottom, silently, with the bold «❗️ Срок прошёл <date r>»; the store keeps ONE message whose Telegram copy changes; the button carries the reminder's id. Order: the reminder is last, an agent's own card goes right above it (my pick, his word pending). | the bench below |
| 7 | **«Выполнено» without a model**: the clock entry is marked done in the element's calendar, the card is edited to «✅ Выполнено в HH:MM · на N минут позже», the button goes, the agent gets one line about it (the secretary's replan waits for Geochron's «check» door, secretary TZ §12). | the bench below |
| 8 | **Release**: the agent kit to every element, the custom template release, the core build (only after his explicit yes), then the servers. | builtAt, tags, an element's bot on a server |
| 9 | **The landing tells the truth**: the secretary block draws the voice as the message's bold first line, not a group-style name; the film re-rendered; SPEC §2.9 updated for Geochron. | the stills |

## The bench (two planes, with a negative control)

On «Рома 2» (kub97, its own bot): a reminder two minutes ahead → it arrives in kub97's chat with ⏰ → four messages of talk → exactly ONE
reminder in the chat after every surfacing (the bot's message list read back), the date ticking, the copies silent → «Выполнено» → the
edit and the clock entry done. The negative control: the same run with the follow switched off — the old card stays where it was.
The second plane: the store holds one reminder message and every message carries its sender.

## Not in this step

The secretary's replanning after «Выполнено» (Geochron's doors first); email to people outside Telegram (backlog, Roma 2958); a reminder
that notices lateness by itself (only by his word, secretary TZ §9).
