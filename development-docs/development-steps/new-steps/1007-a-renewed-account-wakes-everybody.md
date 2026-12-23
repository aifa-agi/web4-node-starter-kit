# 1007 — After an account change everybody whom the limit stopped goes on by itself

**His words, 2026-12-23, Telegram 3964 (11:32):** «Продолжай и пожалуйста проверь что Рома два и Геохрон тоже проснулись» — neither had. 3829: «Ни один агент я должен
простаивать ни минуты». Told him (3966): the cause is being repaired, after a change of the subscription all go on without me.

**The cause (read in the code):** a build or a matter's run the limit cut waits with ONE timer to the reset of the OLD account (`matter-run.cjs` `wait`), and nobody looks at the
record of the limits again; an element's own session cut by `rate_limit` has no road at all (`turn-cut.cjs` `planOf` → null). kub97's builder would have stood until 14:40 with
a fresh account since 11:32; s1f03 until somebody asked. By hand today: `logs/1007/builder-again.mjs <element>` (the element's own door, no `force`), `npm run task -- <id>`.

**Found on the way (23 Dec, the core's log of 11:30–11:34):** he changed the account in the PULT, not by /login: all three sessions were restarted on the new sign-in at 11:32:06
and then stood at an empty prompt. Claude Code gives `rate_limits` only after a call (its status line's docs), so the status line alone would not have told anybody. The record of the
limits still named the OLD account's 100 % — the runner asked again would have waited again. The first lines after a /login MAY name the new account with the old one's numbers (not measured,
covered: `numbersOf`).

**The shape — an event, never a poll** (`lib/agent-kit/renewed.cjs`, one rule, two who know the moment):
- the sign-in the node proved itself (`claudeLogin.onSignedIn`): the old account's numbers are dropped (`forget`), every live session restarts as before (944-5), and one the limit
  had cut gets the node's line `limit-resume` in the same conversation;
- the status line (`limits.cjs`), which holds the record before and after: another account (a /login in a terminal), or a window that held runs back and no longer does (a raised
  plan) → the core's door `/api/node/limit-renewed`, the node's key only. Then only the sessions the limit cut restart (the one that signed in itself — not), and get the line.
Both: a build or a matter that waits is weighed once more by ITS runner (`renewed` of `matter-run.cjs`, through `mount.cjs`: one element's slot lives in one copy of the kit), never forced.
NOT touched: a newer word in the session, a good end, a lost connection (960), a worker's cut (it shares the element's pulse), a closed session, a job that waits for memory; a window
that renews at its own minute keeps its roads (the runner's timer, the main agent's clock).

1. BUILT 23 Dec: `scripts/renewed.test.mjs`, 12 groups with their negatives — the status line runs as a real process against a stand-in core. The hash — in `completed-steps/1007-1.md`.
2. The live proof — the next change of an account after the build of 1.3.47: the log says «the limit is fresh — it goes on» and «it goes on by itself», `npm run where` shows nobody cut.
Not included: a worker's session (`<id>--work`) the limit cut — its job is given again (`npm run task -- <id> --work`), as before.
Rides in the core build of 1.3.47.
