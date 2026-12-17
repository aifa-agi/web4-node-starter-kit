# 983 — a builder beside the chat: the talk, ONE build and ONE matter run at the same time, each with its own memory

Status: CHECKED 2026-12-17 03:00 UTC by the fresh session (§9, its findings are in the text below) and STARTED — his go of 2007 asked for exactly this check; his agreed shape (§1) did not change.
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
- **F9 — a background command holds the run open (found by the check, measured + code.claude.com/docs/en/headless «Background tasks at exit»).** A command a `claude -p` run started with `run_in_background` keeps the process alive
  after its answer — 10 minutes by default, up to 2 hours — and then costs one more turn. The slot would be held by a forgotten `next dev`; a matter's run has the same hole today. → `CLAUDE_CODE_DISABLE_BACKGROUND_TASKS=1` for both lanes.
- **F10 — `--bare` «will become the default for `-p` in a future release»** (the same page): then a run would start with no hooks, no CLAUDE.md, no skills. Nothing to do today; `BACKLOG.md`.
- **F11 — the stash is one for all worktrees of a repository:** a `git stash` of the chat could pop the builder's work. Nobody stashes; unfinished work is a commit on its own branch.
- **F12 — the prebuild checks no types and prerenders nothing:** a commit can pass it and fail at «разверни». So the node's check before a merge is the prebuild AND `next build` in the copy.

## 4. Decisions (mine, one line each; he may overrule any)

- D1 The copy is a git worktree `<element>/.builder`, hidden by `.git/info/exclude` (no template change needed; without that line its styles LEAK into the site's CSS — measured), made at the first build and kept: the next one only
  catches up with main. Every build has a branch of its own, `build/<file id>`: a stopped one is left as a commit there and never mixes with the next.
- D2 Only the NODE writes main: its merge door, after the copy's whole prebuild is green. The builder cannot, the chat and the matters may not.
- D3 A build is a matter's file in Projects (its talk, steps, card) — no second store. A clear order is born as a file at once, with no start window: an order is the press (972's window stays for proposals).
- D4 A clear order goes to the builder at once, said back in one line; a vague or a big one — the three confirming lines first, as today.
- D5 Opus max for every build (1628). One build per element, a queue behind it; the same build never twice.
- D6 Merged is not live: the deploy stays the person's word («разверни»).
- D7 The limits (a start is held, a running one is never cut): a build waits from 85 % of the five hours or 95 % of the week, a matter from 95 % / 98 %, the chat never; «строй всё равно» passes. It starts
  by itself at the reset — one timer to a known minute, no polling.
- D8 An element whose template does not know the builder (no `lib/matters/builder.mjs`) works exactly as today.
- D9 The test bench is «Рома 2» (kub97): he kept it for this (1997). The template's workshop — for everything that needs no live element.
- D10 A build's conversation has an id DERIVED from its file's own session id: one file can have its executor (main folder) and its builder (the copy) without one `--resume` touching the other, and no second id is kept anywhere.
- D11 The bench of every run is the real `claude` against a local stand-in of the Messages API (`logs/983/fake-api.mjs`): real hooks, real processes, no model, no limit spent. A real model only for the router's wording (983-5).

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

## 9. The check before the first line of code — done 2026-12-17 03:00 UTC

- [x] every path of §2 opens and says what is written; F1 read again: `walled-session.cjs:88` gives every non-`work` run the tag `agent`, `bridge.cjs` `matterLaunch` passes `build`, the helper's `agent` verb stops that unit first
- [x] every point of §1 has its substep (1 → 983-4/5, 2 → 983-2/3, 3 → 983-4, 4 → 983-5/7, 5 → 983-8). Beyond his words: 983-6 — kept, because its one small hook (P5 is green) is also the road of the window's and the limit's lines
- [x] each substep names its two proofs; 983-1 gained a nearer one: this Mac has colima and lima installed, a Linux with systemd would prove the helper without a server — its image (hundreds of MB) is a download → his word, asked in the morning
- [x] the order holds; no shorter way to §5 keeps his shape (one writer without a copy breaks F3)
- [x] the probes of 983-2 ran before its code: P1–P8 green, numbers in 983-2 — the copy stays
- [ ] the law in both instructions gains the builder only by his word: the sentence is in 983-5, a card in the morning
- [ ] the week's limit (87 % at 02:35, reset 21 Dec 21:00): told him in 2010; said again only when it runs out
