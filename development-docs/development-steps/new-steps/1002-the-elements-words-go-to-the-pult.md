# 1002 — The elements' words go to the Pult; Telegram gets one short line that vanishes

**Asked by Roma, 2026-12-22 23:12 (Telegram 3855), verbatim:** «Слушай пожалуйста внеси изменения в свою архитектуру чтобы вот такие огромные
уведомления как выше не прилетали. Тебе по кругу раскрыть проблемы представь что у нас сотни или 1000 элементов и каждой шлёт уведомление на
что это будет похоже? Это будет просто ужас я думаю что достаточно будет отправлять исчезающую надпись один раз в несколько минут: у вас икс
уведомления от элементов открыть ведёт в пульт согласен? Переделай это». The shape is his own, the order is in it: it is built, not asked again.

**What brought the wall of text (read in the code, 2026-12-23):** an element says `npm run tell-core` → the wake door (`app/api/agents/wake/route.ts`,
`service: build`) → a line in my session → skill `answer-element` tells me «pass it to the person, naming the element» → I send the words whole.
The same with `supervision-done` and `report`. No code decides how much of it he reads. The clock's own notices already have a store with their
words (`lib/node/notices.cjs`, 50 kept) and a carousel «Уведомления» in the Pult until «Понятно» (893-5): the new kind joins it, no second store.

## Substeps

| # | What | Where | Proof (named before) |
|---|---|---|---|
| 1 | An element's words are kept by code as a notice of the kind `words` — its readable name, the time, the words; what the clock says of an agent's work (`work`, `missed`) joins them. Each kind has its own room: a thousand words never push a reminder out | `lib/node/notices.cjs`, the wake door | test; NEGATIVE: 300 words of ten elements — the open reminders are all there; an element's alarm for ITS OWN agent is not a notice |
| 2 | One line in Telegram: «🔔 7 уведомлений от элементов» with «📲 Открыть» into the Pult's list. At most once in five minutes, one line in the chat at any time: the next one takes the place of the last, and it leaves when he opens the list. No model | `lib/node/notice-digest.cjs`, the core's minute clock | test with a fake Telegram: 40 words in a minute → one line; the next after five minutes, the first deleted; NEGATIVE: nothing new → silence; everything read → the line leaves |
| 3 | The Pult: a list, not a carousel, for the elements' words — grouped by element, the newest first, a line opens whole, «Прочитано всё» | `lib/node/tg-app/page.cjs`, `page-window.cjs`, `state.ts` | a still at 390 px to him BEFORE the code of the screen; then live, dark too, 300 lines of 40 elements |
| 4 | I stop being the relay: `answer-element`, `supervise-element`, `NODE-LINES.md` — an element's words are never sent whole; what needs HIS decision is a card, what is a defect or a need is my work, the rest he reads in the Pult | skills, both languages of the node | `check:instruction`, `check:skill-classes`; a live `tell-core` of a test element → one line, no wall |

