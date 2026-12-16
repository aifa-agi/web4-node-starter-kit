# 981 — the node never presses «Exit Claude Code»: the account question after a /login, one press for all agents

Status: IN WORK (Roma 1795, 1797, 2026-12-16 13:38 UTC: «Каждый раз вижу такую ерунду похоже это ошибка строителя то есть твоя»; «подумай
как это решить чтобы больше этих ошибок не было и в следующем обновлении ушло решение»). Rides in Fractera 1.3.44.

## 1. What happened (logs/web4-out.log, 13:35–13:39 UTC)

Roma signed in to another Claude account with /login in the core's terminal. 13:37:07 my `npm run task -- kub97` went into kub97's live,
idle session (`deliver` → `pasteWhenReady`): the screen was quiet and had no question, so the text was pasted and Enter typed at 400 ms.
The submit made Claude Code ask «This session belongs to another account» — its cursor stands on «Exit Claude Code». 13:37:12 the card
(by the main agent). The node's spare Enters (409-3: at 2.5 s and 6 s, «a lost Enter is harmless») landed in that question: Claude Code
exited. 13:37:49 Roma pressed «Продолжить» → `no-session` («Агент сейчас выключен — напишите ему»), a dead card. 13:39:15 the session
started again and asked again — a second card.

## 2. Substeps

| # | What | Where | Proof |
|---|------|-------|-------|
| 981-1 | Every Enter the node types (the paste's spares, `/clear`'s) goes through one gate: never while a question of Claude Code stands on the screen (`questionOnScreen`, `dialog.accountQuestion`, `dialog.otherQuestion`); the skip is logged | kit `core/server/bridge.cjs` → `agent-kit:update` | a test with the real account screen: the gate refuses Enter; a plain prompt screen: it types it |
| 981-2 | A session that ended closes its terminal-question card (not when another session already replaced it); a press that finds no session closes the dead card too, with true words | `bridge.cjs` onExit, `lib/node/terminal-question.cjs`, `lib/node/tg-app/words.cjs` | test: `answer` with no session → the card is closed |
| 981-3 | A press on an account card is the person's answer for that pair on that login: kept in `account-moves.json` (`pressed`), and every other open account card of the same pair on the same login is pressed and closed at once | `lib/agent-kit/account-move.cjs`, `terminal-question.cjs` | test: two agents' cards, one press → both pressed, both closed, `consentFor` true |
| 981-4 | With the person's answer kept, a failed press («no-option» — the dialog still being drawn, ✗ 13:42:23: a card flew and was answered 6 s later) is tried again on a fresh look twice before any card | `bridge.cjs` seeQuestion | source test; live: the next switch sends no card |
| 981-5 | Prebuild green, commit; rides in the 1.3.44 build (after Roma's yes) | core | RC=0 of the prebuild log; live: the next /login — one card, one press, every agent goes on |
| 981-6 | Found 13:51: `watchStart` said «kub97: работа началась (запись журнала 13:42)» — that record was the `/login` command itself, the tasks of 13:42 and 13:44 never ran. A local command's record (`<command-name>`, `<local-command-stdout>`) is not a start of work | `lib/agent-kit/journal-since.cjs` | `scripts/journal-since.test.mjs`: a journal whose only new record is `/login` → «not started» |
