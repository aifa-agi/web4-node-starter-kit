# Step 986 — Geochron on every server: each repository holds only its own, the instruction and the skills say how projects and Geochron work together

Opened 2026-12-18 11:45 UTC by the owner's word. His words (Telegram 2426, the answer in card b0259dd9 at 11:29, his «Да» to my say-back
2439 in card 5472803c at 11:42) are kept verbatim in `current-steps.md` and the diary; the gist:

- the projects repository holds the projects, the Geochron repository holds Geochron;
- Geochron arrives with every server and sleeps until the person starts working with projects or planning;
- how an element works with Geochron while its projects are planned is fixed in the instruction (compact, so a server understands every
  process by itself) and in the skills; Geochron has its own part focused on itself, the core has its own;
- the work runs as checklists: the element reports to the core by its list, the core checks its own part.

Why now: on 2026-12-18 the Geochron landing was built in the custom element «Рома 2» (kub97) and its builder auto-pushed 7 commits to
Fractera/fractera-projects (step 985). The repository Fractera/fractera-geochron existed since 17 Dec; the 17 Dec plan to install it as
the node's native element `geochron` was never finished.

## Checklist G — Geochron's agent (today s1f03 «Геохрон», merged with fractera-geochron at fb5f0b1)

| # | Item | Proof it reports |
|---|---|---|
| G1 | A branch `publish` = the repository's history (7bd2d7a) + ONE clean commit with the element's whole tree; in it the passport is the repository's: id `geochron`, sleeps between calls and wakes on a call, NODE-CONTRACT port 24699; `.github/workflows/` removed. `main` keeps s1f03's own values so the element on this node keeps running. | `git log --oneline -3 publish`, its parent is 7bd2d7a; the passport lines |
| G2 | The person's verbatim words and Telegram numbers only in `study/` (outside git), in both branches; the old commits that hold them never leave this computer. | grep of both trees: none |
| G3 | Its own instruction (§11): how Geochron works with the projects, in line with the core's compact paragraph (given to it word for word), promising nothing unbuilt. | the §11 diff |
| G4 | Its own skills focused on itself: serving the projects — what comes in, what goes back, its rights, sleep and wake, the urgent path past it. | the skill files |
| G5 | The landing moved from «Рома 2» as its own public page, from `data/services/s1f03/geochron-landing/` (the bundle of fractera-projects at e108a75 and the material); its tests come along. | its unit and e2e results, screenshots |
| G6 | Its whole prebuild RC=0 on `main` and on `publish`. | the RC lines |
| G7 | A report to the core by this list, each item ✅ or 🔴 with a hash. | `reply-core` |
| G8 | Push `publish` to fractera-geochron main (fast-forward from 7bd2d7a) and a tag — ONLY after the person has looked at the live page. | GitHub compare 7bd2d7a…main |

## Checklist C — the core's main agent (me)

| # | Item | My proof |
|---|---|---|
| C1 | fractera-projects clean: kub97's one revert commit through its builder, no force; code == 6e268f6; projects.fractera.ai untouched. kub97 deployed only after the landing lives in Geochron. | `gh api compare 6e268f6...main` = development-docs only; the server's builtAt |
| C2 | Geochron's work checked by effect: its live page at 1440 and 390 (my script), its commits and `publish` on GitHub after the push. | screenshots, the log, the compare |
| C3 | The shipped registry: `geochron` (kind core, required, provides `geochron`, repo fractera-geochron, the tag of G8, port 24699); it sleeps by its passport and wakes on a call. Only this entry is committed — the node's local entries stay out. | `git show` of the commit; install on this node |
| C4 | CLAUDE.md, compact: Geochron in the list of natives; asleep until projects or planning, woken by a call; one bullet on how the projects and Geochron work together; sealed (`check:instruction -- --seal`). | the guard green |
| C5 | A core skill `geochron`: when to wake it, where planning talk goes, the contract in and out, what is built and what is not; its class in `skill-classes.json`; named in §8. | `check:skill-classes` |
| C6 | The custom template, the projects' side: one line in the element instruction and a section of the projects skill «planning → Geochron»; a template release; the elements take it by their own press. | the template's prebuild RC=0, the tag on GitHub |
| C7 | GLOSSARY: Geochron; «Проактивность» is the property of the whole system. | `check:term-hints` |
| C8 | The core's prebuild RC=0, then ONE core build — only after the owner's explicit yes. | the RC line, builtAt |
| C9 | On this node: `geochron` installed from the tag, asleep, a call wakes it (`/api/health` 200); then the card to delete the working copy s1f03 by his window, after its materials moved through the data spaces. | `npm run card -- geochron`, the health answer |
| C10 | The servers get Geochron with the next Fractera release, by his press. | each server's `card` |

Order: C1 now; G1–G7 in Geochron now; C4, C5, C7 drafted while Geochron works; C3, C6, C8, C9 after G8 gives the tag; C10 last.
