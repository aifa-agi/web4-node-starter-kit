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

**9a. The second screen, what changed after §9 (Roma 1779, 1788, 1806, 1809, 1811):** the labels are drawing-style callouts in the hero
sub's yellow `--gold` #ffd9a4 (a dot on the phone, a line grows to a shelf, the text on it) — the style of the next screens too; the right
phone is kub97's REAL Mini App «Проекты» (✗ 1806: I had drawn an invented one with tabs), the sentence about tabs is out; the page no longer
snaps to a screen's start (✗ 1809, proven: wheel 2250 → 2000); the hero phone is 200 px higher (1811).

**10. The screen «Шаг 1» — routing and matters (Roma 1817, 2026-12-16 14:02 UTC, dictated, verbatim):**

> После завершения этой задачи переходим к экрану которое называется шаг один и будем называть и описывать в нём то что называется
> маршрутизации и задачи идея в том что пользователь может подать запрос который включает в себя создание нового дела, продолжение
> предыдущего или его завершения а также может в одном запросе склеить несколько задач например: напомни сегодня провести собеседование с
> кандидатом на должность официанта, также нужно узнать на какой стадии у нас находится разработка визитка, на сайте нужно попробовать
> сделать больше в два раза.
>
> Как я это вижу справа прямо на общей части текста мы рисуем телефон с экраном Telegram где пользователь как будто набирает этот текст ну
> он достаточно быстро за 3 секунды появляется полностью и отправляется (текст конечно нужно отредактировать и написать с навыком Humaneze.
> Под текст появился происходит пауза в 1 секунду и с помощью жёлтого выделения мы подсвечивает все что относится к первой задаче с помощью
> зелёной все что относится ко второй задаче и с помощью фиолетовый все что относится к третьей задаче выделение происходит анимировано а
> затем появляются сноски в которых ты определяешь коротко дело один дело два дело три затем телефон уменьшается в размере в два раза сноски
> исчезают телефон поднимается влево верхний угол на экран одна за другой как карты в карточной колоде с перекрёстком падают три задания
> каждая карточка перекрывает друг друга. Затем карточки поочерёдно анимирована перемещаются в левую часть экрана уменьшаются в размера и
> помещаются в правую часть экрана увеличивается в размере до исходного , сверху появляется надпись анимировано дело 1. Ниже появляется шаг.
> Один из один. Потом идёт та самая карточка а под ней затем анимировано появляется зелёный чек  создано. Затем текст исчезает карточка
> улетает в левая часть там где она находилась. Анимации повторяется с средней карточкой но только там появляется дело шесть и шести оче
> внизу пишет: дополнено Затем заключительная карточка прилетает написано что-то этап строительство и внизу появляется чек: в разработку
>
> – – давай с тобой распишем ещё внимательность сценарий того как ты понимаешь что все анимированные сцены были по максимуму качественно и
> эффектные

Read as: the story is the café «Вишенка»; «дело шесть и шести» = «Шаг 6 из 6»; the thing on the site that doubles was lost by the dictation
(asked; my pick — the booking button, its growth is seen on the card). The cards are the product's real ones (971: `feedCardOf` +
`renderSnippet` + a cover by rule 2). Real places on the map: 💼 Персонал и HR · 📣 Бренд и упаковка · 📣 Платформа; real models by
`lib/matters/routing.json`: hint/talk → Haiku · medium, build → Opus · max; closing a matter is real (`projects state <id> done`).

**11. The screen «Шаг 2» — optimisation, the model for each matter (Roma 1822, 2026-12-16 14:11 UTC, dictated, verbatim):**

> Шаг номер два оптимизация здесь мы рассказываем как раз о том что прежде чем приступить к работе для каждой карточки подбираются
> подходящая модель искусственного интеллекта в вашем случае для планирования встречи с официантом у нас будет Хайку для второй задачи соннет
> для третьей задачи будет опус максимум. Нужно разработать экран иллюстрирующий маршрутизацию анимированный таск сверху движение в развилку
> вижу так верхней части экрана появляется впихивание тело один тело два дела три потом каждое из них едет вниз и разъезжается одно дело едет
> влево и там расширяется в нашу карточку нормальную ширину второе дело едет в следу просто вниз и так как экрана нам мало она при расширении
> перекрывает первую карточку а затем все повторяется с третьей карточкой она по этой разведке едет вправо и также расширяется перекрывая с
> собой вторую карту а затем внизу вспыхивают надписи с названиями модели и усилиями размышлений. Текст надо придумать тебе сАмому …

