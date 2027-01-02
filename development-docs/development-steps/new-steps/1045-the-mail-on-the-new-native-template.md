# 1045 · The mail moves to the new native template

**His words:** 6910 (2 January 2027, 02:03) «Я хочу ускорить разработку и возможно уже сейчас мы можем с тобой начать процесс переноса почты на новый нативный шаблон?» · the card of the plan, 02:17 «Разрешаю» (the move and the Russian words in the code) · 6916 (02:30) «Если почту можно делать параллельно то это нужно делать параллельно … не ждать если можно не ждать».
**The plan:** `data/services/mail/move/plan.md` (13 parts, its own estimate 4 h 20 min, 365 calls), assessed «partly», approved.

## Two places
| What is needed | Whose it is | By which road it comes |
|---|---|---|
| The day and the hour | the person's | `tz` of the envelope, kept with the box for the looks nobody asked for; the server's zone as a last resort goes in part 3 |
| The language of an answer | the person's | `lang` in the input |
| The mailbox and its password | the person's | the core's window, the vault of the asker; made-up boxes alone until the switch |
| Who asks | the machine's | the key of the door, given to a tool by `needs: ["who"]` |
| The base, the vectors, the model | the machine's | the node's stores by the element's own key, the core's door `decide` |

## Substeps
- **A. The birth** of the trial element `rxknt`, «Почта, новая» (native, part of the project): started 02:36, `logs/1045/birth.log`. Its tree takes the place of the old one under the id `mail` at part 13. Its agent builds parts 1 and 2 at once, on made-up mailboxes alone.
- **B. The core's part, the starter's next version** (v0.2.3), each place with a test and its negative:
  1. `who`: the sheet says `needs: ["who"]` → `run` and `check` are given the asker; the contract shows it. Parts 3 to 6 wait for this one alone.
  2. `own/checks.json`: the element's own checks go with the prebuild.
  3. refusals of a tool's own, a list in its sheet.
  4. `own/addresses/<name>.mjs`: an old address leads to a tool, by the same common road.
  5. `own/clock.mjs`, `tick()`: a minute of its own without waking an agent.
- **C. The release** of the starter: his press (the node's key may not write there), then the pin.
- **D.** Parts 3 to 12 by `rxknt`. **E.** Part 13, the swap, by his own yes.

## Log
- 02:12 the plan read whole · 02:17 his yes · 02:36 the birth began.
- 02:51 the plan of `rxknt` assessed «partly» and approved by his «Разрешаю»; parts 1 and 2 given · 02:55 B1 `who` done in the clone of the starter, bc462b0: 18 samples of 18, four spoiled copies red · 03:00 the limit at 79 %: `rxknt` rests after part 1 until my word after 06:35.
