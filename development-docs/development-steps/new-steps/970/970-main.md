# 970 — the router: every phrase finds its matter, every matter its model, and the choice learns from the architect's own actions

Status: IN WORK since 2026-12-16 01:10 — his card a9513b2b: «Запускай разработку маршрутизатор уже прямо сейчас но если ты
забираешься что-то удалить из вышесказанного то подумай а что из этого понадобится для того чтобы нам создать в будущем шаге landing Pro
проекты потому что я хочу рассказывать о нашей отстройке от Duett». → nothing of the talk is deleted at 970's close without its
landing part carried into 980 (done at once: `pre-steps/2026-12-16-980-…md`, «Material for the landing»). 970-1 started. The talk and every word of his: `pre-steps/2026-12-15-970-matter-router.md`
(1303 … 1639). Order he set: 978 closes → 970 → 980 (the landing «Fractera and Claude Duet», like design.fractera.ai).

## 1. His goal, in his words

«маршрутизатор стал нашим самым сильным инструментом» (1634) · «идеальный результат дёшево» (1625) · «пользователь который начинает
диалог попадает на маршрутизатор в итоге он получает дело из той или иной модели с той или иной степенью усилий» and «систему его
эволюции … архитектора мог вызвать разбор, обратиться к Dashboard Logi вызовов модели» (1639). His three loves (1632): fast and cheap for a
hint and a short talk · the middle one for texts · the maximum for long reasoning and builds, «потому что … всегда экономичнее». A build
born from a matter («не умею» → a tool) is Opus max, always (1628). By contradiction (1634): a matter's talk may start on Haiku with
«не нравится — подними модель» one tap away; the raise is recorded.

## 2. What is there (read 2026-12-16, not guessed)

- The element's face reads its bot (the official plugin, one poller): every phrase of the main feed reaches the face anyway — so the
  face's own turn IS the router; no second model call per phrase (the plugin cannot be bypassed: channels are a research preview).
- A matter's work runs in its own session: `runMatter` (template `lib/matters/dispatch.mjs`) → the core's `/api/agents/matter` →
  `lib/agent-kit/matter-run.cjs` (Opus keeps its effort, Sonnet/Haiku run on medium — 840-4; no choice → `launch-model.txt`, sonnet).
- The person's choice: the Mini App field sends model/effort with EVERY message (its default too) → `chat_messages.metadata`; a clock and
  a press take the last one (`matterModel`). The gap: «Рома выбрал» and «по умолчанию» look the same.
- The ledger: `logs/matters-<element>.jsonl` — model, effort, cost, turns, time, ok per run. Covers pick by the week's remainder (971-4).
- Measured: the node's week 87 % used (resets 2026-12-20 11:00 UTC); a resumed run of a long matter ≈ $0.7–1.4 on ANY model, a fresh short
  one cents → the hypothesis: the money is in what a run re-reads, not in the model (not proven: no token split in the ledger).
- Claude Duet (its page, read 2026-12-16): Opus 5.5 by default, proactive work on the plan's limits — the place the router differs.

## 3. The shape

1. **Understanding is the model's, policy is data.** The face names the KIND of each part of a phrase: talk · hint · text · one
   matter's plan · comparison/research · build/long planning. A table `routing.json` (the element's, edited only through 970-7) maps a
   kind to a model and an effort. Starting table = his three loves; build/long planning = Opus max, never routed down.
2. **The person's choice is sacred.** Marked `by: person` only when they touched the picker or pressed ⬆️; the router never changes it.
3. **Three knobs, not one:** model · effort · context (a run starts from the matter's short summary + its last messages when the step
   allows — 970-1 decides by numbers whether it pays).
4. **His actions are the satisfaction** — no ratings: ✅ moved on / pressed «В работу» / closed · ✏️ «не то», a correction · ⬆️ raised
   the model after an answer (the strongest) · ↩️ reopened or repeated · silence counts for nothing. The face stamps the matter's last
   run in the same turn it reads the phrase.
5. **Learning is rare, strong and approved:** a script builds the week's table (no model); «разбор маршрутизатора» — one Opus pass
   reads it and proposes ≤3 edits of `routing.json`, each with its numbers; his yes or no in a card.
6. **A low week never cuts silently:** below 20 % left the card asks.

## 4. Substeps (each its commit, its proof; one template release where it can ride)