**12. The scenario of both, sent 14:14 (after his 1823) with `logs/980-step1/deck.png`; the cards `logs/980-step1/{cards.json,build-cards.mjs,
*.svg}` (real 971 cards).** Step 1, 28 s: typing 3 s → sent → 1 s → the marker (yellow, green, violet) → callouts of the same colours →
they withdraw, the phone halves into the top-left corner → three cards fall like a deck, the words of each flash on the phone at its landing →
they shrink into a pile under the phone → each flies right and grows: «Дело 1 / Шаг 1 из 1 / ✓ Создано», «Дело 2 / Шаг 6 из 6 / ✓ Дополнено»
(five notches lit, the sixth lights), «Дело 3 / Этап: строительство / ✓ В разработку» (the button on its cover doubles). Step 2, 14 s: three
pills in the same colours → a drawn fork of three ways → pill 1 left, 2 straight, 3 right, each unfolds into its card over the one before →
under them the models light like the hero's neon: Haiku · medium, Sonnet · medium, Opus · max, the stronger the brighter. «Календарь» becomes
step 3. Asked: what on the site doubles (my pick — the booking button). Promised: both scenes in motion (MP4) with the left texts.

**13. After the scenario (Roma, 2026-12-16, verbatim):** 1824, 14:13: «Этот экран прекрасный запланируем следующий?» (the second screen live).
1827, 14:16: «Сейчас сначала выкате первые два экрана чтобы я их посмотреть а затем сделаешь вторые два экрана для анализа?» 1829, 14:18:
«Вижу что первые два экрана уже на месте». Films of both scenes sent 14:30 (1831–1833: `logs/980-step1/routing.mp4` 30 s, `fork.mp4` 15 s) with
my choices named (each model lights in its own way; step 2 has the scene left, the text right, as the page alternates; step 1's cards have no
model line; «Визитка» changes before the eyes) and one question: what to fix, and is it the booking button that doubles.

**The texts of both screens** (humanized; ru shown in the films, en not shown yet):
- Step 1 ru — kicker «Шаг 1 · Маршрутизация и задачи»; title «Одно сообщение, несколько дел»; how «Пишите как думаете, обо всём сразу. Агент
  сам разложит сообщение по делам: новое заведёт, старое найдёт и продолжит, законченное закроет, а правку сайта отдаст в разработку.»; get
  «Не нужно помнить, где лежит какое дело, и открывать их по одному. Чат один, а история у каждого дела своя.»; example «из этого сообщения
  вышло три дела: собеседование создано, визитка дополнена, кнопка на сайте ушла в разработку.»
- Step 1 en — «Step 1 · Routing and matters»; «One message, several matters»; «Write the way you think, everything at once. The agent sorts the
  message into matters: it opens a new one, finds and continues an old one, closes a finished one, and sends a change to the site into
  development.»; «You don't have to remember where each matter lives or open them one by one. There is one chat, and every matter keeps its own
  history.»; «this message turned into three matters: the interview is created, the business card is updated, the button on the site has gone
  into development.»
- Step 2 ru — «Шаг 2 · Оптимизация»; «Каждому делу своя модель»; «Перед работой агент смотрит, насколько дело сложное, и подбирает модель. О
  встрече напомнит быстрая Haiku, письмо в типографию напишет Sonnet, страницу сайта соберёт Opus на максимальном усилии.»; «Лимит подписки
  уходит туда, где сильная модель и правда нужна. Её имя видно на карточке, а поднять модель можно одним нажатием.»; «одно сообщение разошлось
  на три модели: собеседование ведёт Haiku, визитку Sonnet, кнопку на сайте делает Opus.»
- Step 2 en — «Step 2 · Optimization»; «Each matter gets its own model»; «Before any work starts, the agent looks at how hard the matter is and
  picks a model. Quick Haiku will remind you of the meeting, Sonnet will write to the printer, and Opus at maximum effort will build the
  page.»; «Your plan's limit goes where a strong model is really needed. The card shows its name, and one tap raises it to a stronger one.»;
  «one message went to three models: Haiku keeps the interview, Sonnet the business card, and Opus builds the button on the site.»
