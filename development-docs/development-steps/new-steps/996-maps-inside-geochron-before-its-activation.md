# 996 — Open street maps inside Geochron, before Geochron is activated (Roma, 2026-12-22)

**Roma, Telegram 3589 (10:58, verbatim):** «Дальше по-моему плану активацииГеохрон, на прежде чем буду активировать может договорились на
него поставить open уличные карты? Значит этот этап идёт впереди и мы должны выкатить новый шаблон Геохрон а также обновить в нём секцию
и добавить информацию о открытых уличных картах которые интегрированы в проект согласен?» — answered 3590: yes, the maps first, then the
activation; the four points below; the queue — his: the Telegram mirrors (993-11) first, unless he says the maps go ahead of the mocks.

**The agreement of 2026-12-21 (19:12–19:20, verbatim):** 19:15 Roma «Можем ли мы карты сделать одним элементом вместе с Геохрон? Чтобы не
плодить сервера» → yes: a door «place» in Geochron (an address or a Google link → a point), one shared cache, the OpenStreetMap rule «1
request a second» for the whole node; public places — Geochron's cache, personal ones stay in the element; then roads along the streets,
then the offline region (Canaries), each a later step. 19:18 for the prototype the map is a stub picture that returns one fixed point
(the template's «Новое место», 993-9).

**Checked 2026-12-22 11:02:** Geochron is the element s1f03 on this node (native, port 24698, v0.1.2, `data/workshop/fractera-geochron` →
github.com/Fractera/fractera-geochron); its planner is not built, no door of its own; the core's registry has no `geochron` id yet. Its
README (lines 125, 152) still says «Own maps are a native element, «Routes»» — wrong since 21 Dec. Its landing already promises «свои
карты на OpenStreetMap: улицы, одностороннее движение…, бесплатно, без ключа» as a source of travel time — a promise nothing keeps yet.
**Measured 21 Dec (never again):** Nominatim `search?q=…&format=jsonv2` found «Leroy Merlin Adeje»; policy: ≤ 1 req/s, an identifying
User-Agent, attribution, cache results; Google short links — current-steps.md, «Measured». **To read BEFORE the code:** the tile policy of
the map picture itself (OSM's own tiles forbid heavy use; OpenFreeMap or another — from its own page), and OSRM/Valhalla's memory for the
Canaries extract (the later roads step).

## Substeps (draft — his «да» to the section's mock before any code)

| # | What | Where | Proof (named before) |
|---|---|---|---|
| 1 | The door «place»: address / Google link → `{ point, name, address, source: osm }`, cache, 1 req/s for the node, a refusal in words | s1f03 (its agent) | test with a fake Nominatim (rate, cache hit, NEGATIVE: a business card link without coordinates → geocoded by its address, never scraped); live — one real address, two calls → one request out |
| 2 | «Новое место» shows a real map instead of the stub; a tap gives the point; attribution «© OpenStreetMap» | custom template + s1f03's door | live at 390 px; NEGATIVE: Geochron asleep or silent → the stub's old way, never a dead screen |
| 3 | The landing's section and the README: maps inside Geochron, what works today, roads and the offline region next | s1f03 (landing), its README | his «да» on the mock; no word of a future capability in the present tense |
| 4 | Release of Geochron's new version; then its activation (what activation means exactly — asked of him when it comes) | s1f03 → GitHub | tag, builtAt |

**Not in it:** roads along the streets, traffic, the offline region (later steps); the planner's plan itself.
