# 1007 — After an account change everybody whom the limit stopped goes on by itself

**His words, 2026-12-23, Telegram 3964 (11:32):** «Продолжай и пожалуйста проверь что Рома два и Геохрон тоже проснулись» — neither had. 3829: «Ни один агент я должен
простаивать ни минуты». Told him (3966): the cause is being repaired, after a change of the subscription all go on without me.

**The cause (read in the code):** a build or a matter's run the limit cut waits with ONE timer to the reset of the OLD account (`matter-run.cjs` `wait`), and nobody looks at the
record of the limits again; an element's own session cut by `rate_limit` has no road at all (`turn-cut.cjs` `planOf` → null). kub97's builder would have stood until 14:40 with
a fresh account since 11:32; s1f03 until somebody asked. By hand today: `logs/1007/builder-again.mjs <element>` (the element's own door, no `force`), `npm run task -- <id>`.

**The shape — an event, never a poll.** `limits.cjs` (every session's status line; behind a server's wall the relay runs it on the core's side) knows the record before and
after: the account is another one, or a full window became a fresh one → it starts `renewed.cjs <login>` detached, as `pulse.cjs` starts `turn-cut.cjs`. That script, for every agent
of that login (`claude-stop.cjs` `together`): a waiting build or run (`waiting.why` — limit · fiveHour · sevenDay) → its own door once more, no `force`, the runner weighs the limits
of today itself; a session whose LAST pulse is `turn-error rate_limit` → the wake door, the same conversation, «go on from the same place, never an outward act twice».

1. `renewed.cjs` + the two lines of `limits.cjs`; the wake door's reason `limit-renewed` checks the pulse itself, as `turn-cut` does. Tests on real files and a stand-in core:
   the account changed → both woken once; two status lines at once → one waking. *Neg.:* the same account at 96 % → 97 %, a person's newer word in the session, an element on its
   own login, a job that waits for memory — nobody is touched.
2. The live proof — the next change of an account: `npm run where` a minute later shows nobody cut.
Rides in the core build of 1.3.47.