- The phrase en — «Remind me about the interview with the waiter today at 4 pm. Also find out where our business card stands. And try making
  the booking button on the site twice as big.»

**14. The films approved, and «Шаг 3» — planning (Roma 1836, 2026-12-16 14:41 UTC, dictated, verbatim):**

> Это просто божественно следующий шаг номер три я представляю как планирование тут мне нужно от тебя какой-то совет прежде чем мы это
> нарисуем как обычно в горизонтальной шкале времени рисуют схему планирования? Я так понимаю что мы попадаем на некоторые процессы который
> представляет из себя два контейнера верхней контейнер это шкала времени которая показывает дни часы и минуты в ближе к левому краю
> находится текущая дата которая опускает вниз линию это линия проходит сверху вниз через весь второй контейнер а во втором контейнере мы
> изначально видим цветные полосы высотой например в 30 пикселей в которых есть определённые круги по центру в разных местах это события
> которые запланированы для этих дел. Весь правый контейнер представляет из себя скольжение с право налево. Ты меня щас понимаешь нет можешь
> схематически отобразить картинку внизу чтобы я предположил правильно мы мысли или нет?

Answered 1838–1839 with `logs/980-step3/sketch.png` (script `sketch.mjs`, the page's own fonts). His four points drawn as he said them: the
scale above (days, hours, ticks of 15 minutes), the line «now» still near the left edge, the strips of 30 px with circles, everything else
sliding right to left under the line. Mine, named as mine: a circle that reaches the line flashes and the agent's message falls out of it ·
the night folded into a narrow dark band with a moon · the matters' names pinned over their strips · what has passed the line goes dark and
gets a tick. The events in the sketch are examples (said so). Waiting: «Так? Если да, рисую в движении».
Facts for its words (live page, the old «Календарь»): the first check of a new matter — tomorrow at 10:00; with no news the agent comes back
after 1, 3, 7 and 30 days; only «не напоминай» or closing the matter stops it; the reminder carries a button into the matter.

**The phone layout — DRAWN (2026-12-16, real code):** `NARROW` in types/routing.ts and `FORK_NARROW` in types/fork.ts, taken by the room's width
(< 480 px) with no word from the page; stills at 390 `logs/980-step1/still/{routing,fork}-390s-*.png`.

**15. «Шаг 3», his scenario (Roma 1840, 2026-12-16 14:55 UTC, dictated, verbatim):**

> Да мы друг друга хорошо понимаем теперь представим что мы уже попадаем на холст где есть множество других дел на первом этапе анимации мы
> видим скролл вниз всех этих дел например пусть их будет 15 а они быстро анимированы пролетят вниз в каждый из них будет разного размера. А
> верхний самый это дело связанное с визитками поэтому нужно чтобы сильно вспыхнул и увеличился в размере название дела чтобы пользователь
> сразу понял что речь идёт о отделе который было раньше начато и точно также предпоследний вспыхивает и там написано разработка сайта потом
> надписи становится нормальными затем появляются круги где-то этой линии которые уходят далеко вправо и одна этих кругах появляются сноски на
> которых написаны задания которым мы только что сегодня создали затем все эта линия опускаются вниз и появляются пространство для создания ещё
> одной новой линии она сначала подгружаются как Place Holder. Некоторое время а затем если неё на некотором опережении в будущем появляется
> короткая линия проходящая через ночь. Первый шарик этой линии это задание которое мы создали сегодня второй шарик на этой линии это дата
> предполагаемого собеседования то есть сегодня мы планируем создать дело связанное с собеседованием а в будущем мы планируем провести это само
> собеседование. Если ты меня правильно понял покажи несколько экранов

Read as: 15 matters of different length fly down, the reel stops at the top; the first («Визитка») and the last but one SEEN («Разработка
сайта») flash with a big name and «начато …»; the names go back; dots come on these two strips, running far right; at one dot of each a callout
with today's task; everything goes one row lower; a placeholder; the new strip, a little ahead of now, through the night: dot 1 — made today,
dot 2 — the interview. FOLLOWS FROM IT: the interview must be TOMORROW, so the phrase of «Шаг 1» changes «сегодня в 16:00» → «завтра в 11:00»
(and the first card's gist, the hero's words of step 2 stay) — said to him with the screens. Mine, after his end: time runs, the line stands,
the second dot reaches it and the agent's reminder falls out.

Six captioned screens sent 15:05 (1842–1848). Roma 1849, 15:06 UTC: «Да это просто замечательно скорее всего анимация получится ровно такой
какой я её вижу готовь в работу шаг я тебе даю описание для следующего:». The film of the whole screen (24 s, `logs/980-step3/plan.mp4`) sent
15:11 (1851–1852) with my text on its left. The real scene: `FilmPlan` of phone-film 1.8.1, the bench `logs/980-step3/bench.mjs`.

**The texts of step 3** (ru shown in the film, en not shown yet; `logs/980-step3/texts.json`): «Шаг 3 · Планирование» · «У каждого дела своё время»
· how «Все дела живут на одной ленте времени. Сказали «завтра в 11:00», и дело встало на своё место. Не назвали время, агент сам проверит дело
завтра в 10:00, а если нового нет, вернётся через 1, 3, 7 и 30 дней.» · get «Держать дела в голове больше не нужно. В нужную минуту агент
просыпается и пишет вам в Telegram, а кнопка в сообщении открывает само дело.» · example «собеседование встало на завтра, о визитке агент
спросит в полдень, а кнопку на сайте покажет сегодня в 15:30.»

**Into the page (my decision, to be said to him in the question):** the three new screens take the places of «Каждое дело — это файл», «Дело не
молчит» and «Модель по размеру задачи» — these three go away whole, the new ones say the same; «Результат», «Качество», «Скрипты» keep their
numbers 4, 5, 6. The ready task for kub97: `logs/980-step3/task-kub97.txt` (the tool, the words ru+en, the stage, the two defects of the second
screen measured at 1440: the dots 24 px above the phones, the caption centred on the page).

**16. «Шаг 4», what a matter is (Roma 1854, 2026-12-16 15:18 UTC, dictated, verbatim):**

> Расскажем о том что такое дело в нашем приложении: я вижу такой экран в котором мы рисуем карточку в которой называется мою путешествие в
> Барселону карточку нарисуем без телефона она появляется вертикально лицом а затем разворачивается по диагонали и разделяются на слои все
> надписи мы даем определение для каждой сначала : - верхние это путь – время и шаг – модель усилия – Самаре дело – сниппет дело – –
> заголовок – – иллюстрация – кнопки – – в проект – – артефакты.
> После того как по очереди с небольшим перекрёстком по времени появится все эти сноски сначала загорится оранжевым как будто бы нажали
> кнопку артефакт и появится несколько листов справа телефона где будет появится планшет где будет открыта страница артефактами я могу быть
> видно первую вкладку артефакт с хорошо читаемым текстом поездка в Барселону. Внизу будут три блока варианты билетов Варианты отелей Варианты
> экскурсии. Сами варианты не будут читаемые а будут представлять из себя хорошо визуально видимый круг для чек бокса и справа две или три
> строчки скелетон для каждого будет три варианта перелётов отелей и экскурсии. Так как в планшете все такая большая лента не поместится то
> будем показывать по очереди прокруткой сначала билеты потом например второй контейнер отмечается большой зелёным галочкой и весь скилл
> заливается зелёным цветом затем идёт прокрутка до варианты отелей и все повторяется затем идёт прокрутка до вариантов экскурсий и все
> повторяется потом небольшая пауза и сверху появляется лист бумаги с псевдо 3D эффектом где вся эта информация продублированы на одном листе.
> Там уже нету выбора потому что условно говоря пользователь как будто бы печатал выбор который был сделан на планшете и на этом листе
> отчётливо читается поездка в Барселоне. Перелёт, а дальше Skeler, аналогично для отелей и экскурсий.
>
> Дальше кнопка артефакты перестают быть оранжевой и оранжевой становится кнопка в проект появляется ещё один телефон который перекрывает с
> собой планшет и бумагу. На телефоне сверху написано чат проекта и наре Скон нные скелет электронны изображений как будто блоки с текстом и
> перепиской..
>
> Идеи этого блока нужно изобразить что каждому делу есть вот факт и свой чат . И что можно писать в один общий чат а сообщения автоматически
> попадают в нужный чат дела, даже если включают в себя микс разных заданий

Read as: «вот факт» = артефакт, «Самаре» = саммари, «Skeler», «скелет электронны» = скелетон. The card is the product's real 971 card with both its
buttons (💬 В Проекты, 📄 В артефакты). The last idea is to be DRAWN, not only written: one mixed message of the common chat falls apart, its part
about Barcelona lands in this matter's chat, the others go to theirs.
Roma 1856, 15:24 UTC, to the same screen: «На этом экране можно поставить Саграда-Фамилия как полупрозрачный задни Background. Для области где будет
находиться анимация.» → our own drawing by code (`logs/980-step4/sagrada.mjs`), the scenario's `backdrop`.

Six captioned screens sent 15:37 (1860–1866): facing · the layers with their names · the tablet with a picked option · the printed sheet · the
chat of the matter with a mixed message above · the message landed in three chats. The scene is real: `FilmAnatomy` of phone-film 1.9.0, 29 s, the
bench `logs/980-step4/bench.mjs`, the card and its cover `logs/980-step4/build-scene.mjs` (`barcelona.svg` by rule 2). On the page the path is shown
whole («❤️ Жизнь › Путешествия и релокация»): 971 cuts it only for a phone's narrow photo card.
**Its texts** (`logs/980-step4/texts.json`, ru+en): «Шаг 4 · Дело» · «Из чего состоит дело» · how «Дело приходит вам карточкой: где оно лежит,
сколько шагов пройдено, какая модель его ведёт и что сейчас важно. Под картинкой две кнопки. Одна открывает готовые результаты, страницу или PDF,
другая чат этого дела.» · get «Пишите в один общий чат и сразу обо всём. Агент сам разнесёт сообщение по чатам дел, даже если в нём вперемешку
поездка, собеседование и сайт.» · example «в деле о поездке в Барселону лежат варианты билетов, отелей и экскурсий, а переписка о ней не мешается
с остальными.»
**A truth to tell him:** picking options by a tick on an artifact's page is NOT in the product (an artifact has a page and a PDF, `lib/artifacts` of the
template); the scene shows it as he described, the text does not promise it.
**Its place on the page (my decision):** it takes the place of «Результат» («У результата свой адрес», fp206), which goes away: the new step says it.

