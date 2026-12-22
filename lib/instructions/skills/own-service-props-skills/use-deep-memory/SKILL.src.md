---
name: use-deep-memory
description: >
@C  Both natures. Your person wants something kept or brought back — «запомни», «сохрани», «не забудь», «напомни о», «что я говорил
@C  про…», in any language. Load it before keeping or recalling, and before you design how anything is kept or found: which store of
@C  the node already does it.
@N  Both natures. Which store of the node keeps what — load it before you design how anything is kept or found. And whose job a
@N  person's «запомни», «сохрани», «напомни о…» is, when it is said to you.
---

@C# The deep memory — remember and recall, for your work
@N# Which store of the node keeps what

@C**Process: both** — keeping and recalling are the working process (data only: no commit, no build; a few lines in your person's
@Clanguage); the section «Which store» serves a design in the build process.
@N**Process: both** — the table serves a design in the build process; a person's words passed on are the working process, one line.

> A hint in HOW: know a better way for the case in front of you — do it and say so.

@CThe node's memory element keeps facts found by meaning, with their date and source; every element has its own space in it, opened
@Cwith its own key — a neighbour never finds what was said through you, and the core's main agent reads every space with the node's
@Ckey (core steps 596, 654, 825-3; the element got the main agent's memory skill in step 910-4).
@C
@C## A memory request — by purpose, never by a word
@CThe owner of the node, 2026-10-26: «анализ прямого совпадения это вариант который нельзя использовать» — 82 languages, typos, a
@Cphone's autocorrect. Read what your person wants:
@C- to keep a fact of your work for later — a client, a product, a decision of a project, what was done → **remember**, in your space;
@C- to get back what was said or kept → **recall**;
@C- how you should work with them («отвечай коротко») → your way with them from now on, and remember too when they asked;
@C- a time («напомни завтра в 9») → your calendar (skill `schedule-cron-automations-calendar-reminders-recurring-and-one-time-tasks`),
@C  never the memory;
@C- a decision of the step you are building with them right now → verbatim into `development-docs/current-step.md` (skill
@C  `use-development-docs`), not the memory;
@C- their own life outside your field, or the node itself → the core's main agent keeps it: `npm run tell-core -- "<their words>"`;
@C- the same word in another task is not memory: «запиши меня к врачу», «сохрани файл в проект».
@CUnclear — one short question.
@C
@C## Remember and recall
@C- `npm run memory -- remember "<their words, as said>" [--project <group>/<item>]` — a project of your Mini App map travels with the
@C  words (skill `telegram-mini-app`); `npm run memory -- recall "<the question>" [--project …]` brings back the facts, how sure, and
@C  the pages tagged with that project.
@C- Your command keeps words: a photo, a PDF or a voice note — keep in words what it is, whose and why, and say so.
@C- `===MEMORY_ASLEEP===` — the memory sleeps by default: send the line the command prints (`npm run tell-core -- "turn on the deep
@C  memory for my task …"`), tell your person in one line, and run it again when the core answers.
@C- In Telegram reply first, in one line («Принято, запоминаю»), then the result: say what the memory kept from its answer, never more;
@C  a refusal — its reason, in their words. Recall: one answer — the fact, its date and where it comes from; a guess said as a guess;
@C  nothing found — «об этом ничего не записано».
@C
@N## A person says «запомни» or «напомни» to you
@NIt is not your job unless section 11 of `CLAUDE.md` says you keep it: the core's main agent keeps, recalls and reminds. Read what they
@Nwant by its purpose, never by a word (82 languages, typos, a phone's autocorrect), pass it on whole — `npm run tell-core -- "<their
@Nwords>"` — and say so in one line. A decision about the step you are building with them goes verbatim into
@N`development-docs/current-step.md` (skill `use-development-docs`). «Запиши меня к врачу» or «сохрани файл в проект» is no memory at all.
@N
## Which store — before you design how anything is kept or found
The owner of the node, 2026-12-04 (Telegram 3579–3585), after the core's main agent nearly built a second mirror of the projects tree
beside the graph the node already has: «…из-за того что отсутствует такой навык … чуть-чуть не построил зеркало». Before you design
storage, search, a mirror or a memory — this table first; a second copy of what a store already does is the defect.
@C- What your key opens in each store and how to call it — skill `use-own-stores`.
@N- What your key opens in each store — ask the core (`npm run ask-core`).

**What the deep memory is** (the native element `memory`). A phrase, a photo, a PDF or a voice note is parsed ONCE by a model — Claude
on the node's subscription, or OpenAI while the node's key has money on its account — into facts laid into four stores: a row of the
data element's table, a vector by meaning (the node's `embeddings`, no key), a ready graph of who and what is connected in its own space
of the graph element, the whole thing in the object store. A recall climbs from cheap to expensive — the table, the graph, the vectors,
at most one model call — and answers with the date, the source, how sure (affirmative · presumed · depends) and the depth it reached.
Every element has its own space; the core's main agent reads every one. Its prices and limits: every remember costs one model parse, so
it keeps what a person said and decided, never every click; it is off by default and wakes for a memory task, or by itself while more
than 1 GB is free; it never works while `embeddings` is down; it cannot forget yet.

| The job | The store |
|---|---|
| keep what a person said or sent and find it by meaning, with its date and how sure | the deep memory — remember / recall |
| a structure written by functions — a tree, a catalogue, a mirror — found by meaning with its neighbours, no model | the graph directly: a ready graph into a space of your own (`lib/fractera/knowledge.ts`, `learn` and `ask`); one call ≈ 2.4–3.5 s (a process per call — never before every message); a repeated insert REPLACES an entity's description and ADDS a chunk whose text differs (the same text is the same chunk); an entity cannot be deleted yet; a `file_path` mark uses `:`, never `/` (LightRAG keeps only what follows the last slash), and comes back in `file_path` (`origin` names whose space answered); the similarity threshold is asked per query — 0.45 held on the node's skills base and on the chats, measure your own; the meaning misses a bare abbreviation and a declined word — a words layer by functions beside it |
| one passage found by meaning | the vectors (`lib/fractera/vectors.ts`) |
| an exact list, a filter, a count, a state, a date | your tables in the data element |
| what was said in a conversation, before every message, free | the base memory — the diary and its recall hook; nothing to call |
@C| what your person cares about, for one warm footnote | the interests (skill `proactivity`) |

@CStores combine — a tree in your tables, its mirror in the graph, your person's words in the deep memory — but each job lives in ONE
@Cstore.
@NStores combine — a list in your tables, its mirror in the graph — but each job lives in ONE store. What a call brought about a person
@Nstays in none of them (skill `use-personal-data`), unless section 11 names it among what you keep.
@C- Your Mini App's chats already are such a structure: threads in your tables, their mirror in your graph space `projects`, found by
@C  the meaning and the words together (`lib/projects/`, `npm run projects`, skill `telegram-mini-app`) — take it, never a second one.

## Never
@C- Keep or recall when your person switched memory off («не запоминай») — until «запоминай снова».
@C- Promise forgetting: the deep memory cannot forget yet.
@C- Keep someone else's personal data beyond what the work needs (skill `use-personal-data`).
@N- Keep, recall or promise to forget for a person: that memory is not yours.
@N- A second copy of what a store of the node already does.
