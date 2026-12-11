# 953 — No heavy work without the person's request

Intake 2026-12-11 22:13 UTC: fractera.ai's main agent, forwarded by Roma (Telegram 667) — verbatim in `953-fractera-report.md`. Roma's
words (Telegram 391 on fractera.ai): «Никакие тяжелые задачи такие как Quiz или риверс инжиниринг не запускаются без явного требования
пользователя. Запрет на уровне центральный инструкции вкастомных и нативных элементах а также в ядре.» Told Roma the plan (668).

Serves: none

## Substeps

1. The birth (`scripts/main-agent-cli.mjs` create): no wake by default; `--start "<the person's words>"` is the only wake; without it
   step 1 is written PLANNED and `current-step.md` says «wait for your person». DONE (code).
2. The core's law: CLAUDE.md §4 «Create an element» + §6 «No heavy work without the person's request», sealed (a91938b53d7e). Skills
   `create-element`, `supervise-element`, `study-for-element`. DONE.
3. The element instruction source (`lib/instructions/element/element-instruction.src.md`): §5.3 (a greeting gets an answer and one line;
   a started first session asks the quiz) and §7's law → both templates (`instruction:element -- templates`); the templates'
   `product-quiz` §9. Rides along: TS5097 of 952 (`allowImportingTsExtensions` in the custom tsconfig). Template prebuilds + full tsc.
4. Template releases (custom v0.3.290, native v0.1.106), pins, the core's prebuild.
5. Proof (the report's own): a fresh element born here without `--start` → no session started by the birth, `current-step.md` «waits»;
   the person's «Привет» → an answer offering the quiz, no commit beyond the birth; negative: with `--start` it wakes with step 1.
6. Release 1.3.39 (the core code changed → a core build first, after Roma's yes).
