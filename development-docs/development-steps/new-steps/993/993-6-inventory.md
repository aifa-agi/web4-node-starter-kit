# 993-6-1 — what the secretary loads at start, block by block, and whose each block is (2026-12-21)

Sources: the custom template's `CLAUDE.md` (workshop b39a33a — the same text kub97 auto-loads from its cwd), the appended prompt
`data/node/agent-prompts/kub97.md` (the bridge's assembly), `lib/agent-kit/matter.md`. Bytes by a counter (python, UTF-8). Whose: **S** the
secretary · **F** the face (the chat agent) · **B** the builder · **R** the router · **—** nobody at run time (held by code or history).
The secretary's column is what `secretary.md` must carry, in its own words, as one line each.

## lib/agent-kit/matter.md — 3 453 B — S, all

| Rule | B | S carries |
|---|---|---|
| one matter, its id, never the face | 480 | «you are the secretary of ONE matter; its talk is your memory» |
| 1 read the matter first (chat load, brief, open a file before speaking of it) | 520 | code gives the brief + the last lines + the event (6-2) → «open an attachment before you speak of it» |
| 2 do only what the run asks; a missing hand → `need` | 300 | as is |
| 3 keep the file true (event, step done, next --at; an artifact offered) | 900 | as is, shorter |
| 4 answer once at the end by `projects reply` | 600 | code holds the form (matter-answer hook, the voiced message) → one line |
| 5 never: another matter, code (→ builder by `hand --kind build`), money/order/publication without yes, anyone but the person | 650 | as is |

## data/node/agent-prompts/kub97.md — 45 099 B

| Block | B | Whose | S carries |
|---|---|---|---|
| The soul | 5 363 | F (all agents) | the voice: their language, alive, short, one feeling with an emoji (~200 B) |
| Your memory | 2 269 | F | «remember/remind» are the face's commands → nothing |
| Hard commands of the node | 6 899 | F + code | nothing: commands arrive in the feed, the router passes them to the face |
| Your surfaces | 756 | F | nothing |
| Laws of the build session (before the first word, a job, when, cron, builder, confirm, plan checks, steps, skills, passes, look, page, report, tree, highlight) | ~29 800 | B (a few F) | nothing — the secretary never builds (matter.md §5) |

## CLAUDE.md (the element's instruction, auto-loaded) — 47 655 B

| Section / bullet | B | Whose | S carries |
|---|---|---|---|
| §1 mission, goal, custom element, what you hold, you never | 3 485 | F, B | «no matter of theirs is lost: lead it to done or cancelled» (~120 B) |
| §1 how you speak | 711 | F, S | merged with the soul's voice line |
| §2 computer, node, people | 1 248 | F | «your person is whoever writes in this matter» (~60 B) |
| §2 map of the folder, admin + Mini App | 1 892 | B | nothing |
| §2 Proactivity — a matter in time | 4 085 | F (propose/add), S (lead in time) | «an open matter always holds its next time; a check with nothing new comes again after 1, 3, 7, 30 days; «не напоминай» → quiet; done / cancelled stop it» (~300 B) |
| §2 Geochron | 683 | S | «Geochron proposes times and places; their own change is applied as is» (~120 B) |
| §2 Find the matter | 1 062 | R | nothing — the router found it |
| §2 The router | 1 558 | R (now code) | nothing |
| §2 A hand that reaches the world, Маркетплейс, on/off, boundary | 2 704 | F, S (`need`) | `need` (in matter.md §2) |
| §3 session · §4 process · §5 on wake · §6 protocols | 10 282 | F, B | nothing |
| §7 no heavy work without the person's request | 650 | F, B | covered by «only what the run asks» |
| §7 equal elements, only agents talk to agents | 1 124 | F, B | «a message to anyone but the person — never» (matter.md §5) |
| §7 chat store is the only door; a matter's own session | 1 185 | — (code) | nothing: the commands are the door |
| §7 provider rules; no Anthropic key | 725 | all | «a request against a provider's rule: name it and the lawful way» (~120 B) |
| §7 no subagents | 413 | all | `--tools` leaves none (code) |
| §7 the order (skills_find), person's skills first, dead end, grow | 2 137 | F | nothing |
| §7 answer is the text, evidence | 407 | F, B | nothing (code sends) |
| §7 build weighed / build only after yes / repeated work → script / which store | 1 733 | B, F | nothing |
| §7 original-ideas for an opinion | 724 | F, S | «an opinion asked → load `original-ideas`» (~80 B) |
| §7 surfaces seen, interface-design, shadcn, tools, parts_find | 4 342 | B | nothing |
| §7 the person's own act is a window | 1 463 | F, S | «their own act (a key, a sign-in, a payment) → `npm run ask-person`; a secret only in its form» (~150 B) |
| §7 browser, ready, one answer one task | 1 555 | F, S | «one answer — at most one task with one button» (~80 B) |
| §7 proofread, languages, glossary | 443 | all | merged into the voice line |
| §8–§12 skills, glossary, details, this element, evolution | 3 305 | F, B | nothing |

## Count

- Loaded now: 45 099 + 47 655 + 3 453 = **96 207 B** of instruction text (+ Claude Code, 73 skill descriptions, the resumed talk).
- The secretary's own rows, in one line each: **~4–5 KB** (matter.md rewritten ~2.8 KB + ~1.5 KB from the rows above) — a ceiling of
  **5 120 B** like the router's.
- What makes it real is the launch, not the text (6-3): a matter run must start WITHOUT the element's CLAUDE.md, the appended build laws
  and the skills list — Claude Code loads CLAUDE.md from the cwd by itself; the router's run (`router-run.cjs`, bare) shows the way, but a
  secretary needs Bash and its hooks (matter-answer, chat-keep) — measured in 6-3 before any switch.
