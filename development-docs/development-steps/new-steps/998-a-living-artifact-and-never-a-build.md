# 998 — A living artifact: it is ticked, dictated into and remembers — and never calls a build

**State:** a design talk opened by Roma; my answer is 3655 (2026-12-22 14:03). Nothing is built, nothing is approved. The one question open: start with a
picture of the tap's artifact (live ticks, the microphone)? Routed as C: 912-7 bore the artifact, 950-5 the sealed frame, 975 the article — none owns this.

**Roma, 2026-12-22 13:57, Telegram 3653, verbatim:** «В свою очередь я сейчас думаю о том что пришло время стандартизировать формат артефакта. У него уже
есть насколько я понимаю более-менее типизированные или элементы все они статические и не умеют работать с сервером но получается так что артефакт это
практически приложения для выполнения задач безусловно да оно должно оставаться статическим и не требует никогда переборки сервера это принципиально тем
не менее интерактивные функции внутри должны быть у него как минимум давай вспомним про кран горячей холодной воды ты предлагаешь пользователю
использовать контейнер Checkbox для того чтобы сделать отметки, а также очевидно это требует форма для рукописного ввода очевидно с использованием нашего
инструмента для голосового ввода зачем? Потому что человек должен открыть артефакт нажать чек бокс и продиктовать: труба моя пол дюйма пластиковая.
Продовать ну ты должен в артефакт сообщения должно быть продублировано и в чат проекта но прежде всего хранится внутри артефакты как какой-то его
внутренний объект переживающий открытие на разных устройствах понимаешь о чем я говорю? Другая вопрос как обеспечить возможность существования каких-то
более сложных виджетов создание которых требует переборки? Это открытый темы для обсуждений но то что дефакто остается принципиально это где-то на уровне
архитектуры нужно принципиально запретить любые попытки системы вызвать сборку так как это остановит процесс  работы личного штаба. Тогда как же может
существовать внутри артефакты сложные инженерная решение использующие как минимум же script как максимум может быть даже встраивании вообще других
элементов даже языков программирования? Я хочу чтобы ты критиковал меня но возможно достаточно внутри артефакта установить ссылку на установку например
Frame для сложного виджета который будет жить в другом элементе таким образом если например внутри артефакта должен появиться конструктор мебельных ящиков
использующий Canvas и управляющий станками с ЧПУ то это может быть процедура запускающая создание нового элемента которая отправит фрейм внутрь артефакта
таким образом мы сможем превратить его в приложении любой сложности с полным отсутствием необходимости осуществлять сборку самого личного штаба понимаешь
о чем я говорю? Попробуй подвести итог сказанному что меня беспокоит? И что ты думаешь о моем беспокойстве? Правилен ли тебе кажется моё решение или может
быть ты можешь предложить его улучшить? Также буду тебе признателен если ты расскажешь какие могли бы быть у нас способы изменить инструкцию и навыки
чтобы наш запуск личного штаба практически не изменился с точки зрения веса инструкции и нового его фрагмента? Можешь ли ты параллельно сейчас обсуждать
эту задачу или её надо вынести за пределы другого контекста? Лично я предложил бы тебе запустить нового агента для этой задачи тогда основной контекст не
будет расфокусировать или лучше ??? в общем я жду твоё решение»

## What is true today (read in the code of v0.3.323, 2026-12-22 14:00)

- An artifact is DATA: a row of `tg_artifacts` (title, a body up to 200 000 characters) drawn by a KIND — a tool whose card says `artifact`. A new artifact
  needs no build; **a new kind does** (`scripts/artifact-kinds.mjs` generates a static import map before the build).
- Two kinds. `artifact-markdown`: its task boxes are drawn with `disabled`, `aria-hidden`, `tabIndex={-1}` — a dead tick, exactly what he met. Nothing of an
  artifact is written back by a person.
- `artifact-design`: a live page of HTML and script in `<iframe sandbox="allow-scripts">` with `srcdoc` and a policy put first (`connect-src`, `form-action`,
  `frame-src`, `worker-src` 'none'). So a script inside an artifact, as data, with no build, already works; it is mute — it can neither save nor speak.
  **A hole to close before a person's words enter such a frame:** `img-src` and `script-src` are not closed, so a script could carry words out in a picture's address.
- What a build of the HQ costs, measured at 14:00 while its builder ran one: `next build` 1816 MB + its worker 595 MB. It is built in a folder beside the live
  one, so the HQ keeps answering; at the end its server restarts and cuts the answers being written. One more server: 185–506 MB each, always.
- The secretary's instruction `lib/agent-kit/secretary.md` — 711 words, one line about artifacts; `matter.md` — 610 words.

## My leaning (told to him in 3655)

1. **Ready live parts** — a tick, a voice/text field, a number, a choice, a photo, «Готово». Born once in the template as one more kind of the kit; an artifact is
   composed of them as data. The tap and most matters.
2. **A small widget of its own** — HTML, script, Canvas as the artifact's data inside the sealed frame, with a narrow bridge (`postMessage`): give me my state ·
   keep this · dictate into this field. The page that holds the frame writes; the frame never reaches the network, the microphone is the page's.
3. **His frame from another element** — a drawer builder with a CNC machine: its own server, its own build, the same bridge; the HQ keeps the address and the
   result. For what truly needs a server.
- **The state belongs to the artifact, never to the widget,** and lives apart from the body, by each part's lasting name: the secretary rewrites the text and the
  person's «полдюйма» stays; two devices — the latest word of each field wins, each kept with its time.
- **Not every tick into the chat:** ticks are kept silently; the person's words and one line at «Готово» go to the matter's chat — else ten ticks are ten
  messages and ten runs of the secretary.
- **A public artifact shows a stranger neither the state nor a live field.**
- **The ban on a build is a wall, not a sentence:** the secretary and a matter's session cannot start one; an own kind of artifact (`tool:new --artifact`) is
  refused there with the way inside — a part of floor 1 or a frame of floor 2.
- **The instruction grows by one line;** the format lives in the command (it prints a sample and says how to mend a wrong body), floors 2–3 are the builder's
  and their skill loads only with him.
- **Where:** the talk is here, with me; the making is the builder's of «Личный Штаб» (a session of its own), then the proven part moves into the kit by me. No new
  element, no new agent.

## Open, for the talk

- What a person's word in an artifact wakes: the secretary at once, or at «Готово».
- Whether «Готово» closes the step of the matter by itself.
- Photos of the person into an artifact: the storage's room and the same locked door as today.

## Roma's 3663 (14:07) — the plan first, by «Личный Штаб»; and a law for me

**Verbatim:** «Давай артефактом делать то же самое пусть Личный Штаб рисует план мы должны оба понимать что мы движемся к одной цели а не как лебедь рак щука. Ну и
эту часть ты также должен сделать частью своей собственной инструкции то есть теперь ты должен понимать как ты управляешь агентами которые строит наш проектя
именно о том что именно в твои зоне ответственности лежат будут ли они тратить токены на нужные вещи или будут выдумывать что-то в отрыве от глобальной задачи
а ты как главный агент оркестра всей системы должен принимать на себя ответственность за каждый потраченные токен движет ли у нас к цели или наоборот так как
тогда твои собственные инструкции должны быть изменены?» — my answer (one message for 3662 and 3663) asks one yes: both agents get «a plan, no code», and the
line goes into my instruction: «За каждый токен агента отвечаю я: до кода его план и моя оценка; ушёл от цели, останавливаю сразу».
