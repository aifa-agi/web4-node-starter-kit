> **How it is routed (2026-12-22, 21:50):** finding 0 — fixed, Fractera 1.3.46 (branch `hotfix-1346`), its proof is case (z) of `scripts/node-update.test.mjs`. 1, 2, 3, 5 — defects of the core, one step: 1001. 4 — a wish, the same step last.

# Six findings of one evening: a deleted element comes back in the update, false alarms, a question asked twice, a lost answer, a blind door, an import taken for a path

fractera.ai, 2026-12-22, core 1.3.43, Claude Code 2.1.356, walled elements root and updwa. Times are the node's clock (CET). Found by reading the code and tonight's logs and conversations; nothing in the core was changed.
The release 1.3.45 touches none of the files named here. In the order of what they cost; 0 stopped the update to 1.3.45 and lies in the signed report too (card «Ошибка для ядра Fractera»), 4 is a wish, 5 is small.

## 0. The update brings back an element its person deleted, and then cannot pass

22:14:44 the update to 1.3.45 started; 22:16 it stopped at the guards: `ОШИБКА [port-unique]: services[18] (updwa): порт 24686 уже занят элементом «tinhp»` (`logs/node-update.log`). The node returned whole.
tinhp was deleted by Roma today (~17:50); updwa was born after it and got its port. The working registry has no tinhp. HEAD had it: the update of 14.12 committed the registry (08849de44), nothing commits it after a birth or a deletion.

**Cause:** `scripts/node-update.mjs` 677 reads `theirsRegistry` from the tree AFTER the merge. The fork did not change the file, so the merge keeps the node's own HEAD version, tinhp included. `mergeRegistry(theirs, ours)` meets an id the node does not know and takes it as Fractera's new element.
So every element deleted since the last update comes back at the next one; with its port taken, no attempt can pass.

**Proof in memory:** `mergeRegistry(<the merged file>, ours)` → 19 elements, came back: tinhp, 24686 tinhp+updwa. `mergeRegistry(<origin/main's file>, ours)` → 18, nobody.
**To do:** read the fork's registry from the fork (`git show <fork>:WEB4-ITEMS-REGISTRY/web4-items.json`, as line 497 already does). **Proof:** delete an element, let a newborn take its port, update: it passes and the deleted one stays gone; the control: a new native of Fractera still arrives.
**Here:** the current registry was committed (3eaf3b057) and the update started again at 22:22:57. **The outcome:** done at 22:40:14, release 1.3.45, core 2adb12329, check failures [], 18 elements, the deleted one did not come back; root and updwa returned to their conversations.

## 1. `not-started` is false: the task was taken, the check does not see it (3 of 3 alarms tonight)

Each one wakes the main agent for nothing and tells it to send the task again; a second send would double the work.

| Alarm (`logs/web4-out.log`) | What the conversation holds | Why `journal-since.cjs` `scan` says «not» |
|---|---|---|
| 20:02:59 root (5227) | a `user` record of the task, 19:59:59 | 6.35 MB were written after it before the check (8 lines with pictures): it left the last 4 MB the scan reads |
| 20:14:04 updwa (5252) | a `user` record of the task, 20:11:08 | 6.84 MB after it (5 lines with pictures), the same |
| 22:07:54 root (5407) | 22:04:55 `queue-operation enqueue`, 22:05:54 `remove`, `reason: absorbed_mid_turn`, and an `attachment` of type `queued_command` with the task's text | the scan takes `remove` out of the queue and never counts it as taken; only a `type: user` record with text is `took` |

Proof of the third: `journal.scan(dir, <22:02:17>)` on the live conversation answers `{"state":"not","tookAt":null,"waiting":null,"files":1}`, and at 22:08:16 the agent was still writing. `busy-line.test.mjs` already knows `absorbed_mid_turn`.

**To do:** a) `remove` with `absorbed_mid_turn` (or an `attachment` `queued_command`) after the paste = `took`. b) The window goes by time and not by bytes: read backwards until a record older than the paste.
c) Look: this task was pasted into a running turn (turn-start 21:50:48, no turn-end), which 850-3 forbids. `turnRunning` asks whether the screen printed within 3 s; a long silent generation does not print. The pulse knows a turn that has not ended.
**Proof of the fix:** the three conversations above as fixtures, each `took`; the control: a task put into a session that stands on a question, still `not`.

