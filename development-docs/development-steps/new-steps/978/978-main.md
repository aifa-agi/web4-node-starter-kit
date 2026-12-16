# 978 — deleting an element clears its place in every store of the node

Status: IN WORK (23:20). 978-1 done in the core (558a3dac). 978-2…4 tasks given at 23:18 to data, storage,
vectors, graph, memory (one contract: GET/DELETE of the element's place, X-Data-Secret, a commit «978:», no deploy, no push). Asked by Roma, 2026-12-15 ~23:05 (terminal): «Почини удаление, чтобы чистило хранилища». Found while deleting «Рома 2»
(dqtfc, his 1568).

## 1. What is wrong (measured 22:35–23:10, not guessed)

`lib/web4-items/element-delete.ts` wipes the element's folder, its `data/services/<id>/`, logs, DNS, tunnel, invite, draft, supervision —
and never touches its space in the shared stores. After dqtfc:
- data element: `data/elements/dqtfc.db` 512 KB + journal 3.9 MB (139 rows), and older orphans `j58fl`, `zkya7`, `hrutb`, `sgnou`,
  `fc4vk`, `nzy4a` (its card, «Its data»); an old copy inside its build `.next-a/standalone/data/elements/dqtfc.db*`.
- graph: `data/services/graph/spaces/el-dqtfc.projects` 2.3 MB, `el-nzy4a.projects`, `memory-dqtfc`, `memory-zkya7`.
- deep memory: `data/services/memory/{memory-log,graph-labels}--{dqtfc,zkya7}.*`.
- storage: clean for dqtfc (its agent, 22:51); vectors: not checked yet (an element sees only its own collections — by owner).
- the core's own defect: the page-copy step writes `data/services/<id>/static-copy.json` AFTER the data wipe, so seven dead ids
  (b00x0, fc4vk, hrutb, mpso1, sgnou, zkya7, dqtfc) keep a folder; k86z7 an empty one.

## 2. The shape (our laws: a store owns its space; the core only asks)

Every store gets ONE door «forget element <id>» behind the node data key (X-Data-Secret), built by that store's own agent in its own
field; the deletion door calls each after the folder is gone and writes one step per store (`spaces: data ok · storage ok · …`), a
refusal said aloud, never silent. The core never opens a store's files itself (§3: the data element is the only door to data).

## 3. Substeps

| # | Result | Who |
|---|---|---|
| 978-1 | the page-copy state goes to the core's own log, `data/services/<id>/` stays gone | core `element-delete.ts`, `static-copy-start.cjs` |
| 978-2 | data: `DELETE /db/elements/<id>` drops `data/elements/<id>.db` (+ -wal, -shm); refuses a living id | data's agent (task) |
| 978-3 | storage: forget the files and rows owned by `<id>`; vectors: forget `<id>`'s collections | their agents (tasks) |
| 978-4 | graph: forget spaces `el-<id>`, `el-<id>.*`, `memory-<id>`; memory: its `--<id>` files | their agents (tasks) |
| 978-5 | the deletion door calls the five doors, its sheet shows what each store held; a test with a fake element | core |
| 978-6 | the old orphans: `npm run spaces -- orphans` lists them (no model); wiped only after Roma's yes to the list | core + his card |
| 978-7 | one core build (his yes first), the natives' releases, live proof | core |

Paths: data `/db/elements/<id>`, storage `/media/elements/<id>`, vectors `/vectors/elements/<id>`, graph `/api/graph-element?element=<id>`,
memory `/api/memory-element?element=<id>`. Released by `npm run template -- rollout native … --elements <id> --with-own-commits <id>`
(or the element's own release line, as memory v2.2.59 was). A store that is off (memory by default) → the step names the leftover.

## 4. Proof

Plane 1 — a test element born and deleted: before, each store answers it holds something of it; after, each says nothing, and a living
element's rows are untouched (negative control). Plane 2 — the orphans' list before and after, by the stores' own answers. A refused
store door leaves the deletion «ok with a named leftover», never a lie.

## 5. Reports (each store's own words, short)

- **vectors** 23:53 — `GET/DELETE /vectors/elements/<id>`, X-Data-Secret only (Element-Key 403, none 401, bad id 400); removes `el/<id>/…`
  collections with the index; test:element-place 6/6 (held 3 → removed 3 → held 0, neighbour and node records intact, a broken delete
  caught); prebuild RC=0; commit 1d18c60, not deployed, not pushed.
- **storage** 23:53 — `GET/DELETE /media/elements/<id>` (port 24693, also through data's /media), X-Data-Secret only (Element-Key 403,
  none 401, bad id or `node` 400); removes media rows owner=<id> of any visibility with their files and icon sets; test:element-place 21/21
  (3 → removed 3 → 0, a second DELETE zeros, neighbour and node intact, a broken owner filter caught); prebuild RC=0; commit 245fbfd.
- **data** 23:53 — `GET/DELETE /db/elements/<id>`, X-Data-Secret only (401/403, bad id or `node` 400); removes `data/elements/<id>.db`
  with -wal, -shm (the open handle closed first); count = files, bytes = their size; the node's data.db untouched; test:element-place green
  with a broken-lock negative; prebuild RC=0; commit d4e216f. The `.next-a/standalone/data/elements` copies come from Next's file tracing
  (Dec 6 build), unread, replaced by the next slot build; `outputFileTracingExcludes` kept in its backlog.
- **graph** 23:55 — `GET/DELETE /api/graph-element?element=<id>`, X-Data-Secret only (Element-Key 403, none/Node-Key 401, bad id 400);
  removes `spaces/el-<id>`, `el-<id>.<name>`, `memory-<id>` (exact name or a dot — `el-<id>x` stays), under graph.py's lock;
  test:graph-element OK (3/185 B → removed → 0, neighbours, memory-root and the shared graph intact; a broken filter → 5 FAIL); prebuild
  RC=0; commits 16e6d6d + 1768c5d.
- **memory** 23:56 — `GET/DELETE /api/memory-element?element=<id>`, X-Data-Secret only (Element-Key 403, none 401, from the tunnel 404,
  bad id or node/build/core/memory 400); removes `<name>--<id>.<ext>` files and `messages_that_came_into_memory` rows space=<id> with their
  links; test:memory-element green with a neighbour control; prebuild RC=0; commit cbd67ed. Holds of dqtfc now: 2 files, 1570 B, 0 rows.

## 6. Releases

- 00:01 data v2.2.44, storage v1.1.64, vectors v1.2.36, graph v1.2.35 (their own commits + the native template's `scripts/ask-person.mjs`
  v0.1.107 as the vehicle; `logs/978-release-stores.sh`), pinned in c4e84d1, workbench pushed. NOT deployed yet.
- memory: its folder was v2.2.58 + cbd67ed while the pin says v2.2.59 → its agent merges v2.2.59 under cbd67ed (task 23:58), then its release.
- 00:27 memory v2.2.60 FAILED its deploy build (TS2339 in its door's route; its prebuild has no typecheck) → its agent fixed it (0b69d5e,
  literal ok types; a REAL `next build` into a scratch dist RC=0, the old file → TS2339 again as a negative) → v2.2.61 (pin in the core),
  deployed into .next-b (86 s). **All five doors live:** `npm run spaces -- held dqtfc` → data 3/4.7 MB · storage 18/650 KB · vectors
  24/42 KB · graph 2/2.5 MB · memory 11/5 KB.
- Waiting (cards held while he discusses 970 — 9 Dec lesson): his yes to the leftovers list (`spaces -- forget …`), then his yes to the
  core build that brings the deletion's step 8 live; then the end-to-end proof (a test element born and deleted).
- 01:09 **the leftovers wiped** on his card b55480fd («Делай то что считаешь нужным» → my pick: everything except the deep memory — his
  own words, 24 KB, deletable later, never recoverable): `npm run spaces -- forget dqtfc nzy4a zkya7 fc4vk hrutb sgnou j58fl --keep memory`
  → `held` of each: data 0 · storage 0 · vectors 0 · graph 0 (memory 11 and 62 kept); the living kub97 untouched (data 3/1.5 MB, graph
  2.2 MB); the graph's spaces folder has no el-dqtfc / el-nzy4a / memory-dqtfc / memory-zkya7 any more. **My miss:** `--keep memory`
  skips the memory ELEMENT only — the graph's `memory-<id>` space (the links of those memories) went with the graph's door; the kept
  records stay readable by table and meaning. A per-kind keep needs the graph door to take a kind — noted, not built.
