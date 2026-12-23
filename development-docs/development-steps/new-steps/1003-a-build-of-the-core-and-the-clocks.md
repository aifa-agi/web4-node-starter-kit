# 1003 — A build of the core never eats a reminder, never gives a false order, never asks the person what the node knows

**Why:** 2026-12-23. The build of 09:58–10:05 stood over 10:00: four entries of kub97 did not run, one of them Roma's own (the wardrobe), and the
node said «его процесс не работал (упал …)». After it the node showed him a card for Claude Code's own question about Geochron's old talk. At 10:24
«обновлять нечего» came to me with «fix the cause and start the update again». Found by me, told to him (3902); his standing word 3607.

1. **The clocks — DONE.** The element: `lib/cron/late.mjs` (template custom, 342de64f, branch `w-1003-late-minutes`): a beat every minute (the time of the
   empty file `data/cron-beat`); at the start the minutes since the beat are gone through, an hour back at most, when the computer was on all that time;
   the computer was off — skipped (his decision in 465). A late reminder: «Опоздало из-за перезапуска, было на 10:00.» above its words.
   The core (b88c6f973, branch `new-step-1003-a-build-covers-a-reminder`): the lid keeps its times (`data/node/lids.json`), the watcher waits three minutes after the
   core's start and names the build. Proofs: `late.test` 7/7, `clock-watch.test` 5/5; the element's real server: a beat seven minutes old → the entry ran, no beat → nothing.
   OWED: the native template has the same `lib/cron/runner.ts` — the same file and edits with its next release; live proof — the next core build over an entry.
2. **An update with nothing new — DONE** (b88c6f973): `afterUpdateStopped('done')` wakes nobody. `update-wake.test` 5/5.
3. **Claude Code's «Resume this conversation?» — NOT BUILT.** The screen: «Resume this conversation? This conversation has been inactive for 8h 58m and is 403.6k
   tokens long. Resuming it will use about 4% of your 5-hour usage limit.» · «1. Resume» · «2. Start a new conversation  Claude can look this one up if you refer to…».
   - `lib/agent-kit/dialog.cjs`: `resumeQuestion(o)` beside `limitMenu`; `seeQuestion` in the kit's `server/bridge.cjs` presses it right after the limit's menu
     (`dialog.choose(s, /Start a new conversation/ | /Resume$/)`), two tries, then the card as today. The kit is one source, its copies by `npm run agent-kit:update` per group.
   - The rule: the last turn was cut (no end in `logs/turns-<id>.jsonl`) → Resume. It ended, and the state record (`development-docs/current-step.md`; the core's
     `current-steps.md`) is younger than that turn's start → a new conversation. It ended with no record written → Resume.
   - Cheaper still: after a build an agent whose turn had ENDED comes back with no words at all (`wakeAfter` in `lib/deploy/agent-return.cjs` pastes
     «core-back» to everyone — each paste reads the whole window again); only a cut turn gets them. Check first what starts a session without a text.