## 2. The account question answered on its card comes back as a second, unreadable card

1. ~21:54 Roma signed updwa in under another account (not by the Telegram form: no `[claude-login] updwa` line after 20:02:23). 21:54:25 the card «Claude спрашивает: продолжить разговор … на новом аккаунте?» (5397), 21:54:39 he pressed (5398).
2. 21:55:40 a second card (5399): «Агент «Архитектура» стоит на вопросе Claude в терминале». Its reason begins with about 120 «▔» and is cut at «You won't be». It is Claude Code's second screen, «Continue this session as B?».
3. **The outcome:** he did not see what it was; the core told him in words, he pressed «Continue» at 22:04:54, and the agent went on at once. It had stood for nine minutes with his messages unread.

**Cause:** `bridge.cjs` `seeQuestion` answers the second screen only when `account-move.cjs` `consentTo` finds an agreement, and only the switch form writes one (`agree`). `terminal-question.cjs` `answer` presses the first screen for the card and keeps nothing.
By the form both screens are answered (build, 20.12, 10:25:23–25: no card). `dialog.cjs` `otherQuestion` strips `─│╭╮╰╯` and not `▔`, so the line eats the 300 characters of the reason.

**To do:** a card of kind `account` answered «go on under B» keeps the agreement A → B, then presses; `▔▁▏▕` leave the words before the cut.
**Proof:** a login changed in the terminal → one card, one press, no second card; the control: another account C → a card again.

## 3. An answer to a question of a design pass goes to the main pass, and the pass that asked never sees it

1. 21:49 root closed its main pass and started «design». 21:53:32 the design pass asked with `ask-core`. The node's own line to me ends with the command to answer: `npm run task -- root "Answer from the core to «…»"`, with no word of the pass.
2. 21:58:09 I answered by it: `[agents/wake] root: проход main ждёт — идёт сессия прохода design`. The answer waits for the main pass. The queue has one place per element (`queuedPass.set(element, …)`): the answer of 21:51 was overwritten.
3. The same lines close a design session whose screen is quiet for 4 s (`whenIdle` → `session.stop`): an agent that asked and ended its turn to wait would be closed by the very answer. Read in the code, not seen.
4. Sent again as «Build process, design: …» it came into the session that asked.

**To do:** `ask-core` carries the pass of the asking session, and the command in the line begins with its word. **Proof:** a question from a design pass → the answer lands in the same conversation; the control: a question from the main pass.

## 4. A wish: the eyes door cannot look at a draft

`POST /api/node/eyes` builds the address from the element's registered port, so it sees the live site only. In a design pass the element draws on a draft server of its own, on a spare port, and has no eyes there. It also asked for a clip to a selector and a hover before the picture.
Here the core takes them with a script of its own data folder, on a file the element writes. It keeps the wall by the kernel's table: `/proc/net/tcp` gives the uid of the listening socket, and only a port of `fe-<id>` itself is looked at (tried: a neighbour's port and a dead port are refused).

**To do:** an optional `port` in the door's body, allowed only when that socket belongs to `fe-<id>`; `--clip <css>` and `--hover <css>` in `scripts/eyes.mjs`.

## 5. The boundary guard takes an import inside a python heredoc for a path on the disk

22:23:24 root, writing `iso.ts` and `warmth-iso.ts` of its own draft from `python3 - <<'E'`, had to wait for my permission: «outside the element's folder: …/data/_libs/iso». The text holds `'../../../_libs/iso'`; from the file that imports it, it is the draft's own `(publicLayer)/_libs/iso`.
`element-boundary-hook.mjs` resolves such text from the target file for Write, Edit and `cat > file <<E` (`fileTextPaths`), and from the session's folder for the body of any other heredoc (`shellParts`, `head`).
In `data/node/permissions.jsonl` six of 107 questions are of this kind (28.11, four on 07.12, 22.12). Each wakes the main agent and holds the element up to eight minutes.

**To do:** a quoted relative path after `from`, `import` or `require(` in the body of a heredoc is an import, not a path. **Proof:** this command passes; the control: `open('../../../x','w')` in the same heredoc still asks.