**17. The screen after it — «Куда ложатся дела» (Roma 1858, 2026-12-16 15:26 UTC, verbatim):**

> Следующий экран у тебя уже почти создан он называется куда ложатся дела мы его используем почти полностью кроме левой верхней карточки там у
> тебя нарисован пульт он не имеет никакого отношения к визуализации там должен быть нарисован чат можно использовать максимально похоже
> интерфейс телеграмма например этот: только текст превратить в Skeleron вверху написать Telegram бота чат.

His picture (a Telegram chat to follow): `data/services/build/channel/telegram/inbox/1797434779907-AQADMBBrG2M7GFF-.jpg`. The live screen is fp212 of
kub97 («Карта · Куда ложатся дела»).
My plan: the first card of the grid (the picture of the Pult, fp377) becomes `ChatCard` of phone-film — Telegram's light chat drawn by code: the green
wallpaper with doodles, the round head «Чат Telegram-бота», white and green bubbles of skeleton lines, the field; under it the name «Общий чат»
(step 4 has just taught this word). Everything else of the screen stays. The bench: `node logs/980-step5/bench.mjs --width 1440|390 --lang ru|en`.
An idea to offer, not to build unasked: a message in this chat lights up the sections it goes to.

**18. The comparison with Claude Duet (Roma 1867, 2026-12-16 15:35 UTC, verbatim):**

