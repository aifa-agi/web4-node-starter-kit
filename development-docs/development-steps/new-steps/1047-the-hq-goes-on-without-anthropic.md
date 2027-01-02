# 1047 · «Личный Штаб» goes on when Anthropic does not answer: the work passes to OpenAI

**Status: STOPPED by his word, 2 January 2027, 10:59 (7019: «слишком много других дел сейчас остановлю эту работу»). The research is done, the findings go to the deep memory, no code, no call to OpenAI was made. Goes on only by his new word; the first act is part 0.** It grows from `pre-steps/2027-01-01-thoughts-the-reserve-mind.md`.

**His words** (7012, 2 January 2027, 10:52): «Можем ли мы параллельно запустить исследования которые опишет какие нам нужно сделать действия с точки зрения переключения работы стартового кастомного шаблона Личный Штаб режим при котором при отсутствии Anthropic все работы продолжает OpenAI … каждый раз по какой-то причине ты её откладывал … Может быть это не мешает исследованию и созданию плана?» Before it, 6856 (1 January): «нон-стоп работы над проектами … тревожный баннер … мог бы остаться тонкой плашкой … сделать задел на будущее и для мощных компьютеров … третий резервный режим работы на собственной локальной модели».

## What was found

**Three different absences.** (a) the limit: the hour of its end is known; (b) Anthropic is down or refuses the account: no hour; (c) the person has no Claude at all. (a) and (b) are one switch. (c) also needs a face without Claude Code: part 6.

