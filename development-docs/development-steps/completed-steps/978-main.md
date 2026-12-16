# 978 — deleting an element clears its place in every store of the node — CLOSED (the door's own live run owed to the next deletion)

**Roma's word:** «Почини удаление, чтобы чистило хранилища» (2026-12-15 ~23:05), after «Рома 2» (dqtfc, his 1568) was deleted and its data
stayed. The plan and every report: git history of `new-steps/978/978-main.md` (deleted with this summary).

**Commits:** core 558a3dac (978-1: a deleted element's page-copy removal no longer makes `data/services/<id>/` again), 80763144 (978-5:
`lib/web4-items/element-spaces.cjs`, the deletion's step 8 «spaces» in `element-delete.ts`, `npm run spaces -- held|orphans|forget`),
a68b016e (orphans from dead folders and removal copies; the core's own names never an element), 574a2baa (`--keep <stores>`). The
stores' own doors, each built by its agent: data d4e216f → v2.2.44, storage 245fbfd → v1.1.64, vectors 1d18c60 → v1.2.36, graph
16e6d6d → v1.2.35, memory cbd67ed + its v2.2.59 merge + 0b69d5e → v2.2.61 (pins c4e84d1, c8904d75); all deployed. Core built 01:26
(3c346a26e).

**Done:** one contract for every store — `GET|DELETE <door>` with the node data key only: data `/db/elements/<id>`, storage
`/media/elements/<id>`, vectors `/vectors/elements/<id>`, graph `/api/graph-element?element=<id>` (el-<id>, el-<id>.*, memory-<id>), memory
`/api/memory-element?element=<id>`; a store off or without the door is a named leftover, never silence; a living id is refused before any call.

**Proofs:** each store's own test with a fake id and a neighbour control (vectors 6/6, storage 21/21, data, graph, memory green; each fails
when its filter is broken). Live: before the doors every store answered `no-door`; after, `held dqtfc` → data 3/4.7 MB · storage 18/650 KB
· vectors 24/42 KB · graph 2/2.5 MB · memory 11/5 KB; on his card b55480fd («Делай то что считаешь нужным» → everything but the memory)
`forget` of 7 dead ids → every `held` 0 in four stores, the memory kept (11, 62), the living kub97 untouched. The new core build carries
the call (its chunks hold the doors' paths). **Owed:** the deletion door's own run — the next real deletion shows the step «spaces».

**Mistakes:** memory's v2.2.60 passed its prebuild and failed its deploy build (TS2339; its prebuild has no typecheck) — the next task asked
a real `next build`; `--keep memory` kept the memory element's rows but the graph's `memory-<id>` spaces of dqtfc and zkya7 went with the
graph's door (the links of those memories are gone, the records stay); the first test of a living-id refusal was refused by the auto-mode
classifier — proven by `living()` alone. The storage agent first looked only in its own folder and said «nothing»; the door found 18 files.
**Evolution of skills:** none yet — candidate for `release-template`/native tasks: «a native's change is proven by a real `next build`».
Surfaces seen: none — no interface changed.
