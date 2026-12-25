# 1012 — The browser a person understands

**State:** THE FINAL PLAN IS `1012-the-final-plan-of-the-browser-in-six-parts.md` (six parts; it wins over the seven draft parts below). Brought to Roma 25 Dec 2026 with a card; code only after his «да» to it, the build of the core after a separate one.

**His order (Telegram 4578, 25 Dec 11:31):** «В остальном я думаю ты продумал хорошую схему которую надо запускать в работу противном случае
наша самая сильная проактивность останется нашей слабостью из-за того что пользователь не поймёт как этим пользоваться». The talk whole:
4552–4578, verbatim in `current-steps.md`; the screens — `logs/1011/still-browser.mjs`, 31 stills in `logs/1011/browser/shots/`; the thinking
at max effort — `logs/1011/browser/think-answer.md`.

## The goal
A person who never heard of «browser use» asks from the phone, sees at once whether the browser can work, connects it with help, gives a
permission they understand, and is called only where a human is needed.

## Who does what — one job, one place
| Part | Where | Why there |
|---|---|---|
| The switch «Мой браузер», the lock that holds it, the state of Chrome on this computer | the core | every agent of the node starts through the core's bridge; only a hook of the launch can refuse a call of any of them |
| The consents by site with their text and journal, the ways through sites, the log of runs with stills, the guide of the connection with its pictures | «Браузер» (feakv) | his 4565: «браузер элемент и должен хранить разрешение»; one copy, served by its doors |
| The notice in the chat | the core's tool `chat` → the template takes it | one source of the chat for every element |
| The switch's row and the pages in the Mini App, the frame of a matter, the call of «Браузер» out of a matter | the custom template (the HQ takes it) | the matter lives there; the engine already knows the tools `browser` and `form` (`lib/engine/actions.mjs`) |

## The parts — each ends with something he can press
1. **The switch and the truth about the browser** (screens 4–6). «Запрещаю» until the person moves it; the lock is a PreToolUse hook on the
   browser's tools for every agent, the main one too. The state with no model: is Chrome installed, is it running, which profiles hold the
   extension, is its link alive. The Pult holds the node's switch, an element its own; the Pult's «no» is stronger.
2. **The connection with a helper** (7–9). A chat of its own in «Браузер», opened from the Pult and from any element: five steps, one at a
   time, a photo of the screen answered, each step checked; the account is checked by the real list of browsers, once, at the end.
3. **Notices and the first real case** (1–3, 16). The four kinds in the matter's chat and the same words in the bot's feed. The case: a
   request to a master out of a matter — found, filled, shown, sent by «да», the site's answer back in the matter.
4. **Barriers and payment** (10–15). Stop, say where, wait, go on from the same place. A payment link opens on the phone; with no link — the
   last page on the computer. **The feed «Браузер ждёт вас»** (22–24; his 4582, 25 Dec 11:34: «новая лента уведомлений от браузера USЕ в которой
   пользователь видит что от него требуется ожидает капчи для сайта создана дата время»): a group of its own on the Mini App's home, by
   place — at the computer, from the phone, not waited for; site, matter, when created, a term only when the site named it; «Я за ноутбуком»
   walks them one by one. One record behind the notice in the chat and the row in the feed: solved in one, gone in both. **The way in** (22, 25–27; his 4588 with a photo of his home, 11:41: «на главной странице же нужно повесить виджет … это уведомление
   будет гореть в том случае если браузер недоступен или выключен или пришли сообщение»): a widget right under «Сегодня» of the Mini App's
   home, orange — something waits (a number), the browser is not reachable (why, how many matters stand), it is off (what it could do); all
   is well — no widget. Proposed by me: «Не напоминать» inside it. The states «not reachable» and «off» come with part 1.