| # | Result | Where | Proof |
|---|---|---|---|
| 970-1 | the ledger says where the money goes: per run input · cache write · cache read · output by model, plus `kind`, `by`, `rung`; a day of real runs | core `matter-run.cjs` (runtime module — a core restart, his yes) | a table of the day: face vs matter runs, resume vs fresh |
| 970-2 | `by: person` kept apart from the default; `matterModel` returns who chose; a test: the choice survives a run, a clock, a repair, a restart | template field + `dispatch.mjs` | the test, red without the fix |
| 970-3 | the router turn: the face splits a phrase into talk / existing matters / new ones, hands each part to its matter (`projects hand`, why `words`) with the model the table gives, answers «Рома, в сообщении два дела 👇» + a card per matter | template sealed instruction §2 + `projects hand` + `routing.json` | his 1303/1379/1442 phrases on a sandbox — expected answers written BEFORE the run; then live on «Рома 2» |
| 970-4 | the card's ⬆️ «Поднять модель»: redoes the last answer one rung up, marks `by: person` and stamps ⬆️ | template card + door | press on the bench (390 px) and live |
| 970-5 | the stamps ✅ ✏️ ⬆️ ↩️ into the ledger by the face's turn | template + core ledger | a week of real stamps |
| 970-6 | the Pult page «Расход моделей»: kind of work · model · runs · price · % «не то» · % raised, by week | core Pult (mock to him first) | eyes 390 px, his look |
| 970-7 | «разбор маршрутизатора»: the week's table → one Opus pass → ≤3 edits with numbers → his card | core command + skill | one dry run on the first week |
| 970-8 | **now part of 983 (the builder)** — a build task from a matter starts its element on Opus max; a low week asks, never cuts | core `task` + router | a test each |

## 4a. Progress

- **970-1 code done, 4f5cf298** (core): `matter-run.cjs` keeps each run's `modelUsage` → `result.tokens` {model: in, cw, cr, out, usd} plus
  `kind` and `by` (person | router | default; a queued merge keeps the person's choice); `turn-usage.cjs` + `pulse.cjs` (turn-end) write the
  face's turns to `logs/turns-<element>.jsonl` from the transcript (each API call once; the turn bounded by the person's prompt; no words
  copied). Tests: `scripts/matter-run.test.mjs` 12/12 (a broken split → 2 fail), `scripts/turn-usage.test.mjs` 3/3 (no dedupe → all fail);
  in the core prebuild. A real face turn of «Рома 2» read: 3 calls, cache written 47 387, cache read 121 033, output 1 117 — the answer is
  ~1 % of what was moved. The face ledger is live now (hooks read the source); the matter half waits for the core restart (one build with
  978-5).
- **970-2 code done, workshop a9cd163** (custom template, not released — rides with 970-3/4): `lib/matters/choice.mjs` is the one rule
  (`lastChoice`, `byOf`, `RUN_BY`) for the field, the chat door and every run; the field sends `by: person` only after a touch or when it
  restores their own choice, else `by: default`; the door keeps `by` beside the model; `matterModel` → `{ model, effort, by }`; the clock
  and the press pass it; `runMatter` sends `by` (person | router | default) only with a model. A talk kept before 970-2: a model other than
  Sonnet counts as theirs, a bare Sonnet as default. Tests in `dispatch.test.mjs` 10/10 (without the fix: 2 fail); narrow tsc 0 errors.
- **970-3 code done, workshop (after a9cd163)** (not released): `npm run projects -- hand <id> "<words>" --kind …` (`lib/matters/hand.mjs`):
  the part kept in the matter's talk as the person's words with `route: { kind, pick, effort, by }` (never `model`), its executor started
  on `lib/matters/routing.json` (his three loves); the person's choice wins, a build Opus max always. The sealed law «The router» in
  `lib/instructions/element/element-instruction.src.md` → the custom template's CLAUDE.md + seal. A defect the test found: `matterModel`
  read the newest row with «"model"» — a hand-over hid the person's choice; fixed (newest 50, `lastChoice` reads only an own `model`).
  Tests `hand.test.mjs` 4/4, whole template prebuild RC=0. **Behaviour plane** (`logs/970-3-router-kind.mjs`, expected answers written
  before the run; his 1303/1379/1442 + five kind probes): **Sonnet 8/8** ($0.076), **Haiku 7/8** ($0.005; miss = his 1303: the drawer
  part lost, one new matter — the same miss as probe2). The live plane: «Рома 2» after the release.

## 5. Not in 970

The main chat → «Личный Штаб» with a button is 974 (the core's side). The landing is 980. A second message store or a copy of the
talk in the ledger: never — the ledger keeps ids, the words stay in the matter's chat (the one door).
