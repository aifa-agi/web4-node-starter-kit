# Step 1012 — the measurements before part 1 (25 Dec 2026, after Roma's «Начинай» 12:41 UTC)

Probe: `claude -p --model haiku`, an empty folder, `--setting-sources project --strict-mcp-config`; proof by effect (a file made or not).

## 1. Which tools a session sees at its start (Claude Code 2.1.358)
| launch | Chrome tools |
|---|---|
| `--chrome` (positive control) | 20 |
| `--chrome` + `permissions.deny mcp__claude-in-chrome__*` | 0 |
| `--no-chrome` | 0 |
| no flag, headless | 0 |

## 3. A broken lock hook (PreToolUse, timeout 3 s)
| the hook | the call |
|---|---|
| exit 0 (control) | passed |
| exit 2 (control) | refused |
| throws (exit 1) | **PASSED** |
| its file is missing | **PASSED** |
| hangs past its timeout | **PASSED** |
| throws, `… \|\| exit 2` | refused |
| missing, `… \|\| exit 2` | refused |
| silent, its own deadline 1.5 s → exit 2 | refused |

So the lock is written as `node lock.cjs || exit 2` with its own deadline far below the hook's timeout; risk 4 of the plan is closed.

## 1b. Subagents and continued conversations (counted by the calls themselves, not by the model's words)
| case | Chrome tools | the subagent's call |
|---|---|---|
| subagent, parent `--chrome` (control) | 20 | made, 1 |
| subagent, parent `--chrome` + deny | 0 | none |
| subagent, parent `--no-chrome` | 0 | none |
| a `--chrome` conversation resumed with `--no-chrome` | 0 | — |
| the same resumed with `--chrome` + deny | 0 | — |

## 5. Is his Chrome seen (`logs/1011/browser/seen.mjs`, the lines in `seen.log`)
Check 1 of 10: 12:43 UTC, seen, 5.8 s, $0.0012. Nine more run by themselves, one every 55 min from 13:34; fewer than 9 of 10 — part 6 goes before part 3.

## 6. Where the core starts Claude
- Agents' sessions and the matters' headless runs are assembled in ONE place, `agentArgs` of `_agent-kit/server/bridge.cjs` (the face — line 429, the matter — line 618): the lock goes there once.
- `router-run.cjs`, `instruction-review.mjs`: `--tools '' --strict-mcp-config`, headless, no Chrome tools. Headless without a flag: 0 Chrome tools.
- `/api/node/browser`: its callers are the elements (node or element key); nobody inside the core calls it over HTTP, `npm run browser` uses the same file.
- NOT looked at: the runs inside elements (their code is theirs) — feakv and kub97 name their own in their plans.

## Waiting
2 and 4 (what the hook gets from a real page; does the extension ask on a new site) open a tab in his Chrome: only when nobody is at the laptop (`ioreg -c IOHIDSystem`, HIDIdleTime over 600 s) — it was 0 at 12:44.
