# 993-R — the router's instruction, closed (summary)

Roma, 2026-12-20, Telegram 3251: «мы можем закрыть работы нового маршрутизатора? И залить его в репозиторий GitHub таким образом, чтобы
если что можно было откатиться к предыдущей версии … потом сообщить мне, какая в итоге получилась инструкция по размеру».

## What was built

- `lib/instructions/element-v2/router.md` — the router of a person's Personal HQ (custom element). Roma's description (Telegram 3237,
  verbatim in `data/node/router-bench/roma-3237-router-description.md`) merged with the minimal pack: the front desk that never does the
  work and never waits (code carries out the decision, watches the executors, brings their answers under their labels); the person's
  tree (section › group › item › folders › matter › events › actions); six desks — answer, matter, new, build, review, ask; the builder
  by the nature of work (a site, a landing, a page, a web app, a Mini App — Roma 3237, so the landing case is build); per matter part —
  unit (event | action | matter), kind (talk | hint | text | plan | research), where (feed | chat — the answer in the feed first, a button
  into the matter's chat for a live discussion); when / until counted from «Time now»; memory facts in the input; `sure` for the ladder
  (Roma 3239–3241: one Opus call at max effort when Sonnet is not sure); seven held-out examples, none of them a bench phrase.
- `lib/instructions/element-v2/router.schema.json` — the decision's strict form.
- `scripts/router-bench.mjs` — the bench: a headless `claude -p` with ONLY the pack (no tools, no MCP, no skills, an empty folder), the
  ladder, code grading desks, matter ids, kind, unit, where, when, until; tokens and seconds per call. Cases (personal, outside git):
  `data/node/router-bench/cases.json` — 18 of Roma's real phrases + 11 written in his style (`made: synthetic`).

## Measured

- Size: router.md 4.4 KB (4 103 characters, 776 words) = **1 353 tokens** (two headless calls, empty system prompt 601 vs router.md 1 954).
  v1 was 2.3 KB. The face of today carries its prompt file ~14.5k + the element CLAUDE.md ~15.8k tokens of instructions.
- One decision at start: **~3 051 tokens** (Claude Code's base + the pack + the schema + the input) vs ~72 000 for the face's first call
  today (≈ 24× less); ~5.9 s per phrase on Sonnet medium.
- Bench (run 2026-12-20 17:32): **29/29 on Sonnet medium alone**; `sure: false` never fired — the ladder is wired but NOT exercised.
- Voice fixed by effect: «Рада» → «Рад»; «обращайтесь», «Уточните» → «Обращайся», «Уточни».

## Commits — and how to roll back

- v1: `93f0840ba` (17/18). v2: `5c00327cb` (29/29). Both on the fork's `workbench` branch (aifa-agi/web4-node-starter-kit).
- Roll back to v1 (the pack and its bench together): `git checkout 93f0840ba -- lib/instructions/element-v2 scripts/router-bench.mjs`;
  the v1 cases are kept in `data/node/router-bench/cases-v1-2026-12-20.json`. Nothing runs the router yet, so a rollback touches no
  live element.

## Not done — the next steps, each on Roma's word

1. Hard cases for the ladder: phrases where Sonnet should hesitate; prove that `sure: false` catches the real errors (a negative control).
2. The answers' forms by code (`data/node/router-bench/chat-superstructures-ru.md`, Roma 3247): 21 of 30 superstructures already come
   from code; 9 depend on the model remembering a command (the matter card first — `lib/agent-kit/matter.md` p.4). Proposal: code renders
   the form from the decision and the executor's words; an answers bench with negative controls.
3. The tree + Geochron + build review (Roma 3245): Geochron is not in the registry yet; build cards' searchability unchecked; the
   per-message hook gives the agent one line, the router needs candidates.
4. Wiring the router into the custom template (993-5), the bench on kub97 before/after (993-7), a Fractera release (993-8).

## v3 — after the review of the old instruction (Roma 3257–3259; commit 412c29539)

- The review (`scripts/instruction-review.mjs`, 11 fresh Opus-high windows over kub97's prompt file and the template CLAUDE.md):
  330 rules; for the router 27 had, 288 not its business, 15 candidates. Each candidate became a bench case run WITHOUT a rule
  first (`data/node/router-bench/cases-review.json`): 5/15. Real gaps went in — desk `command` (the node's hard commands of
  `lib/agent-kit/commands.json` without `reminder`, plus `memory`), a tree item is `new` (unit item), `asked` on a matter asked for
  in so many words. False alarms stayed out (build status / build anyway / a yes to the builder, a capability request). A reminder
  said to the HQ is `new`: an element's reminder lives in its own calendar (CLAUDE.md §3), never the deep memory's.
- Size 1 546 tokens (4.9 KB), start ~3 400. Bench 29/29 + 15/15 on Sonnet medium.
- The replay on Roma's 21 real messages to «Рома 2» (`scripts/router-replay.mjs`): 12 same in substance, 3 better, 3 unsure
  (to Opus), 2 different but sound, 1 miss by the search (a voice typo «экран» for «кран»).
- Roll back to v2: `git checkout 5c00327cb -- lib/instructions/element-v2/router.md lib/instructions/element-v2/router.schema.json`.
