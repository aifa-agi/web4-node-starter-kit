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

**Approved:** Roma, Telegram 2968, 2026-12-19 17:23 UTC: «Да,в работу».

**Facts found while unfolding (19 Dec, 17:3x), they shape the substeps:**
- Claude Code 2.1.353 supports `updatedInput` in a PreToolUse hook («Modified tool input (PreToolUse only)», its own help text) — the
  voice line can be added by code to the `reply` of the Telegram channel, the model is not asked.
- **The official Telegram plugin 0.0.7 swallows every button press except its own `perm:allow|deny|more`** (server.ts:738: any other
  `callback_data` → `answerCallbackQuery()` and return), and while an element's session runs ONLY the plugin reads its bot (the node's
  `idleTick` yields, telegram.cjs:620). So «Выполнено» can never be a callback button: it is a **web_app button** (private chats only) —
  one tap opens a tiny page of the element's Mini App that marks the reminder done and closes itself. Send, edit and delete calls from
  the node are not exclusive: the node moves and edits the cards while the plugin reads.
- The thinking draft (615-2, `progress.cjs`, `sendMessageDraft`) is given today only to build sessions (`mode !== 'work' && !matter`,
  bridge.cjs): the secretary — the HQ's working process — has none. 989-2 adds the draft alone to work and matter sessions, without the
  turn cleaning of 639.
- The hooks of every element session are assembled by the master bridge `app/[lang]/(architectLayer)/architect/kits/_agent-kit/core/server/bridge.cjs`
  (copied into the sections by `agent-kit:update`) from the functions of `lib/agent-kit/modes.cjs`.

## Substeps (each: code → its proof → one commit → a line in current-steps.md)

| # | Substep (its file) | One observable result |
|---|---|---|
| 1 | `989-1.md` — voices: the dictionary + a PreToolUse hook on the channel's `reply` | every message of an element's bot starts with its bold voice line («🛠 Строитель», «🗂 Секретарь»…) |
| 2 | `989-2.md` — the thinking draft with the voice, also for work and matter sessions | «✨ Секретарь смотрит на день…» appears while the HQ agent works and vanishes with its answer |
| 3 | `989-3.md` — the chat store keeps the sender (template) | the store's message carries `metadata.sender`; the Mini App chat shows the same label |
| 4 | `989-4.md` — an element's reminder comes into its own chat | kub97's reminder arrives in kub97's bot with «⏰ Напоминание», not in the main chat |
| 5 | `989-5.md` — the open reminder follows the talk | after every second agent reply the old copy is gone and one new copy sits at the bottom, silent, with the live «❗️ Срок прошёл …» |
| 6 | `989-6.md` — «Выполнено» by a web_app button, no model | one tap: the card becomes «✅ Выполнено в HH:MM · на N минут позже», the clock entry is done, no model turn |
| 7 | `989-7.md` — release | the core build (after his yes), the agent kit in every section, the custom template release, the servers |
| 8 | `989-8.md` — the landing tells the truth | the secretary block draws the voice as a bold first line and the real «Выполнено»; the film re-rendered |

**The matter half — 9–13, proposed 2026-12-19 21:4x UTC, wait for Roma's yes** (his 3006: «уходи в работу по созданию всех необходимых
инструкций и навыков … для работы нашего Геохрон его обвязки с проектами»). Gaps found at 21:0x: G1 a matter's nudge is sent by the
element itself, so 5 and 6 never see it (Claire's 15:30 is a matter's step); G2 the notice names no file and no entry; G3 a plain
reminder arrives twice in an element's own chat since 893-9.

| # | Substep (its file) | One observable result |
|---|---|---|
| 9 | `989-9.md` — the core delivers every own-chat copy, with the matter's files (core) | a matter's nudge arrives once, the card with a row «✅ Выполнено · 💬 <title>» per file |
| 10 | `989-10.md` — the element stops its own copy when the core delivered one (template) | one copy with a new core and with an old one; G3 gone |
| 11 | `989-11.md` — the matter's door «Выполнено» (template) | a step done, a next step done (the check takes its place) or the matter done — by the entry's kind, no model |
| 12 | `989-12.md` — the tap reaches the matter; words settle the follow (core) | the tap marks the matter; «сделал» in words stops the next surfacing |
| 13 | `989-13.md` — the agent knows the open reminder (core hook + element skill) | «сделала / перенеси / не сегодня» after a reminder goes into the matter at once |
| 14 | `989-14.md` — the secretary's morning review in place of the code's checks (template, Haiku; Roma 3013–3018) | at 10:00 at most one secretary message instead of a pile of «Как продвигается…?» |

Order: 1 → 2 → 4 → 5 → 6 → 9 → 12 → 13's hook (the core and the agent kit, ONE core build after all of them — memory «ask before a core
build») · 3, 10, 11 and 13's skill ride ONE custom template release (7), with 974's template part · 8 last. Address: the core's main
(`lib/agent-kit/`, the master kit, `lib/main-agent-cron/notice.ts`, `lib/node/notice-done.cjs`); the custom template's workshop clone
(`data/workshop/fractera-custom-item-starter`) for 3, 10, 11 and the skill.

## The bench (two planes, with a negative control)

On «Рома 2» (kub97, its own bot): a reminder two minutes ahead → it arrives in kub97's chat with ⏰ → four messages of talk → exactly ONE
reminder in the chat after every surfacing (the bot's message list read back), the date ticking, the copies silent → «Выполнено» → the
edit and the clock entry done. The negative control: the same run with the follow switched off — the old card stays where it was.
The second plane: the store holds one reminder message and every message carries its sender.
The matter half (9–13): a matter's next step two minutes ahead → ONE copy with its row → «сделала» in words → the step done in the Mini
App and no surfacing after; a second matter → the tap → the same. Negative control: a plain reminder → still exactly one copy.

## Not in this step

The secretary's replanning after «Выполнено» (Geochron's doors first); email to people outside Telegram (backlog, Roma 2958); a reminder
that notices lateness by itself (only by his word, secretary TZ §9).