5. **Consents by site** (18–21). The list, one consent from inside, its journal, the recall; asked anew when the text changes.
6. **«Действовать самому в делах»** (17). The frame of a matter; outside it a question; a payment never.
7. **Turbo and what the browser remembers** (28–31; his 4593, 25 Dec 11:45: «что-то вроде записка своего себе для будущего использования
   сайта», «Turbo режимы … требуется активация аPI»). Turbo — a switch of its own beside the two permissions. ✗ I called it «for open
   sites with no sign-in»; his 4596 (11:50): «я видел презентацию … как люди работают внутри своего YouTube очень быстро точно также в
   LinkedIn в чем граница возможно ты ошибаешься?» — HE IS RIGHT: that was the limit of our version 1, not of Jev. Read at the sources 25 Dec:
   a) a Chrome of its own folder («Рабочий Chrome», my pick): the person signs in there once by hand, an outside program may drive it, the
   person's other tabs stay unseen; Google refuses a sign-in in a browser led by a program, so it is opened for the sign-in with no program
   attached (to be proven); b) the person's everyday Chrome: since Chrome 136 closed to outside programs, since 144 opened by
   chrome://inspect#remote-debugging with a dialog of permission at EVERY session — at the computer, never from the phone, and the program then
   sees every tab. jev-browser takes a page of a signed-in context (`page`, `storageState`). LinkedIn 8.2 and YouTube forbid automated access:
   such a site works only under the consent of part 5. The clean Chrome led by Jev is written, waits for the key (card 336584db); one task in both modes gives the only figure we say. The
   maker's own: 0.114 s against 8.566 s for one decision, «193.6x» (typesafe.ai, 25 Dec 2026) — never said of a whole run. The ways through sites and «what is already known» in a job; the card of a thing in the HQ. Measured on
   ten pairs by the thresholds of `think-answer.md`; not twice cheaper — not kept.
After them the landing out of the page's document.

## Readiness — the page's marks (his 4593)
«поставить оранжевый чек бокс идёт тестирование после того как будет доказано что все работает поставим зелёный чекбокс и это все чиксы будут
закрыты будем считать что проект готов к продакшн». ⬜ not built · 🟧 built, being tested · ✅ two proofs of different kinds, one on the
deployed element. Each use and each screen of https://browser.throughsongs.com carries one; the count is made by code. Every part of this step
ends by moving its marks. All green = ready for production.

## Measured already
- Five Chrome profiles hold the extension, five native hosts are alive, `list_connected_browsers` names one: it shows only the browsers of
  the session's own Claude account. So a live link and an empty list mean «another account».
- `checkout.stripe.com`, `paypal.com`: `x-frame-options: SAMEORIGIN` — a payment page never stands inside the chat.
- The HQ's secretary starts with `--tools Bash,Read --strict-mcp-config`: it has no browser and gets none; it asks «Браузер».
- AliExpress Terms 3.2(a), 6.3(f); YouTube Terms and its fake engagement policy; WhatsApp (EEA): an account is disabled for breaches and a
  new one is not to be created without permission; Google Maps: no mass download, robots.txt closes `/maps?` — read 25 Dec 2026.

## To measure before the code of its part
- 1: a switch moved in the middle of a run stops the very next call (a live session, both ways).
- 2: the price and the seconds of one check of the account by the smallest model.
- 3: the whole road on a test form of ours, never a stranger's site; sent once when asked twice.
- 4: a run that waited an hour for the person goes on in the same tab.
- 5: how a lock knows the site of the open tab when the call is a click and names no address.

## Limits said to him
- On a dedicated server Chrome stands at the person's side: the signs of part 1 are not there. Not solved; the card says only what is known.
- The exact model of an iPhone is most likely not told by the phone.
- The text of a consent is read by a lawyer before strangers use it.
- Never opened by a consent: inflated numbers, fake reviews, mailing strangers, a CAPTCHA, a password, a payment.

## Settled by the core, told to Roma with the plan's part 5
- Google Maps: the element's law says «never», his list of consents (4578) names it. Both hold: never the robot in the clean Chrome, never a
  collection; one look at a time in the person's own Chrome, at their word, under their consent (his 4513 before it).

## Builds
Part 1 needs a build of the core: it also carries `w-1011-15`, the reminder's «Выполнить», and the debts of the letter. Asked before it. The
template's half goes in one release with the notice of part 3 where the order allows.