**Stays as it is:** his own reminders (⏰ and the deep memory's) come whole at their minute; cards that wait for his press; the battery and the
load (one per element already, 933-fix); a bot that died.

**Not in it:** the elements' own chats — each element's bot speaks to its own person.

**Where:** the worktree `data/workshop/core-signin`, branch `new-step-1002-words-to-the-pult`, on top of `main`. It rides in the NEXT core build,
never in the press of 1.3.46.

## Where it stands (2026-12-23 00:50)

- **Substep 3, the screen: drawn in the REAL page, sent to him 00:49** (stills `logs/1002/v2/`, the script `logs/1002/still.mjs <out>` — it answers the Pult's door with a sample). Code: branch `new-step-1002-words-to-the-pult`,
  WIP 62090f28a — `words-window.cjs` (`wordsRow`, `wordsWin`, «Элементы пишут»), wired in `page.cjs` and `page-window.cjs` (`win.kind === 'words'`, the address `?open=words:all`). Still to build for it: `words` in `state.ts` (every open notice of a
  quiet kind: id, at, from, who, text — and those kinds leave `notices`, the carousel), the action `wordsSeen {upto}` in `app/api/node/tg-app/route.ts` (marks all up to that moment, never one that came after; takes the Telegram line away), an element's own Mini App keeps its `notices` as they are.
- **Substep 1, as decided:** `notices.cjs` gets the kind `words`; `QUIET = words · work · missed`; KEEP counted per group — 50 for the rest as today, 500 for the quiet ones. Written at the wake door (`app/api/agents/wake/route.ts`: `service === "build"` and `from` an element, the reason of `tell-core` — read the
  script `tell-core` in the template for the exact body; an alarm for its own agent is not words). The name — `elementName(id, lang)`. The line to me stays as today: I judge it, I do not relay it.
- **Substep 2, as decided:** `lib/node/notice-digest.cjs` — `poke(root)` after every quiet notice and once a minute from the core's own clock (`lib/main-agent-cron`): something new since the last line AND five minutes passed → send one line with `web_app` «📲 Открыть» (`pultOpenUrl(root, lang, 'words', 'all')`), delete the
  previous one; nothing unread → delete the line. State `data/node/notice-digest.json` { at, count, msgs }. Send and delete — the way of `notice.ts` / `notice-retract.cjs`. `sendNotice` for `work` and `missed` goes to `poke` instead of its own message.
- **Substep 4:** `answer-element`, `supervise-element`, `NODE-LINES.md` (`tell-core`, `supervision-done`, `report`): never the words whole; a decision → a card; the rest he reads in the Pult.

## Decided to the line, 2026-12-23 01:10 (all the code read; NOTHING of it written yet - only the drawn window 62090f28a, rebased on 01450b94a)

- `lib/node/notices.cjs`: KINDS + `words`; `QUIET = words, work, missed`; an item carries `quiet: true` (`words` always; the other two when the sender says so) - old items without it stay in the carousel. Room per group: 50 for the rest, 500 quiet. New: `quiet(root)`, `seenQuiet(root, upto)`. The test «only the last 50» moves from `work` to `reminder`.
- `lib/node/element-words.cjs` (new): `wordsOf(text)` = `/Element (\S+) tells the architect: «([\s\S]*)»\. Pass these words to the architect/` (the template's `scripts/ask-core.mjs`, reasons `alarm` and `element-message`; an element's key path turns its brackets into [ ]); `take(root,{from,who,text})` keeps the words and gives the main agent's line anew by `node-line.cjs` `head('tell-core', id)`: «the node keeps them in the Pult, never send them on; a decision - a card; a defect or a need - your work; else nothing»; `glance(root)` = { n, els, names (3), at } for the state; `unheard`/`heard`.
- `lib/node/notice-digest.cjs` (new): `ready(root)` = the main bot with an admitted chat AND `pultOpenUrl` not null (else everything as today, whole); `poke(root)` serialized on `globalThis`; new since `upto` and 5 minutes since `at` -> one SILENT line (`disable_notification`) «🔔 У вас N уведомлений от элементов» + web_app «📲 Открыть» (`words:all`), then the previous one leaves by `notice-retract.retract`; opened, nothing unread, or a day old -> the line leaves; Telegram silent -> again next minute. Called at the wake door, in `sendNotice`, in the runner's minute.
- The wake door: `take` after `text` is built (`const text` -> `let`); the main agent not running (`resume.readMode(root,'build')?.running !== true`) -> `{ ok: true, kept: true }`, nobody woken and nobody asked; `npm run person` then says how many words came meanwhile, `npm run words` prints them.
- `sendNotice`: quiet = kind in QUIET, not `loud`, `ready` -> kept, the element's own bot copy as today, `poke`, `{ ok: true, sent: 0 }`. `missed` is `loud` when the entry was a reminder to the person (`node-notice`, `telegram-message`, a matter's nudge): a pill he was not told of is never hushed.
- The Pult: `state.words` = the glance only, never the texts (the state is polled); the window loads them: actions `words` (the list + `upto`; the chat's line leaves) and `wordsSeen {upto}`; `notices` without the quiet ones; an element's own Mini App without `words`. The window: spinner, error with «Ещё раз», «Новых слов нет ✓», the date beside the hour for an older day (`tm`). `logs/1002/still.mjs` answers by action then.
- CLAUDE.md section 4 «Cron»: «You pass the words on» changes too (his order 3855), then `check:instruction -- --seal`. The template's next release: `tell-core` prints what is true (`kept`).