> Сравнении сClaude duet я попрошу тебя делать фокус на других вещах:
> Claude duet :
> +:
> Лёгкий старт
> Облачный компьютер
> Сильный бренд
> -:
> Контроль над процессами
> Стоимость использования
> Возможность масштабирования.
>
> Fractera:
> +:
> непрерывная оптимизация
> Встраивание тяжелых приложений
> Экономия
> -:
> Требуется свой компьютер или vps
> Требуется телеграм
> Больше ответственности.
>
> – – Попробуй остаться в рамках моих определений вместо того чтобы их оспаривать в защиту Anthropic лучше подумай что именно я имею в виду.
>
> Также раздел одинаково я с тобой согласен его нужно оставить но так как у нас будет по шесть записей то в разделе одинаково нужно добавить ещё три

Read as: the live screen is fp207 («Честное сравнение · Claude Duet и проекты Fractera»). Each side gets his six entries, three «+» and three «−», in
his words; every entry gets one short line that says what HE means (control: what runs, when and by which model is decided by them, not by you ·
cost: a strong model by default for everything, proactive work included · scale: one assistant, not a thousand elements with their own sites ·
continuous optimisation: the smallest sufficient model, repeated work leaves the model for a script · heavy apps: sites, databases, shops live beside
the matters · saving). Never an argument with him in Duet's defence, and nothing false about Duet (facts: `claude.com/product/claude-duet`, §«Material»
above). «Одинаково» stays, three entries more → six.
Roma 1871, 15:39 UTC, to the map: «Куда ложатся дела пожалуйста используй тёмную тему для чата очень сильно выбивается из общей композиции.» → `ChatCard` is
Telegram's DARK chat since 1.9.1. The comparison's words and look: `logs/980-step5/duet.json`, the mock `duet-mock.mjs`, sent with the dark chat (1873–1875).

