# 979 — an element bot's «App» button comes at the person's first message, whoever reads it — CLOSED, live

**Roma's words:** 1598 «в очередной раз снова сработала фигня: создался новый элемент у которого не создался сразу же приложение … Ты
вроде бы это фиксил», 1600 «это уже наверно четвёртый или пятый раз за последние неделю».

**Cause (logs/tg-menu-elements.json):** the bot factory set the button the minute the bot was made → Telegram «Bad Request: user not
found» (no chat yet); the fallback «at the first message» (`tg-menu.cjs` ensureElement) lived only in the core's own poller, and the
element's agent already ran with the Telegram channel — the plugin polled the bot, the core never saw the message.

**Commit:** core 3b204ad7 — `lib/agent-kit/pulse.cjs` (menuFirst at a Telegram turn of an element session; the record answers first, so a
chat that holds its button costs no process) → detached `lib/agent-kit/menu-first.cjs` → `ensureElement`. Live with no build (hooks read
the source).

**Proofs:** kub97's button read back from Telegram itself (getChatMenuButton → web_app «Приложение» …/ru/tg); Roma saw it (1602); the
path: kub97's record removed → `menu-first.cjs` set it again (ok, okChats his chat); the chat regex takes a channel line and refuses a
terminal prompt. **Owed:** the next newborn's first message, end to end.
**Mistakes:** I first told him it needed a core build — corrected the same minute (hooks read the source).
**Evolution of skills:** none. Surfaces seen: none — the bot's own button, read from Telegram.
