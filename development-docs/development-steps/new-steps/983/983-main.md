# 983 — a builder beside the chat: the talk, ONE build and ONE matter run at the same time, each with its own memory

Status: PLANNED 2026-12-17 02:45 UTC; his go is given in advance (2007) on one condition — the fresh session CHECKS THIS PLAN FIRST (the checklist in §9), then starts.
The talk and every word of his: `pre-steps/2026-12-17-983-parallel-matters-and-a-builder.md`.

## 1. His words, and what I understood

- 2003, 02:17: «Если сейчас пользователь беседуют в чате может ли одновременно с этим идти не только дело но и строительство? Или сейчас мы зажаты ограничения потому что ещё
  это не разработали а разработали только параллельно работу агенты и дело?»
- 2005, 02:19: «Да это именно то о чем я с тобой говорил получается что у нас минимум стройка + чат +1 дело должны идти параллельно, верно?»
- 2007, 02:24: «Зафиксируй план сбрасывай контекст ещё раз проверь детальный план и запускаю разработку»
- Put off by him: several MATTERS at once (2003: «по поводу параллельной работы разных дел мы поговорим немножко позже»).

What he agreed to, as I said it to him (2004, 2006) — build exactly this shape:
1. The builder is separate, with a memory of its own, like a matter. The chat is always free and does nothing heavy itself: it hands work out.
2. It builds in ITS OWN COPY of the code, not in the working folder. Ready and checked — then it is merged into the main one.
3. One build per element, the rest wait in a queue.
4. «Сделай кнопку» in the chat → «передал строителю» → the talk goes on; the progress comes as a card, like a matter's.
5. Near the end of the limit they give way in this order: the build waits first, then the matter; the chat goes silent last.

## 2. What exists and is reused (read in code 2026-12-17)

| What | Where |
|---|---|
| the engine of a headless run: queue, one slot, `--session-id`/`--resume`, the record, the return after a core restart | `lib/agent-kit/matter-run.cjs` (`createRunner`, state `data/services/<id>/matters.json`, ledger `logs/matters-<id>.jsonl`) |
| its start | `bridge.cjs` `matterLaunch` → `agentArgs({ matter: true, mode: 'build', pass: 'main' })`; master `app/[lang]/(architectLayer)/architect/kits/_agent-kit/core/server/bridge.cjs`, copied to 13 groups by `npm run agent-kit:update` |
| its door | `app/api/agents/matter/route.ts`, open to elements in `lib/node/element-doors.mjs` |
| its laws | `lib/agent-kit/matter.md`; `withLaws` joins them to the element's prompt |
| the hand-over | template `lib/matters/hand.mjs`, `dispatch.mjs`, `routing.json` (`build` → Opus max, always), `npm run projects -- hand <id> … --kind build` |
| the card | template `lib/projects/telegram.mjs` `sendCard`, `editCard`; `feed-card.mjs`; a matter's talk, steps, cover |
| node-written files carried over a change of code | `lib/deploy/element-settings-carry.mjs`, `NODE_WRITES` in `lib/web4-items/element-code-state.ts` |
| the limits of an account | `data/node/limits/{node,own-<id>}.json` → `{ fiveHour: { used, resetsAt }, sevenDay: { used, resetsAt } }` |
| the boundary of an element's agent | `scripts/element-boundary-hook.mjs`, written into settings by `scripts/element-isolate.mjs` |

Measured (the template's workshop, this Mac): `node_modules` 927 MB, 58 690 files; a git worktree inside the folder + a clone of `node_modules` (`cp -c -R`) = **34 s**; removed without a trace. git 2.37.1.

## 3. Facts that shaped the plan

- **F1 — a DEFECT of what is already in the code and not yet on servers.** On a dedicated server `walledLaunch` gives a matter's run the unit tag `agent` — the chat's own. The root helper's `agent` verb
  starts with `systemctl stop fractera-el-<id>-agent`: a matter's run would STOP the chat, and a wake of the chat would stop the matter. It also runs under `--pty` while the runner talks through pipes and
  gives the task on stdin. Read in code, never seen live (968: «unproven there until a server runs it»). So «chat + matter» is proven on a computer ONLY. **1.3.44 must not go out before 983-1.**
- **F2 — two laws contradict.** The router (element instruction) hands `--kind build` to a matter's executor; `matter.md` §5 forbids it any code. A build asked in the chat can get stuck.
- **F3 — why a copy and not only «one writer».** The chat and the matters RUN scripts from the main folder (`npm run projects`, `chat`, `calendar`): half-edited code there breaks the talk; and a deploy builds from that folder.
- **F4 — where the copy can live.** `data/` — no: heavy trees under the core's root break its build (870, the 938k files of 2026-10-21). Beside the element — no: on a server `fe-<id>` has rights only to its
  folder and its data. Inside the element's folder — yes: it moves aside with it, the helper has `--in <sub>`.
- **F5 — a headless run's leftovers live on.** 2026-12-17: a forgotten `next dev` wrote into a moved folder and no element started after the core build (fixed: `itemsBack`). A run's end must leave no process in the copy.
- **F6 — a preview is loopback only** (`/api/node/preview-url`): from a phone nothing can be looked at before a deploy. So a finished build SHOWS a screenshot in its card.
- **F7 — the runner drops a queued job** that cannot start (memory): it is only logged. And a run refused by the Claude limit is dropped in silence (BACKLOG, 972-6, cancelled by him for matters 2026-12-15).
- **F8 — the bridge lives in the core's process:** every live proof of it needs a core build — his separate yes each time. So code and benches first, ONE build, then the live proofs.

## 4. Decisions (mine, one line each; he may overrule any)

- D1 The copy is a git worktree `<element>/.builder` on the branch `builder`, hidden by `.git/info/exclude` (no template change needed), made at the first build and kept: the next one only catches up with main.
- D2 Only the NODE writes main: its merge door, after the copy's whole prebuild is green. The builder cannot, the chat and the matters may not.
- D3 A build is a matter's file in Projects (its talk, steps, card) — no second store. A clear order is born as a file at once, with no start window: an order is the press (972's window stays for proposals).
- D4 A clear order goes to the builder at once, said back in one line; a vague or a big one — the three confirming lines first, as today.
- D5 Opus max for every build (1628). One build per element, a queue behind it; the same build never twice.
- D6 Merged is not live: the deploy stays the person's word («разверни»).
- D7 The limits (a start is held, a running one is never cut): a build waits from 85 % of the five hours or 95 % of the week, a matter from 95 % / 98 %, the chat never; «строй всё равно» passes. It starts
  by itself at the reset — one timer to a known minute, no polling.
