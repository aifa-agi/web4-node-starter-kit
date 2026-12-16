# 980 — a public presentation page of «projects in Fractera», at least as good as design.fractera.ai — NOT STARTED (after 970)

## His words, verbatim (Telegram 1623, 2026-12-16 00:30 UTC)

«Зачем тебе это все рассказал сейчас я могу тебе посвятить следующую задачу которую ты будешь делать после того как маршрутизатор:
– публичной странице презентация сервиса проекта в Fractera. Ты уже сделала абсолютно превосходные дизайн для страницы design. tractets.ai
а теперь как минимум такой же а может быть лучше мы должны создать личный слой для проектов. Но это будет следующий шаг в принципе он
будет Ростов на от стройки от тех проектов которые я тебе сказал»

## Read so far (nothing decided)

- Order he set: 978 (deletion) → 970 (the router) → this.
- «design. tractets.ai» = design.fractera.ai (the design showcase; a native element on fractera.ai — check its card before naming the type).
- «Ростов на от стройки от тех проектов» = built on the difference from Claude duet / ChatGPT dots (his 1621, the «red thread»: the
  person's own processes and long settings, the router choosing the minimal sufficient model). 970's intake keeps that text.
- Open: «личный слой для проектов» — the public face of the Projects (the matters' Mini App) or a «personal» layer — ask him at the start.
- Whose work: Fractera's own page (fractera.ai) → it lives in Fractera's element of that field on the fractera.ai server, by its agent;
  never a page of the core. Skills to read then: humanizer, use-seo, use-aio, review-page, the design showcase's own design.

## Material for the landing — carried from 970 at his word (card a9513b2b, 2026-12-16 01:10: «подумай а что из этого понадобится
## для того чтобы нам создать в будущем шаге landing … я хочу рассказывать о нашей отстройке от Duett»)

- **Claude Duet, its own page (claude.com/product/claude-duet, read 2026-12-16):** a proactive agent for work, its own app; morning brief,
  meeting prep, forgotten follow-ups drafted, long goals while away, channels per work stream, memory/skills/15,000+ connectors, its own
  cloud computer and the person's Chrome with permission; asks before payments; in Pro/Max/Ultra/Team, spends the plan's limits
  (proactive work included); **Opus 5.5 by default**. Nothing about $500 on the page. Also kept in the deep memory (01:00).
- **His thesis (1621, 1634):** two users — one spends easily (Duet), one is talented and economical ($500 should last a year); Fractera
  is for the second, who still pays Anthropic; «friend, not foe» — retention, not frugality, is what a subscription fears.
- **The difference, measured or read:** everything on the person's own computer and domain, with their sites and clients · matters in
  Telegram (a Mini App per element) · the router: the minimal sufficient model per matter, said aloud, the person's choice sacred, ⬆️ one
  tap · quality from the person's own actions (✅ ✏️ ⬆️ ↩️), a weekly review approved by them · repeated work leaves the model for scripts.
- **Where Duet is stronger (say it — honesty makes the rest believed):** 15,000+ connectors, its own always-on cloud computer.
- **Both a strength and a weakness (his 1639):** their cloud is always on but theirs; ours is the person's own and private but sleeps
  with the laptop unless a server.
- Numbers the landing may use once 970 measures them: the price per kind of work by model, the share of «не то», the saving per week.

## The hero redesign — the spec as agreed with Roma (Telegram 1687–1714, 2026-12-16), accumulated; mocks and scripts in `logs/980-hero/`

The page: kub97's home (https://kub97.throughsongs.com/ru). The build is kub97's agent's work on Roma's word; these are the mocks it gets.

**1. Texts (1692, 1697):** headline unchanged «Дела, которые агент ведёт до конца». Sub: «Одна фраза в Telegram, и каждое дело идёт своим
путём: свои шаги, свой календарь, свой исполнитель». Body — at most THREE lines: «Всё живёт у вас, на вашем компьютере и домене. Агент сам
работает в браузере: отвечает на письма, заполняет формы. Последнее слово за вами.» No phone calls until built (an indexed page never
promises or says «soon»).

**2. The swarm behind the hero (1690, 1700, 1703→1707 chose the 20 % variant; mock `hero-swarm-o0.2.png`, script `mock.mjs`):** cards in the
look of iPhone notifications (frosted light glass, radius ≈ 20, own icon = service colour + letter — never a service's logo, bold «who did
what», grey «service · context», one line of text, time top-right). Three depths as in Claude Duet's film frame (1687): right side under
the phone — sharp, fully readable, the phone above them; far — small, slightly soft; right edge — big, blurred ≈ 9 px. LEFT side — 14
cards at opacity 0.20, growing from the centre (≈ 80 px tall) to the left edge (up to ≈ 250 px tall), blur = 1.2 + (scale − 1) × 2.2 px.
Motion: each card lives a random 2–6 s, fades; after 2 s a new card appears in its place shifted sideways and turned a few degrees,
keeping its zone's opacity and blur. Content: 40 services (messengers, social networks, productivity, marketplaces) × 5 matters = 200,
Russian only for now — `logs/980-hero/cards.mjs` / `cards-200.md`. Phone width (390): fewer cards, faint, only behind the phone (my
default, not objected).

**3. The phone (1700):** the phone and its shadow stay; its three floats («Хлеб, молоко…», «Проекты», «ваш домен») go; the screenshot inside
is replaced by the film below (Roma redraws the phone later).

**4. The film inside the phone (1707, 1710, 1714; `phone.mjs`, `frames.mjs`):** a feed scrolling bottom → up, in Telegram's dark look.
One scene = a voice note → three bouncing dots → one or two matter cards appearing one after another. Frames agreed: 01 the voice widget
at the screen's bottom (white, radius 22; left a red mic Ø48 with two pulse rings; 14 blue equalizer bars; the words, ≈ 22 chars, typed
in with a caret) · 02 it rose by a reply's height, the dots bubble below (three 12-px dots, bouncing) · 03 the first card in place of the
dots · 04 voice + card + dots · 05 voice + two cards on one screen (the feed scaled 0.78 to fit). The cards are the REAL 971 feed card
(`feedCardOf` + `renderSnippet` of the custom template): path line, «📅 Создан … · шагов N», «✨ Model · effort», the gist quote, the
snippet, buttons «💬 В Проекты» (+ «📄 В артефакты» when the matter has an artifact); the «⬆️ Поднять до …» row stays OUT of the film (1707:
one or two buttons). EVERY card carries its drawn cover on the right 40 % of the snippet (1719: «наша карточка … имеет справа
картинку») — drawn by the 971-4 rule (`logs/971-covers/probe/rule2.md`), e.g. `logs/980-hero/light.svg`, `parcel.svg`. 15 scenes, new until the 15th, then the loop repeats (1710) — their texts are written once the frames are approved.

**5. The final scene — a reminder by time and place (1730; `logs/980-hero/reminder.mjs`, `map.svg`, frame `reminder.png`):** the core's
notice look «⏰ Напоминание · <element>» as a feed card: «📍 <i>Сегодня 08:30 · у вашего дома</i>», the quote «Такси, которое вы заказывали
вчера, будет в этом месте через 30 минут.», the picture a schematic map in the 971 palette (blocks, a park, a blue route, a dark taxi
seen from above, an orange pin with a pulse — no text in the picture), one button «💬 В Проекты».

**6. The phone-film tool (1728–1729, my proposal, not yet approved — a plan goes to Roma before code):** a script that takes a scenario
(steps) and returns an animated phone for a page plus its key frames as PNG for approval, no model. The step kinds known so far:
typing in the input · a user bubble · a voice note (mic, equalizer, typed words) · the dots · an agent bubble · a matter card (the real
`feedCardOf` + `renderSnippet` with its drawn cover) · choice cards with «Выбрать этот» · a tap · dissolve into the gradient · rise ·
a reminder card (time, place, map) · scroll bottom → up · a loop of N scenes. A model only for covers and map pictures, drawn once and
kept as files. Its home: a core tool (`_tools/`), any element takes a copy.

**7. Roma 1733:** the tool also renders ONE card alone, without the phone (a still for talk and for the page). The reminder card stays an
idea of the main film: it comes after the design talk, drawn in the film's own feed look — `reminder.png` is not its final design. Its
continuation, each action ≈ 2 s with 1 s pauses: the card's button flashes orange (a tap) → the Telegram Mini App opens with the
reminder's real buttons (967-1: «Подробнее», «Отложить», «Выполнено») → «Отложить» flashes → its list (`laterOpts`: через 30 минут …
через месяц) → «Через 30 минут» flashes → «✓ Напомню через 30 минут» → the Mini App's «Закрыть» flashes → back to the chat.
New step kinds: a press (orange flash) · the Mini App opening over the chat and closing · a list of choices · a confirmation line.

