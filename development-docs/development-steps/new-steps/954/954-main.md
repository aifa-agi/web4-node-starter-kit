# 954 — Design previews: a native showcase on fractera.ai, its recipe, the studio's «Превью»

Asked: Roma 674, 676 (the brief `954-fractera-brief.md`), 678 (the recipe travels to the showcase, he says «сделай следующий навык»),
682 (it is NATIVE — the law in CLAUDE.md §3), 684 («начинаю работу создавай план»).

Serves: none

## The contract
- Address: `designs.fractera.ai/<slug>/` — slug = the catalog skill (`pbakaus/impeccable@impeccable` → `impeccable`; a clash → `<owner>-<skill>`).
- `designs.fractera.ai/index.json` — the one link «skill → page»: `{ previews: [{ id: "<catalog id>", slug, page, shots: { desktop,
  phone }, made, source, licence }] }`. A preview exists only if it is in this list.
- Every preview: Yulia's text, the nine sections in her order, the truth table applied, self-contained static HTML, noindex.

## Substeps
1. Staging on the Mac: `data/workshop/design-showcase` (git, no remote yet) — `public/<slug>/`, `public/index.json`, shared assets.
   The six from root's repository (`Fractera/web4-node-starter-kit-root`, `public/landings/`) move in under their skills; the style
   board (6) goes to `public/boards/five-styles/`. Model-free.
2. The recipe — the showcase's own skill `next-design-preview`: the brief, the truth table, the frame, the checks (1440, 393, 360, 820,
   console, overflow, contrast, reduced motion), the order (next untried catalog skill → page → two shots → index.json → deploy → link and
   pictures to the person), and the law: ONE preview per request.
3. Five previews on the Mac BY that recipe, one clean session each, after Roma's yes to the five skills (each 2–4 % of the week).
4. Birth on fractera.ai by its main agent (a forwarded text): `create --native`, name «Витрина дизайнов», designs.fractera.ai, its
   GitHub repository by its own button; then the staging goes into that repository (Roma's press, his gh key), its «Забрать», deploy.
5. The studio: the core reads index.json (`lib/main-agent/design-skills.mjs`, a `preview` field; silent when Fractera is down); the custom
   template's button «Превью» opens it in the Telegram WebView; template release + core release.
6. From then on: Roma tells the showcase's bot «сделай следующий навык» — one preview a request.
