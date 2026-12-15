# 971 — a matter's drawn cover and its card in the element's general Telegram feed

Status: IN WORK (Roma «Да», 15:02 UTC). The talk, the mocks and the measurements: `pre-steps/2026-12-15-971-matter-cover.md`
(Roma 1322–1391). Addresses: the custom template's workshop `data/workshop/fractera-custom-item-starter` (main → one release), the core
(main via workbench → one core build after his explicit yes), the bench «Рома 2» (`dqtfc`) for the live proof.

## 1. Retelling and decisions (his words verbatim)

- **The cover** — 1322: «Генерировать картинку, схематическую использовать для обложки и снипета, чтобы создавать узнаваемую карточку.
  Пусть это происходит в момент создания дела.» 1325: «…единый стандарт для сниппета что будет выглядеть гораздо интереснее чем вставлять
  картинки пользователей». 1335: «фиксируем для проекта» (the drawn style, my light palette). 1340/1344: «если остаток подписки недельный больше
  50% то ты рисуешь опус … меньше 50% … sonnet … если недельный бюджет меньше 20 используем хайку».
- **The card in the general feed** — 1348: «напиши: в Проекты, в артефакты»; 1349: «вместе с ответом рисуют тот самый сниппет»; 1351:
  «ограничивай ответ в четыре строки и заканчивая его …»; 1352: «А ниже снипет и две кнопки»; 1355: «полоска слева сверху значок проекта путь
  … Создан 12.11.26, шагов 12»; 1359: «иконка с Sparkle … написать модель и усилия»; 1360: «чтобы они хранили усилия модели»; 1365: «в
  голубой линии … всего один абзац … на твою усмотрение» → the gist the answering agent writes itself; 1375: «эмоджи календарь … каждую
  первую вторую и третью запись сопровождали эмодзи»; 1380: «пункт номер один пункт номер два и пункт номер три не могут переноситься …
  40% символов приходится на последний элемент»; 1391: «Б» — a cut path drops the section's name first.
- **The agreed card (one-card.png, 1372–1378):** 1 «<section emoji> <b>Раздел › Дело</b>» · 2 «📅 <i>Создан dd.mm.yy · шагов N</i>» (N = the
  matter strip's «Шаги») · 3 «✨ <b>Model</b> · effort» · 4 a blockquote with ONE gist paragraph (≤ 4 lines; none → the first four lines +
  «…») · 5–6 the matter's snippet, title 60 % / drawn cover 40 % · 7 «💬 В Проекты» · 8 «📄 В артефакты» (only with an artifact: one → it,
  several → the list). One message: Bot API `sendPhoto`, `show_caption_above_media`, caption ≤ 1024, through `keepTogether`.
- **I assume that** «every answer of the agent about one matter» = every `npm run projects -- reply` whose `--open` names ONE matter file
  (or one artifact of it) — the matter's executor and the face alike; a reply about a folder, an item, a design or two files stays as today.
- **I assume that** the cover's model uses medium effort for Opus too (Sonnet and Haiku are medium by the node's rule): Opus at its default
  took up to 5 minutes in the probe.

## 2. What is reused (paths that open)

- The answer to Telegram: `scripts/projects.mjs` `reply` (l. 247) → `lib/projects/telegram.mjs` `sendWithButtons`, `keepReply` (the full
  answer kept in the matter's chat — 968-A4); the executor's laws `lib/agent-kit/matter.md` (core) step 4 names `projects reply`.
- The snippet: `lib/snippet/render.mjs` `renderSnippet` (60/40, no picture → words only), `lib/snippet/typeset.mjs` `keepTogether`; the
  artifact's `app/[lang]/(publicLayer)/artifacts/[id]/snippet.png/route.ts` (`coverPicture` = the body's first picture today).
- The run of an element's own agent: the core's `lib/agent-kit/matter-run.cjs` (queue, one slot, the record) ← `matterLaunch` in the bridge
  (`app/[lang]/(architectLayer)/architect/kits/_agent-kit/server/bridge.cjs`, copied by `npm run agent-kit:update`); `agentArgs` returns the
  resolved `{ model, effortArg }`; the template's `lib/matters/dispatch.mjs` `runMatter` posts `/api/agents/matter`.