**8. Later the same day (Roma 1751–1773), done and live:** the neon swarm (each card its own fluorescent script, a stutter going dark),
the calm (31 → 15 → 7 → 2 → 1 → clean), the press lit over any surface, the Mini App in 0.7 s, film and swarm still off screen, the
phone entering from the right at 2 s with a small bounce (kub97's CSS), English film and swarm (tool 1.5.0, kub97 taking it).

**9. The second screen — proposed (Roma 1770; mock `logs/980-hero/screen2-mock.png`, script `screen2-mock.mjs`), waiting for his yes:**
two phones with a small overlap — the Pult left (the page's phone), a Personal HQ right, tilted the other way; on hover a label flies to
each: «🎛 Пульт вашего сервера», «🍒 Личный Штаб». The HQ's screen: tabs on top to choose which HQ (Вишенка · Анна · Семья · +), the
sections with counters, «Ждёт вас». Words (humanized from his idea): kicker «Два приложения», title «Пульт и Личный Штаб»; how: «У вашего
узла в Telegram два приложения. Пульт следит за сервером: подписки, нагрузка, вопросы агентов. Личный Штаб ведёт проекты: дела, сайты и
приложения. Дальше на этой странице речь о Личном Штабе.»; what you get: «На одном компьютере живёт до тысячи Личных Штабов: свой у
каждого сотрудника и члена семьи, и у каждого своя жизнь. Нужный выбирается вкладкой вверху.»; example: «в Личном Штабе кофейни «Вишенка»
вы ведёте её закупки, смены и заказы.» Open: two Russian screenshots from Roma (the Pult and an HQ) — else the caption says sample data.
