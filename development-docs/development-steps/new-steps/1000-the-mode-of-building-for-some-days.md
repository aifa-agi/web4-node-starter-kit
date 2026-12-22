# 1000 — The mode of building for some days, and the person's effort down to the builder

**Ordered:** Roma, 2026-12-22 19:15, Telegram 3792 (verbatim): «На всякий случай повторяю что мы работаем только на модели опус на режим усилия
Макс до 25 декабря. Проверяй всегда чтобы все элементы оставались на этом режиме когда речь заходит у строительстве». Checked steps 990–999:
no link (992, the builder's effort, is closed; its hole is found and closed here). Told him in 3803: what builds works on Opus max; the talk of
«Рома 2» builds nothing and stays on Sonnet unless he says so.

**Measured before the plan (2026-12-22 20:52):** Geochron built on high, one repair of the same day on medium: a session woken with no chosen
effort falls to the folder's default. The builder of «Рома 2» is fixed on high by the router (his card 5dd95b87 of 20 December) — right as a
rule, wrong for these days. ✗ And his own choice «max» in a matter never reached the builder: `handWords` handed over who chose, not what
(`startBuild` had no `effort`); I had told him in 3799 that his choice works there — it did not.

| # | What | Where | Proof |
|---|---|---|---|
| 1 | the effort chosen in a matter reaches the builder with an order and with «go» | custom template a26ea86 | the test red on the old road (`undefined` for `max`), green now; the whole prebuild RC=0, types RC=0. Live — with the next release |
| 2 | the node's mode of building as data with a last day: `npm run session -- build-effort max --until 2026-12-25 --said "…"` → `data/node/build-mode.json`; taken by every build of a builder and by a building session on Opus nobody chose an effort for; the person's own choice above it; it ends by itself | core: `lib/agent-kit/build-mode.cjs`, `matter-run.cjs` jobOf, `bridge.cjs` agentArgs | `scripts/build-mode.test.mjs` 6 checks with negatives (a past day, a broken file, a chosen effort, Sonnet, the working process) |
| 3 | «проверяй всегда» by code: `npm run where` names the live building sessions below the mode, `npm run task` says it when it hands a task to one | core: `scripts/main-agent-cli.mjs` | live after the core build: `where` with the mode set |

Not in it: the policy of the router (high by default stays), the talk of an element with a builder, Sonnet and Haiku.
Parts born here: none (no interface).
