# 952 — the limit meter after an account change, a task to a session on the limit screen, TS5097 in the custom template

Intake 2026-12-11 20:02 UTC: the aifa.dev server's main agent, forwarded by Roma (Telegram 645) — verbatim in `952-aifa-report.md`.
Started after the weekly reset (Mon 14.12 21:00 UTC): the week stood at 99 % when it came; told Roma (Telegram 646).

1. **Meter stuck at 100 % after the element changed its Claude account** (r5o5m, Юля). `lib/agent-kit/limits.cjs` writes
   `data/node/limits/own-<id>.json` only from a live session's status line. Hypothesis: a session parked on «Stop and wait for limit to reset»
   runs no status line, so the record never moves. Questions to aifa.dev sent (Telegram 648): the record's `at`, the same account
   yes/no, the core log 19:50–20:50 CET, context.json's `at`, the passport output.
2. **A task to a session on the limit screen never arrives** (`already` → queued «when the screen is free» → `not-started` after 3 min).
   Idea from the report: after `not-started` on the limit screen the node restarts the same conversation itself.
3. **TS5097 in the custom template v0.3.289**: `lib/own-site.test.mts` imports `./own-site.ts`; `**/*.mts` is in tsconfig. Root found the
   same (18:15). NOT proven that `next build` fails: root on v0.3.289 built and deployed at 18:16. Fix: `allowImportingTsExtensions: true`
   in the template's tsconfig (valid with `noEmit`), a template release, and the new trap «full tsc» into the template's prebuild.
4. **`npm run passport -- me` → «the core did not answer» in `app`** — unverified by the reporter.
5. **A person's message queued in a live session is lost across a core build** (r5o5m: Юля's Telegram 162, 2026-12-10 23:52 UTC,
   `queue-operation enqueue` with no turn; the return after the 11:53 UTC build passed only her earlier «hello»; she waited 20 hours).
   Ask: the return after a build carries the queued messages too. Likely the same root as 2: an insert «when the screen is free» fails
   silently. The report's second version (Telegram 651) added this item; `952-aifa-report.md` is that version.

Roma, 2026-12-11 20:03 UTC (Telegram 649), verbatim: «Имей в виду проблемы не критично можешь зафиксировать её аккуратно решить обновлять сейчас не будем» — no release now; solve carefully.
