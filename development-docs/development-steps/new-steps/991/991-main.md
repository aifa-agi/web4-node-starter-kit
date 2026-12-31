# 991 — Geochron becomes a preinstalled native: installed by itself on every node, its agent on the core's subscription

**His words (Telegram, 2026-12-20):** through the fractera.ai main agent's letter (`for-mac-geochron-config-link-2026-12-20.md`, his
Telegram 1028 there): «Геохрон должен активироваться автоматически при создании нового сервера и сразу же работать на подписке ядра?
Это же возможно? Если это пробуждение при первом развёртывании?»; here 3121: «чтобы пользователю не пришлось проходить по каждому из
бесконечного количества элементов нативных и в каждом включать подписку»; 3123: «Да, и когда мы будем делать следующие элемент
озвучивания и работа с емаил для уведомлений эти нативные элементы должны также будут приехать на подписке ядра» (kept in the deep
memory). My answer 3120 (the plan below), 3122 (the account rule).

**Measured:**
- `lib/agent-kit/claude-account.cjs`: an element's agent runs on `own` / `node` / `none`; a walled (born, `kind: user`) element on a
  server needs its own sign-in, else `no-account` — fractera.ai's born copy `ihyek` failed exactly so. A `kind: core` element lives in the
  node's body with no wall → `node`, the core's subscription (as auth, memory, market today).
- The registry's preinstalled natives (HEAD): auth data storage vectors embeddings config graph cache memory stripe market — no Geochron.
  The nearest example: `market` (`kind: core`, `repo`, `version` v0.1.13, `port` 24697, `provides`, `required: true`, `address`).
- `Fractera/fractera-geochron` main = 3d7d24c (pushed 2026-12-20 09:15): published identity — id `geochron`, power auto + wakeOnCall,
  port wish 24699, no workflow file, its own name and icon, CONFIG link off by its own default; last tag there v0.1.2.
- `scripts/services-install.mjs`: the install loop (`for (const entry of registry.services)`, ~l. 734); ports — the passport asks, the
  node assigns the next free one and writes it to the registry (~l. 283); entries can be filtered out before the loop (`isRetired`,
  ~l. 192; `foreignBorn`, ~l. 208) — the pattern for «a built-in yields».
- This node: Geochron is the born `s1f03` (`kind: user`, port 24698, provides `element-site` only). fractera.ai: the born `ihyek`, address
  `geochron` (behind its wall, no account).

## Substeps
- **991-1** tag `Fractera/fractera-geochron` v0.1.3 at 3d7d24c (its prebuild green on that tree — measured by s1f03 at 09:12).
- **991-2** the registry: `{ id: "geochron", repo: …/fractera-geochron.git, version: v0.1.3, port: 24699, provides: ["geochron"],
  required: false, kind: "core", address: "geochron", note }`.
- **991-3** a built-in yields to a born one: an entry `kind: core` whose `provides` a born element (`kind: user`) already provides, or
  whose address a born element holds, is not installed and stays out of this node's registry (the `isRetired` pattern), with one line
  «встроенный Геохрон уступает рождённому <id>: удалите его — следующее обновление поставит встроенный». This node: `s1f03` gets
  `provides: geochron` in its entry, so the owner's working copy stays the one. Test: fresh registry → installed; a born provider → not;
  NEGATIVE: a born element providing something else → installed.
- **991-4** proof: a fresh install in a scratch root (or `services:install --only geochron` on a copy) → the folder at v0.1.3, its
  passport `kind`/account `node`; the live /ru and /en titles «… | Геохрон» / «… | Geochron», no size badge.
- **991-5** a Fractera release (1.3.45) after his yes to the build; the servers' update; fractera.ai: `ihyek` deleted by his press first
  (a live element — its window `ask-person --check delete:ihyek` is the SERVER's agent's), then its update installs the built-in.

**Open:** the registry merge on update (`lib/deploy/node-records.cjs`) must carry a new core entry into a node's registry and the yield
must not leave a diff that conflicts the next merge — read node-records before 991-3's code.

## Widened by his word (Telegram 3161, 2026-12-20 13:23): the HQ and EVERY native on the core's subscription, always
**Narrowed on 2026-12-31 (Telegram 6603): for the HQ it holds for number 00 alone, every further HQ has its own subscription. See `1043-the-number-of-the-hq-and-two-roads-of-the-browser.md`; 991-6 is its part B.**
«Обязательно штаб должен ехать на подписки ядра. Условия одно пользователь поднимает наш сервер и вводит только одну подписку и сразу же
может начинать работать … Зафиксируй … пройти и проверить что все нативные элементы плюс Личный Штаб приезжают всегда на подписки ядра».
Kept in the deep memory. The audit by code (`lib/agent-kit/claude-account.cjs` accountOf: own → own; walled or `app: own` → none; else node):
- preinstalled natives (`kind: core`, the node's body, no wall user) → `node` ✅ — to PROVE on a server (fractera.ai) by the Pult's account line;
- a native BORN on a node (`kind: user`, walled) → `none` ❌ — Geochron's case; 991-1..3 make Geochron built-in; every coming native
  (Озвучивание, Email-уведомления) is born built-in (`kind: core`), never `create --native` behind a wall;
- root = «Личный Штаб» (custom, `kind: user`, part of the project) → walled on a server → `none` ❌. **991-6 (new):** accountOf gives
  the project's HQ (root, `app: project`) `node` behind its wall too — how its wall user reaches the node's login without opening the
  node's keys to other elements is the design question (server-wall skill first); CLAUDE.md §1 «lent fuel is forbidden behind a server's
  wall» gets the owner's exception for the HQ and the natives (sealed edit). Test: root walled → node; NEGATIVE: another walled custom → none.