**19. The last screens and the go for the build (Roma 1876, 2026-12-16 15:47 UTC, dictated, verbatim):**

> Экраны которые у тебя раньше были про качество по вашим действиям и повторяющиеся уходят в скрипт будут отрисованные на другой странице здесь уже
> перегрузка. Твоя вкладка кому что подходит мне нравится я бы её оставил. Но фокус преимуществ Fractera в основе своей нужно начинаться с тех кому
> важно приватность данных так как факторы хранит все данные на своих серверах это очень важно. Также сделать так чтобы текст было примерно одинаково
> как в описании для дуэт так и для Fractera..
> Следующий экран начните с Telegram можно оставить без изменений. Можешь добавить сноску для установки на сервер сначала разверните проекты своем
> ноутбуке. Это бесплатно имеет свои преимущества особенно тогда когда вы можете оставить его в сети. Можно сказать что он работает через интернет и
> получает собственный домен автоматически через Club player в случае сервером придётся покупать домен с сертификат придёт автоматически можно здесь тоже
> сделать небольшое сравнение у тебя есть воздух две карточки можно поставить подумай как раздел как сделан этой страницы можно исправить таким образом ты
> здесь сделал пропуск на дизайнер но вместо этого лучше написать пользователя открыл дело под названием разработка страницы это дело было разбито на
> несколько составных частей и реализовано полностью через Telegram за Временной промежуток около 5 часов , а подпискеpro. Можно сказать что работали два
> агента один находился на максимальному усилия использоваться для переписки второй заполнял задание Orchestrator. Терминал не использовался вообще.
> Страница была создана на пляже Fañabe, остров тенерифе.
>
> Можешь на background рисовать пляжный атмосферу.
>
> Можешь эту картинку подправить как ты считаешь нужным ну иди заключается в том что был использован только телефон , никто не напрягался а странице была
> создана легко и непринуждённо но в общем как-то это напиши человечески главное чтобы это не выглядело как хвастовство а было просто как констатация
> факта. На этом всё после выполнения завершающего шага приступает к сборке

Read as: «Club player» = Cloudflare; «а подпискеpro» = на подписке Pro; «факторы хранит … на своих серверах» = Fractera keeps all data on the PERSON's own
computer or server. «Качество» (fp208) and «Скрипты» (fp209) leave this page — they will be drawn on another one later. «Кому что подходит» (fp210) stays, its
Fractera side begins with privacy, both texts of one length. «Начните с Telegram» (fp211) stays, two small cards are added: a laptop, a server. «Как сделана эта
страница» (fp390) is written anew as a plain fact with a beach behind it. «приступает к сборке» — THE GO for building the page and putting it live, after these
three; nothing more to ask.

