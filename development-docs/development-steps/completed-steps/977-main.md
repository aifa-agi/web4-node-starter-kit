# 977 — the PDF of an artifact keeps no failure — CLOSED, live on «Рома 2»

**Why:** after 976's core build the first two requests for an artifact's `page.pdf` got the 501 «ещё не умеет печатать» for five
minutes: the route carried `revalidate = 300` (+ `dynamicParams`, an empty `generateStaticParams`) like its neighbours, so Next kept a
FAILED answer as the page. I told Roma I would fix it (he was offline, «Продолжай без остановки»).

**Commits:** custom template workshop 4ca6ea4 (+ the tree manifest after the release's prebuild) → v0.3.305 (cd830a2), pinned in the core
716b81f0, «Рома 2» (dqtfc) took it in 7b16e17 (core e17630f6), deployed into .next-b (175 s, no stop).

**Done:** the route `app/[lang]/(publicLayer)/artifacts/[id]/page.pdf/route.ts` has no segment config at all — a GET handler with none is
dynamic, and `force-dynamic` stays out of the public layer (the guard `surface-dynamic`); the sheet's only keeper is its file (`pdfKeep`),
so a 501 or 503 is never kept. `/page.pdf` left `refreshArtifact`'s list (nothing to revalidate).

**Proofs:** plane 1 — the workshop's real `next build` RC=0 lists `ƒ /[lang]/artifacts/[id]/page.pdf` while its neighbours stay `●`
(logs/977-build.log; prebuild RC=0, logs/977-prebuild.log). Plane 2 — live on dqtfc: before the deploy page.pdf answered `x-nextjs-cache:
HIT`; after it twice 200 application/pdf (`%PDF-`) with NO cache mark, while the neighbour snippet.png still says `x-nextjs-cache: MISS`
(negative control: ISR still works where it should); an unknown artifact's page.pdf 404; the public address 200 application/pdf.
**Not proven directly:** a 501 followed by a 200 — a printer-less core cannot be made again without breaking the node; the absent cache
mark shows that no answer of this route is kept, so a failure cannot be either.
**Mistakes:** the first release run stopped on the tree manifest its own prebuild rewrites after a new tag (a known trap, in my letter).
Surfaces seen: none — no surface changed, only the caching of a file route.
**Evolution of skills:** none.