**What the HQ really does, its own records of 14 days** (`kub97`; the price of the other models is the same tokens at OpenAI's price of today, an estimate: another model spends another number of tokens):

| Work | Runs | By Claude's prices | gpt-6.1-terra | gpt-6.2-sol |
|---|---|---|---|---|
| the routers: who is meant, a short answer | 71 | $0.68 | $0.26 | $0.51 |
| the planner and its small thoughts | 76 | $0.71 | $0.24 | $0.49 |
| the executor of matters, the secretary | 40 | $3.34 | $2.74 | $5.49 |
| covers | 33 | $13.32 | $3.12 | $6.25 |
| the builder | 60 | $395.00 | $80.92 | $161.84 |

So without the builder TWO WEEKS of the whole HQ on OpenAI are about 6 to 13 dollars, and a reserve works for hours only. A build is about 2.7 dollars on sol. The mail's packs run in the mail's element and are not in the table.

**What is easy.** Every small thought (routers, planner, reader, all packs of the mail) starts in ONE place, `router-run.cjs`: words in, one line of JSON out, no tools. `decide-run.cjs` weighs the limit before the call and names a refusal. OpenAI gives the same by Structured Outputs. 14 packs have benches, 1554 cases: the same cases judge the other model.

**What is new since the night's talk: the executor and the builder can move too.** OpenAI's agent Codex runs without a person (`codex exec`), prints JSON lines, goes on with a conversation (`exec resume <id>`), takes a form for its answer, reads skills as `SKILL.md`, and has hooks with our names (PreToolUse, UserPromptSubmit, SessionStart, Stop, PermissionRequest). Read today on learn.chatgpt.com/docs: non-interactive-mode, hooks, auth, build-skills, agent-configuration/agents-md, import.

**Where it bites:**
1. 🔒 In Codex a PreToolUse hook that fails, hangs or answers wrongly LETS THE CALL THROUGH, and a hook that is not trusted is skipped. Our boundary of an element is such a hook. So under Codex the wall is its sandbox (Seatbelt on a Mac, bubblewrap on Linux) and the server's own wall; the hook is only the second lock.
2. `AGENTS.md` is cut at 32 KiB by default; the instruction of an element is measured first, the limit is a setting.
3. The conversation does not cross: the other agent starts from the matter (`brief`, the last 30 lines). What the reserve did is written INTO the matter, or Claude will not know it.
4. The packs were tuned on Claude. A pack that falls on its bench stays shut in the reserve, and the person is told so.
5. Codex on this Mac does not start: 0.125.0, its program file is missing. An install is needed for part 3.
6. Claude Code itself is never pointed at a foreign model: Anthropic does not support it (code.claude.com/docs/en/llm-gateway, read 1 January).

**Who pays.** A key: «the right default for automation», by OpenAI's own page; its words are not used for training, logs up to 30 days (developers.openai.com, your-data). Codex may also sign in by a person's ChatGPT plan (Plus: 17 to 180 messages of sol in five hours); whether their terms let a node do so by itself is NOT settled, so the plan stands on the key.

**Telegram (his question 7018).** The connector is a plugin of Claude Code (`--channels plugin:telegram@claude-plugins-official`): without Claude Code it does not run. The node has a reader of its own, `idleTick` in the kit's `server/telegram.cjs`: it reads a bot every 3 seconds while the session of its agent is off (one reader for one bot), lets people in and answers with the state. So the bots and the chats stay; what is missing is the road from that reader to another model and back, for the HQ (part 4) and for the main agent, which this plan does not cover at all.

**What does not move:** the hands in the browser are the extension of Claude; the bookings wait and say so. OpenAI's own browser hands were not looked at.

## Two places
| What is needed | Whose it is | By which road it comes |
|---|---|---|
| The yes that OpenAI reads their matters and letters | the person's, each their own | one window, once; no yes, no reserve |
| The key and its money | the one who pays for this HQ | the secure window, the HQ's own key; never another person's HQ on the architect's key |
| The ceiling for a day | theirs | the same window, seen in the app |
| The hour when Claude is back | an instant, told by their wall | the limit's record; an outage has none and is said so |
| The language of the thin plate | theirs | their profile |
| Codex, its sandbox, the switch | the machine's | the core; on a server each HQ behind its own wall |

## The parts, each of use by itself
0. **The proof, before any code of the HQ.** The 1554 cases through luna and terra, sol only where terra falls. About 3.5 million tokens in for one whole pass: luna about $0.4, terra about $4, by estimate; the run stops by itself at $5. Gives the table «pack, model, right of all, seconds». It needs one small adapter of the bench (`run` is already a parameter of `decide`).
1. **One door of thought with a list:** the subscription, then OpenAI, later a local model. By the known limit beforehand; an outage after two refusals in a row; back only when Claude has answered once. An act with a number is never done twice. After it in the reserve: the chat understands, answers, puts into the calendar, plans, sorts the mail.
2. **The thin plate in the place of the red screen:** «Claude отдыхает до 11:30, работает резерв · потрачено $0.12 из $1». Drawn first, at 390 px, for his yes. Beside it the window of consent, key and ceiling.
3. **The executor, the secretary, the covers on Codex:** five made-up matters first, both agents, the same result asked for. What it did stands in the matter with the mark of the reserve.
4. **The bot during the limit.** The router's hook answers by code and stops the turn, so Claude is not needed for it. NOT proven: that Claude Code calls the hook while its account is at the limit. Tried once at the next real limit; if not, the node's own reader of the bot takes the words.
5. **The builder on Codex,** last and by his own choice for each build, with its price said before: in the builder's own copy, the same tests and guards; the merge waits for the usual check. First one small real build done twice, by both, and compared.
6. **An HQ of a person without Claude at all:** sign-in, the face in the terminal, the instruction. A plan of its own after 5.
7. **The local rung** takes the third place in the list of part 1; no other code knows of it.

**Where it is built:** parts 1, 3, 4 in the core (both templates call it, so every HQ gets it with a core update), part 2 in `kub97`, then the custom template. Part 0 and the drawing of part 2 touch nothing that is being built now; part 1 changes `router-run.cjs` and rides in a LATER core build than the one that waits for the bridge.

**Ready means:** the account of a test HQ marked as spent, ten phrases in the bot and one matter with its clock: all done by OpenAI, the price on the plate; the mark taken off, the next phrase goes to Claude and it knows what the reserve did. Spoiled: the key taken away, and the HQ says so instead of silence; the ceiling reached, and it stops.

## Not checked
The quality of any model of OpenAI on our packs (part 0 is for that) · the seconds of its answer · Codex by our instruction and hooks · the sandbox of Codex inside the wall of a server · the terms for a ChatGPT plan · how often Claude was away: the executor's records of 14 days hold no stop by the limit, the face's own stops were not counted.