Done the same hour: the beach `logs/980-step5/beach.mjs` (the evening at Fañabé, the sun by La Gomera, somebody on a sunbed with only a phone; a cut for a
phone's page), in the tool as `scenarios/fractera-beach/`; the words `logs/980-step5/last.json` (ru+en), the mock `last-mock.mjs`. Two truths kept: the plan is
«pro» (`claude auth status`), and Cloudflare gives a TEMPORARY address, so the text says «адрес», not «домен» (said to him, 1879). The order of the page by
his telling: hero · two apps · steps 1–4 · the map · the comparison · «Кому что подходит» · «Начните с Telegram» · the beach. Sent 1879–1881; the task went to
kub97 at 15:52 (`logs/980-step5/task-kub97.txt`), its tail again in two parts at 15:55: `/api/agents/wake` cuts a text at 8000 letters and says nothing.

**20. Live, and what came next.** Live 16:25 (kub97 03ee31d). On the draft I found and kub97 fixed: the sun under the comparison cut by a straight line, the hard line before
the beach on wide windows, the white glow of «Кому что подходит» cut by its lower edge, the sheet off the text column, its title in two lines, the caption under the two
phones, the capitals of the small tags, three captions missing in the twins.

Received in Telegram (1884, 2026-12-16 15:59 UTC, verbatim; NOT started, my say-back waits for his yes on the card 1e3320d1):

> По заключению тебе предстоит написать страницы по поисковой оптимизации и нужно каким-то образом подобрать ключи чтобы в мета упоминалось о сравнении ai
> ассистента в телеграм Фрактера против Claude Duet . Где это будет сделано не очень понятно но сделать надо. Также необходимо создать все необходимое связанные с
> искусственным интеллектом файлы согласно нашей практике использования поисковой оптимизации это и Markdown документы и llms и ful llms причём в последнем файле
> имеет смысл добавить намного больше информации которая не поместилось на сайт рассказать о работе о принципе то есть полное описание и оба этих файлов только
> английская версия

Facts read for it (live, 16:33): the titles name no Duet («Проекты Fractera: дела, которые агент ведёт до конца», “Fractera projects: matters an agent carries to the end”),
both descriptions end with the honest comparison; `/llms.txt` speaks of «Agentic Engineering Infrastructure», not of this page; `/llms-full.txt` has 135 lines; Russian
`/ru/llms.txt` and `/ru/llms-full.txt` exist too, he wants English only; seven of the screens' titles are h3 right under the h1, the beach's title is a paragraph.

Answered «Ок» on the card, 16:33. The words were chosen without frequency numbers (no account of Yandex Wordstat or Google here; DuckDuckGo forbids programs), and the
English page is the only one open to search: /ru is noindex by the node's language setting.

**21. Corrections after the page went live (received in Telegram 2026-12-16, verbatim; my say-back in five points waits for his yes on the card beeba894):**

> 1896, 16:38, with a photo of his MacBook, Safari: Нашел проблему на анимации из чего состоит дело. Дело в том что лист поездка в Барселону рвётся о планшет iOS телефон
> такое ощущение что его наклон находится в реальной плоскости как будто верхняя часть его находится на уровне зет ниже а нижняя часть на уровне Z выше. Посмотри
> внимательно и переделай. Также пожалуйста вначале анимации у тебя из карточки вылетает три листочка бумаги а потом на их месте появляется планшет. Я не вижу в этом
> надобности эти три листочка бумаги не должны вылетать
>
> 1898, 16:40: Также заниматься есть заключительная часть где сверху появляется цветной раздел общий чат и из него летит в телефон что-то. Это тоже избыточно не надо чтобы
> верхней шерсти что-то было. Также посмотри что через телефон просвечивается саграда фамилия
>
> 1901, 16:41: Также на вкладке начните с Telegram сделай пожалуйста два QR-кода и две ссылки на магазины для Apple и Android чтобы они установили Telegram

**22. More corrections the same minutes (received in Telegram 2026-12-16, verbatim), and how they went:**

> 1904, 16:45: Верхнее меню кнопок выглядит не так как на странице образца design.fractera.ai перенеси кнопки один в один. Соку на Fractera убери. Когда я
> говорю один один я имею в виду дизайн. Кнопка сравнить Clade Duet точно должна остаться
>
> 1905, 16:45: На первом экране на вкладке например замени фразу про барахлит в машине на на идею подготовить путешествия в Барселону
>
> 1908, 16:45 (and again 1911, 16:50): Для каждой анимации справа сделай полупрозрачную кнопку play и пауза

Read as: «Соку на Fractera» = «Ссылку на Fractera» (the «fractera.ai» link under the hero's buttons). The card beeba894 with my say-back of 1896–1901 was cancelled by
him at 16:47: his corrections are orders, done without asking. Measured on design.fractera.ai (logs/980-step6/buttons.mjs, sample-controls.mjs, sample-hover.mjs):
the row «Выбрать навык ↓» (56 high, radius 18, #d1203a, hover #b3122f and −2 px) · «Как это работает» (white 10 %, ring 1.5 px) · a 56 × 56 GitHub button; under 480 px
the three stand full width, the GitHub one with its words; the badge is a link to github.com/Fractera/web4-node-starter-kit; the film button: 46 px round, white 14 % → 26 %,
ring 1.5 px, right −6 / bottom −12 of the hero's visual, «Остановить фильм» ↔ «Включить фильм». The store links are where telegram.org/dl/ios and /dl/android lead.
Done: kub97 7949525 (the buttons one to one, the badge as a link, «подготовить поездку в Барселону» / “plan a trip to Barcelona”, two QR codes by uqr with the two store
links); the core's phone-film 1.10.0 (every film's round button, words «Остановить анимацию» / «Включить анимацию»; step 4 flat-leaned without the sheets and the common chat).


**23. The handover (Roma, 2026-12-16 ~18:00 UTC, verbatim; the terminal, after /model sonnet):**

> https://github.com/Fractera/fractera-projects.git Залей сюда репозитории. Мы его отдаем в Fractera тебе спасибо ты закончил

Read as: kub97's repository (the landing, the tool phone-film inside it) goes to Fractera/fractera-projects; the core is not part of it. Measured at 18:03: the repository exists,
is EMPTY and PUBLIC (made 17:59); the node's shared GitHub key answers 401 `token-rejected`; the element has no key of its own; the element's folder is closed to the main agent
(a `cd` into it was refused), so only the node's own door can push (`/api/architect/items/kub97/github` + `scripts/element-github-push.mjs`). I do not type the owner's gh token into
the node's field. Asked him for the element's own key by the secure form (`ask-person --secret github --element kub97`); the push runs on his answer.
The hero fix 6d4f201 went live 18:00 (builtAt 18:00:25) and was proven: before — sharp near cards on the h1 and the buttons at 1280/1440/1920 (`overlap-before.log`); after — none
at 1024–1920, ru/en, at 1.5/3.5/6.5 s (`overlap-after.log`), the CORS error in 4 of 4 runs before and in 0 of 2 after (ru 1440, en 390), the lower edge without a straight cut (`live/hero-edge-*.png`). Left: the card «Тренер Дима» stands
close to the end of the paragraph at 1440 without covering a letter.

**24. The handover's further words (Telegram, 2026-12-16, verbatim; «go» in the terminal after):**

> 1929, 18:12: Только пожалуйста для СНИПета сделай обновление картинки. Этой картинке представлена цены в которой на телефоне всего одна карточка голоса. Я хочу чтобы
> телефон не был пустым дождись того момента когда у телефона будет карточка и две карточки дела и потом делай скриншот хорошо? Таким образом можно объяснить это и такую
> же картинку поставим в репозитории
>
> 1931, 18:13 (sent again several times): Тексты для репозитории а также название используй сравнение с Клод дует и прямо говори что это решение представляет из себя Self в
> Hosted навыках с точки зрения задачи которую решает автоматизация дел при помощи клот код
>
> 1941, 20:01: И faq не а три вопроса

Read as: the OG picture of /ru and /en becomes a screenshot of the first screen with the voice card and two matter cards on the phone, the same picture in the README; the
README and the repository's name compare with Claude Duet and call it a self-hosted alternative for automating matters with Claude Code («Self в Hosted навыках» = self-hosted
alternative); an FAQ of three questions. The example «читай меня для дизайна» = Fractera/fractera-design's README; «оба репозитории» = fractera-design and fractera-projects.

**25. Pushed (2026-12-17 00:42 UTC).** fractera-projects holds the element's 18 commits (head 64ac820). The first key was dropped by the panel window (fixed e0426f1d0);
the GitHub door would have committed the passport's `telegramBots` (fixed c35b93bb8); for this push kub97 hid the passport with skip-worktree after its history check.

**26. The frame like design.fractera.ai (Telegram, 2026-12-17, verbatim):**

> 1962, 00:44 (mid-turn, marked external — asked by card 570909ea): Посмотри пожалуйста как Repository Design оформлен есть небольшое отличие верхней части в дизайне представлены более красиво и там есть анимация для мотивации пользователя поставить звёздочку репозиторий
> 1966, 00:46: Также посмотри сам сайт дизайна у него есть подвал у него есть вопросы ответы на вкладке шапки у него нет кнопки войти в личный кабинет. Это правильно пожалуйста адаптировать сайт проекта под похожий дизайн. Помню про то что нужно поставить куки файл