- D8 An element whose template does not know the builder (no `lib/matters/builder.mjs`) works exactly as today.
- D9 The test bench is «Рома 2» (kub97): he kept it for this (1997). The template's workshop — for everything that needs no live element.

## 5. What can be SHOWN at the end (the scene he described)

On kub97, from his Telegram: «сделай …» → within seconds «передал строителю», a card «🛠 Строю» → he talks about a holiday and is answered at the usual speed → in the same minutes a matter's clock fires and
its own answer comes → the card's steps move without new messages → «✅ Готово» with a screenshot → «разверни» puts it live. `ps` shows three separate `claude` at the same time.

## 6. Substeps, in order

| # | Result | Where |
|---|---|---|
| 983-1 | on a server a matter never stops the chat: every run has a unit of its own — **before 1.3.44** | core |
| 983-2 | an element has a copy of its code that does not disturb it: both prebuilds green, the live site untouched | core |
| 983-3 | a finished copy is merged by the node — or main stays untouched with the reason | core |
| 983-4 | the builder runs in the copy beside the chat and a matter; its end leaves no process | core |
| 983-5 | «сделай кнопку» reaches the builder, the chat is free; nobody else changes code; the core's tasks too | template + core |
| 983-6 | the person's words reach a running build between its steps; stop, go on, «как стройка?» | core + template |
| 983-7 | the card: started → steps by edits → ready with a screenshot (a mock to him first) | template |
| 983-8 | the limit and the memory: who waits, until when, nothing lost; a build longer than its window goes on | core |
| 983-9 | ONE core build, the scene of §5 live on kub97; template release; 1.3.44 with 983; the proof on a server | all |

Each is its own file here. 983-1 stands alone (the release may go right after it, if he wants 1.3.44 earlier). 2 → 3 → 4 → 5; 6, 7, 8 rest on 4 and 5.

## 7. Laws this step must not break

`CLAUDE.md` §3 (a matter's own session; the chat store is the only door) · §6: no subagents, no timers beyond D7, English commits · the wall (skill `server-wall`: rights, what crosses, stubs that return what
the real one returns) · the element's code is never read or edited by me (kub97 does its part itself; my own reading of `WEB4-ITEMS` is refused) · `agent-kit:update` after the bridge's master ·
`check:words`: never «block» for a section · explicit paths in `git add`, the prebuild's RC read before every commit (✗ 2026-12-17: a timed-out command never reached its `git add`).

## 8. NOT in this step

Several matters at once (he put it off) · native elements and the core's own main agent (me: I still build and talk in one session) · the design studio's test pages (its own flow stays) · a live view of the builder's terminal ·
a «Выложить» button if he does not choose it in the mock · moving old builds' history.

## 9. The fresh session's check before the first line of code

- [ ] every path of §2 opens and says what is written here; F1 read again in `walled-session.cjs` (unitTag) and `fractera-element.sh` (`agent`)
- [ ] every point of §1 has a substep that delivers it, and no substep builds what he did not ask
- [ ] each substep has its two proofs, one with a negative control, named before the code
- [ ] the order: does anything need a later one? is there a shorter way to the scene of §5?
- [ ] the probes of 983-2 are run BEFORE its code; a red P1–P3 changes his agreed shape (the copy) → he is told first
- [ ] the law in both instructions («a matter's work …») gains the builder only by his word: the sentence is in 983-5, shown to him
- [ ] the week's limit at the start (86 % used on 2026-12-17 02:29, reset 2026-12-21 21:00): say it to him once, go on