- The weekly meter: `data/node/limits/<login>.json` (`sevenDay.used_percentage`, `lib/agent-kit/limits.cjs`; login `node` or `own-<id>`).
- The tree: `lib/projects/threads.mjs` (`THREAD_TABLES`, the only writer), the storage through the data layer (912-7: default `public`, read
  by the owner's key; the element's `/api/media/<id>/file`).
- The Mini App's list of matters: `widget-dynamic-tg-projects/level.client.tsx` rows `TgRowView` — its `media` slot (parts map: `Item`/
  `ItemMedia`, taken as it is).
- The mocks and probes of the talk: `logs/971-feed-card/` (mock4–7, `fit-path.mjs`, `widths.json`), `logs/971-covers/` (`draw.mjs` = the
  style, `probe/rule2.md` = the rule, three example covers).

## 3. Known limits — what must not break

- Elements are never edited by me: the template's workshop and a release only; dqtfc takes the release (`template taken`, deploy).
- «Only agents talk to agents»: the cover is drawn by the ELEMENT'S OWN agent, started by the core's runner; no model call from code to
  another agent. «A matter's work runs in its own session»: the cover run is a separate run without persistence — it never writes into the
  matter's conversation nor the face's.
- «Every conversation is a chat … `lib/chat/store.mjs` its only door»: the model/effort and the gist go into the kept message's metadata
  through the store; no second store.
- Telegram: caption ≤ 1024, `sendPhoto` takes `reply_markup`; `editMessageMedia` must carry the caption again (`InputMediaPhoto.caption`,
  `show_caption_above_media`) or it is lost.
- «No heavy work without the person's request»: the cover run at a matter's birth is ordered by Roma (1322, 1340, 1344) — quoted in the run's
  task; old matters draw at their own next answer, never in a batch (provider-rules: automatic work on the subscription stays ordinary).
- Interface (971-6): the interface skills loaded before the .tsx edit, `data-block`, ≤ 250 lines, words through the dictionaries
  (`check:i18n`); the card's Telegram words through the element's Telegram words in the person's language (en base, ru).
- A core build and a release only after Roma's explicit yes; weighed by `before-a-build`; the servers get it only with a Fractera release.
- Unknown model or effort (an old core, a session started by hand) → line 3 is left out, never guessed.

## 4. Observable results (what can be SHOWN)

1. An answer about a matter arrives in «Рома 2»'s Telegram as ONE card of the eight blocks; its three head lines never wrap on a 375-px phone.
2. A new matter's first card shows its title alone; within minutes the SAME message shows its drawn cover, by the model the weekly remainder chose.
3. Every answer of a matter keeps its model and effort in the chat store; the card's line 3 shows them.
4. A public artifact's link preview shows the matter's drawn cover, never a person's photo.
5. The Mini App's list of matters shows each matter's cover.

## 5–6. Substeps, order, address

| # | Result | Where | Rests on |
|---|---|---|---|
| 971-1 | every answer keeps its model and effort | core bridge + template `projects reply`/`chat save` | — |
| 971-2 | the card: one message of eight blocks, path by «Б» | template `projects reply`, `lib/projects/card.mjs` | 971-1 |
| 971-3 | the agent writes the gist in the same answer | core `matter.md` + template skills | 971-2 |
| 971-4 | the cover drawn at the birth, the card edited to show it | template `lib/covers/`, `projects cover`; core runner job `cover` | 971-2 |
| 971-5 | the artifact's snippet takes the matter's cover | template snippet route | 971-4 |
| 971-6 | the Mini App's list shows the covers | template `level.client.tsx` | 971-4 |
| 971-7 | one release, one core build, the live proof on «Рома 2» | workshop → tag; core build; dqtfc | 971-1…6 |

## 7. The substeps — `971-1.md` … `971-7.md`

## 8. Acceptance of the plan

- [x] his words verbatim, assumptions named · [x] reused paths open · [x] limits with what breaks · [x] results observable · [x] substeps
  vertical, 7 · [x] order and addresses named before code · [x] every substep with two planes and a negative control · [x] interface tasks
  asked of the parts map (971-6: `TgRowView.media` / `ItemMedia`, found) · [x] **Roma's yes — «Да»** (card c04b5041, his answer in its
  window 2026-12-15 15:02 UTC, to the summary 1393 «План 971 готов … Семь шагов»). Status: IN WORK from 15:03.
