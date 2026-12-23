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

## Where it stands (2026-12-23 05:55) - the code of all four substeps is written and green, it waits for a core build (Roma's yes)

- **What is where:** `lib/node/notices.cjs` (the kind `words`, QUIET, a room of 500 of its own, `quietOpen`, `seenQuiet`) · `lib/node/element-words.cjs`
  (`take` at the wake door, `glance`, `unheard`/`heard`) · `lib/node/notice-digest.cjs` (`poke`, `opened`, `ready`) · `lib/node/tg-app/words-door.ts`,
  `words-window.cjs` · `sendNotice` (`loud`), `all-clocks.cjs` (`TO_PERSON`) · `npm run words`, the line of `npm run person`.
- **Differs from the decision:** the main agent asleep - the door answers `{ ok, kept, pending }`: `pending` makes the template's script of today say
  «the person is asked in Telegram», which is the truth (the line leads into the Pult, where one press wakes the agent).
- **Proven without a build:** `scripts/notice-digest.test.mjs` 13/13 on a fake Telegram (40 words in a minute - one line; five minutes later one line
  about all 40; opened, read, a day old - it leaves; Telegram silent - the next minute; ten pokes at once - one line), `notices.test.mjs` 19/19,
  `tg-app.test.mjs`, the whole prebuild in lanes (red only `build-shell-kit`, by the place), types RC=0; ten states of the screen looked at
  (`logs/1002/still-2.mjs <out>`: 312 words of 40 elements, dark, an older day, loading, failed, none, read).
- **After the build, live:** one `tell-core` of an element - its words in the Pult, one silent line in the chat, the line gone when the list is opened;
  the same with the main agent off (`kept`); a missed `node-notice` entry still comes whole.
- **The template's next release (custom and native):** `tell-core` prints what is true (`kept` - «your words stand in the Pult; the main agent
  sleeps, your person wakes it there»), the element's instruction says where its words go.
