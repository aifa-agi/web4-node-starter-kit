# Intake 970 — the router of matters in an element's main feed (Roma, Telegram 1303, 2026-12-15 10:06 UTC)

A separate step, by his word. Under discussion: not planned in substeps and not started. It comes after 968-G1a-1 (the artifact's
page), because a matter's card takes the artifact's picture from there.

## His words, verbatim

> «Сейчас приходит мысль о том что нам отдельно в качестве отдельного шага скорее всего следует будет разработать что-то что мы могли бы
> назвать маршрутизатора в основном ленте элементы. Другими словами в основной ленте пользователь говорит:
> Вчера купил уголки для шкафа, и вызвал мастера нашу кофейню. По каким-то триггером который мы обсудим запускается в маршрутизатор
> который говорит что-то говорит: Рома я получил твоё сообщение делал вывод о том что в них речь идёт от двух делах:
> – дизайн карточка первого тела примерно как ты делаешь уведомления с будильником только чуть-чуть другой специально узнаваемый дизайн
> тела в котором есть условно говоря название дела, описание дела, если уже был создан артефакт то картинка с Неа и кнопка перейти в чат.
>
> В данном случае ей будет обнаружено два дела одной связанные с ящиком другой с каким-то другим потенциальным делом поэтому агент
> присылает две карточки в каждой из кнопку перейти в чат они же текст если я неправильно определил дела о которых идёт речь пожалуйста
> уточнить информацию.
>
> – – Подумай какую я задачу пытаюсь решить. Всё-таки я хочу сделать ключевое отличие от классических интерфейсов в чатах чата
> представлены отдельными сообщениями. Мне же будет удобно сегодня таким образом вести дела. Согласен что это нужно запланировать?»

## The problem he solves (my reading, to be confirmed by him)

In every chat product the PERSON is the router: one conversation is one topic, so they first find the right conversation in a list and
only then speak. Life does not come sorted: one phrase carries two matters. He wants one place to speak, as to a living assistant, and
the node sorts the words to the matters itself, shows what it understood and opens the door into each. It is also the missing front door
of 968: a matter has its own talk and its own agent now, but only words typed on the matter's own screen reach that agent. Words said in
the main feed are answered by the element's general agent.

## The scheme, hop by hop (his)

1. The person says anything in the element's main Telegram feed.
2. A trigger (to discuss) starts the router.
3. It answers: «Рома, я получил твоё сообщение. В нём речь о двух делах:».
4. One card per matter, in one recognisable design (like the ⏰ notice, a little different): the matter's name, its description, the
   picture of its artifact when there is one, the button «Перейти в чат».
5. A potential matter (the master for the coffee shop) gets its card too.
6. The text: «если я неправильно определил дела, пожалуйста, уточни».

Mock: `logs/970-router-mock/1-router.png` (his scheme), `2-live.png` (my addition, below).

## Facts measured 2026-12-15

- **Today's matcher does not see his phrase.** The core's per-message hook (`lib/agent-kit/memory/threads.cjs`, no model) on dqtfc's live
  store, `logs/970-router-probe.mjs` and its control `970-router-control.mjs`: the whole phrase → nothing close; the drawer's matter IS
  the nearest (0.34 whole, 0.53 for «уголки для шкафа») but under the threshold 0.54; by its own title it is found at 0.76. Cause: the
  card does hold «уголки» (checked; my first guess, that only the talk holds it, was wrong), but the rule wants two shared words or one
  strong one, and a phrase about two matters shares one word with each. Lowering the rule lets the outside phrases in (912-4).
- **A model sorts them.** `logs/970-router-model-probe.mjs`: twelve phrases, the expected answers written before the first run, 21
  synthetic matters, one headless run per phrase. Haiku 11/12, median 3.5 s, max 4.2 s, $0.005 for all; Sonnet 12/12, median 2.7 s,
  max 4.1 s, $0.073 for all (logs `970-router-model-probe.log`, `…-sonnet.log`). Haiku's one miss is Roma's own phrase: it read one
  new matter, the cabinet standing in the coffee shop. Sonnet split it in two, both marked unsure. A fair ambiguity, so his «если я
  неправильно определил, уточни» is a needed part. One run of twelve phrases is a first look, not a proof: the plan needs a larger set.
- **Telegram** (core.telegram.org/bots/api, read 2026-12-15): a photo with a caption up to 1024 characters and a button is one message;
  an album (`sendMediaGroup`) takes no buttons, so two matters are two messages; a sent card can be edited (`editMessageCaption`,
  `editMessageMedia`), and `disable_notification` sends without a sound.
- **The official plugin (0.0.7) drops `reply_to_message`:** the agent is not told which card the person answered by a swipe. The Bot API
  gives it; the way to it is open.
- Built already: the button into the matter's talk (`projects reply --open`), the matter's own agent and its queue (`lib/matters/
  dispatch.mjs` → `/api/agents/matter`). Missing: handing words from the main feed to a matter (968-C2 planned `chat -- hand`; not built).

## My leanings (said to him as leanings, not decided)

- A clear matter hears its words at once and its agent starts; a NEW matter is born only by the press.
- The trigger is a change of matter: a greeting, the weather or «да, давай» brings no card.
- The live card: the matter's agent answers INSIDE its card (an edit) instead of one more message. Otherwise one phrase about two
  matters makes six messages. This is my idea, not his: never a plan line before his yes.

## Open questions

- Do the words go to a clear matter at once, or after his press? (asked)
- The trigger (he wants to discuss it).
- The price: one phrase about two matters wakes two agents of the element's subscription.
- 968's rule «the meaning guess never files a message; one message, one chat» meets this step: the router would file PARTS of a message.
  The rule and the origin part (`data-origin`) must be rewritten together in the plan.

## Roma 1379 (2026-12-15 12:40 UTC) — «покажи мне как прямо сейчас будет мыслить агент … проведи исследования … покажи результат»

His phrase: «Купил уголки и шурупы попробуй отремонтировать сам, мастер по ремонту ванной комнаты Василий телефон не берет и очевидно я не
буду с ним работать поэтому нам придётся найти несколько новых мастеров.» His order of thought: talk (news, weather) or projects → which
projects, do they exist, should one be created → similar records, am I sure → «на всякий случай предложил две карточки».
**Measured (answered him 1385–1386):**
- TODAY (`logs/970-router-probe-1379.mjs`, the core's hook on dqtfc, no model): the whole phrase → «one: Ремонт выдвижного ящика комода»
  m=0.41 by the words «отремонтировать, ремонту» — «ремонту» comes from the BATHROOM half; each half alone → nothing close.
- The router, prompt v2 = his order in five steps (`logs/970-router-probe2.mjs`; 34 phrases in eight kinds, the expected answers written
  12:55 UTC before the first run; 912-4's world + t17 with master Vasily + t21 a look-alike, the kitchen's fronts), effort low:
  **Sonnet 34/34**, median 2.9 s, $0.199 all · **Opus 34/34**, 3.2 s, $0.380 · **Haiku 31/34**, 2.9 s, $0.013 (misses: «Шкаф опять
  разваливается» → a new matter instead of unsure t03|t21; «уголки для шкафа + мастер в кофейню» → one part; «сколько стоит укладка
  плитки» → talk). Logs `970-router-probe2.log`, `970-router-probe2-<model>-low.json`.
- «Рома 2»'s world (no bathroom matter, `logs/970-router-nobath.mjs`): all three — t03 sure + NEW «Ремонт ванной: поиск мастера» ·
  Жизнь › Дом. The mock `logs/971-feed-card/mock7-router.mjs` → router-1379.png: his message, «Рома, в сообщении два дела 👇 Если понял не
  так — просто уточни.», the drawer's 971 card (✨ Sonnet · low), a NEW matter's text card (🆕 «Новое дело — ещё не создано», bold title +
  gist, «➕ Создать дело» · «✖️ Не нужно»).
- **The provider refused** the router asked to say its steps aloud (a field «thought»): `stop_reason: refusal`, output 0, on all six runs
  and on the one debug run (2026-12-15 ~13:00 UTC). Never retried in other words (skill provider-rules); told him the rule, the price and
  the lawful way — its decisions, each with one line «why» (part of its answer, never refused).
**My pick, told him:** the router on Sonnet (no miss, ≈ 3 s, ≈ $0.006 a phrase at API prices). Still open: 970's say-back (1346–1347).

## Roma 1621 (2026-12-16 00:28 UTC) — «красная нить»: the router also picks the model and the effort

His words, verbatim: «Я хочу тебе щас сказать глубокую вещь которую тебе надо зафиксировать она будет красной нитью проходить через
множество наших идей в будущем сейчас появились проекты такие как… Claude duet, ChatGPT dots и все они во много степени очень похожи на
нас. Но как просто сказать пользователю почему Fractera им может быть интересно? Ответ заключается в том что дает возможности создавать
более долгие настройки так как все процессы принадлежат пользователю … Фактора может иметь маршрутизатор это означает что специальный
инструмент может определять на какой модели и с каким усилием следует запускать запрос пользователя. В то время как для выше
подвернутых провайдеров как правило движе весь проект Fractera зависимости от сложности вопроса при создании задачи изначально стремится
поставить минимальный достаточную модель так как для неё экономия расход пользователя гораздо важнее.»
**My answer (1622):** agreed — the router is the person's own code: it shows why Haiku or Sonnet, they can correct it, the saving stays in
their shared limit; settings and memory live for years. Argued — «providers run the maximum model» is weak: on a flat subscription a
provider has its own reason to save compute and some already pick a model automatically; the difference is whose interest the choice
serves and who sees it. Stronger than routing: repeated work leaves the model for a script. Claude duet / ChatGPT dots: not seen by me —
no claim. **So the router's answer per phrase gains a field:** the model and the effort for each matter's run, with one line why.
**Candidate for the skill `fractera-vs-anthropic`** (only after his yes): «the minimal sufficient model, chosen by the person's own router».

## 2026-12-16 00:45 — the model choice: what is there today (read, measured) and the one-page procedure sent to him (1628)

**Read in the template (workshop v0.3.305):** a matter's run gets `model`/`effort` from the Mini App's field (`tg/api/chat/route.ts` →
`runMatter` why `words`); a clock's run and a press take the person's last choice (`matterModel`, `lib/cron/wake.ts`,
`lib/projects/choice-press.mjs`); the core (`lib/agent-kit/matter-run.cjs`) keeps Opus's effort, runs Sonnet/Haiku on medium (840-4); no
choice → the folder's `launch-model.txt` (sonnet since 972-8). Covers already pick by the week's remainder (971-4, Roma 1340/1344: >50 %
Opus, 20–50 Sonnet, <20 Haiku). **The gap:** the field sends its model with EVERY message (default sonnet/medium included), so «the
person chose» and «the default» look alike in `chat_messages.metadata`.
**Measured:** the node account's week 87 % used at 00:38 (resets 2026-12-20 11:00 UTC, `data/node/limits/node.json`). The ledger
`logs/matters-*.jsonl` (24 word runs): a RESUMED run of a long matter costs ≈ $0.7–1.4 whatever the model (Haiku 2 turns $1.40, Sonnet
2 turns $1.06) while a fresh short one is $0.01–0.3 → the hypothesis: the money goes on what a run re-reads (the whole talk, cold cache),
not on the model. Not proven: the ledger keeps only `costUsd`, not `modelUsage` / input / cache-write / cache-read / output.
**The procedure (sent as one page, no code):** three knobs — model (Haiku talk/errand/fact · Sonnet text/letter/one matter's plan/
comparison · Opus max development/architecture/multi-level planning — his law), effort (Opus by depth; Sonnet/Haiku medium), CONTEXT (a
run takes the matter's brief instead of the whole talk when the step allows); the router's one answer per phrase carries model + effort
+ one line why (no extra call); a miss → one rung up, said aloud, never down by itself; the person's choice marked «by person» and never
touched (a test: it survives a run, a clock, a repair, a restart); a low week (<20 %) never cuts silently — the card asks; two weeks of
the ledger → a table → rules tuned with his yes. **Proposed first step:** the ledger writes where the tokens go (modelUsage and the four
kinds of tokens) — a day of measuring before any saving. Open: does a build go under the router (asked 1626).
**His 1628 (00:39) on «does a build go under the router»:** «Если ты не здесь в чате попытался бы сказать: Рома я не могу вызвать
эдуарда для ремонта машины это бы же обозначало что? Что у тебя нет инструмента для вызова Эдуарда? … То что это требует разработки? Так
вот да конечно я требую чтобы отсюда в разработку … модели максимум» → a matter that hits «I cannot» (a missing tool: WhatsApp, mail, a
call) is a BUILD, and a build always runs on Opus max; the router leads the matter, the build under it is never routed down. Sent the
procedure (1629) with that; waiting for his «да» to the first step (the ledger of where the tokens go).

## Roma 1630 (00:42) — a self-evolving choice of model, effort and context

His words: «Здесь ты подошел к очень важные вещи когда обратил внимание на то сколько контекста сжирает модель … я хочу построить вместе с
тобой сама эволюционирующей систему. Я хочу чтобы даже на простых моделях модель понимала как куда она может обратиться чтобы понять
последние шаги были эффективны или нет … создать внутри Dashboard … логи которые писать: идентификатор дела, модель, усилия, вопрос,
ответ, деньги чтобы когда-то агент вернулся в эту схему перечитал её и оптимизировал навык для выбора усилия и контекста. Хотя я сомневаюсь
что это возможность текущих вычислители личностях? … давай поговори со мной немножко потому что я задолбался сам с собой разговаривать»
**My answer (1631), a talk, no plan:** possible with one condition — a QUALITY signal beside the price (no «не то», the matter moved or
closed, no escalation, turns per step); price alone makes it cheap and dumb. Small models follow rules; a weekly script (no model) builds
the table from the ledger, ONE Opus pass proposes ≤3 edits to the routing skill, he says yes/no (the self-review pattern). Questions and
answers stay in the matter's chat (the one door) — the ledger keeps ids, model, effort, money, outcome; the table shown as a Pult page.
My idea on top: a matter's short summary updated after each run, the next run starts from it + the last few messages. Asked one
question: what is «an effective step» for him — cheap, fast, or one he did not have to correct.

## Roma 1632 (00:49) — his three loves and «how to get the architect's satisfaction natively?»

His words: «дешёвые и быстро модель это моя любовь … разработчиков в принципе мог бы и сам найти решения если моби просто подсказал … другая
моя любовь это средняя модель потому что они хорошо пишут тексты … а когда дело касается Лупа размышления то моя любовь это конечно же
модели на максимум потому что несмотря на свою цену они всегда экономичнее … я не знаю как тебе дать задание для создания маршрутизатора …
я понимаю как зафиксировать списание токенов на вопросы и деньги но я пока не понимаю как нативно достать удовлетворённость архитектора
результата а ты понимаешь?»
**The rules from his loves:** Haiku — a hint, a short talk (a person who needs only a nudge); Sonnet — texts; Opus max — long reasoning
and builds («cheaper in the end»).
**My answer (1633) — satisfaction from what he does next, never a rating:** ✅ moved on (next step, «В работу», closed) · ✏️ «не то» /
«переделай» / a correction · ⬆️ he switched the model up after an answer (the strongest) · ↩️ reopened or repeated the same request ·
🤷 silence counts for nothing. The router reads every phrase anyway, so the SAME answer stamps the matter's previous run — no extra call,
no question to him. **The order offered:** 1) the ledger of where the tokens go (a day) · 2) the router's satisfaction stamps · 3) the
router picks by his three loves, his choice sticky · 4) a Pult page: kind of work · model · price · % «не то» · 5) a weekly Opus pass
proposes ≤3 rule edits, his yes/no. Asked: «Начинаю с первого шага?»

## Roma 1634 (00:55) — proof by contradiction: Haiku by default, «raise it if you do not like it»; friend or foe of Anthropic

His words, verbatim: «Я ещё поговорю: ведь чаще всего порш действует от противного. (Нас так учили : защита теоремы методом о противного)
Условно говоря мы могли бы почти всегда отправлять пользователя в Хайку если это касается дела и явно и прямо говорить ему если тебе сейчас
не нравится результат ты можешь повысить модель. Фиксировать факт повышения модели и может быть это что-то значит а может и нет? Не знаю
хватит для тебя контекста сохранить все что я здесь наговорил может быть и ты превратишь это в Самаре сохранишь где-то глубиной памяти …
Claude duet дает 500 $ чтобы попробовать эту технологию а я считаю что это настолько много что просто космос я считаю что пользователя 500 $
должно хватать на год. Являюсь ли я конкурентом Claude отчасти да потому что фактора всё-таки это самостоятельно ресурс любого человека но с
другой стороны нет потому что любой человека всё равно остается внутри Claude и всё равно несёт деньги тебе … я просто Сиппаре рую
пользователей которые готовы легко тратить деньги и использовать новый Claude duet, а с другой стороны я хочу поговорить о помощи
пользователю которой талантливый и экономный но всё равно он отдаст тебе. … Поэтому я так долго откладывал в маршрутизатору работу потому
что я хочу чтобы именно маршрутизатор стал нашим самым сильным инструментом и тем самым инструментом которые в будущем шаге станет
преимуществом против простой стандартный технологии твоей технологии антропик. Скажи как ты меня понял, вот честно если ты член совета
директоров Anthropic кто я твой друг или враг»
**Where it is kept:** here, verbatim (git) — the router's intake every session on 970 reads; not the deep memory (the node's law: a
decision of the work goes to the step's documents, 683). **The aim of 970, in his words:** the router is Fractera's strongest tool — the
advantage of «the talented and economical user», who still pays Anthropic; $500 should last a person a year.
**Haiku-by-default for a matter's talk** (his experiment): never for builds (his law); the raise is ONE tap on the card (⬆️), recorded per
kind of work; one raise is noise, a pattern is a signal; a kind of work raised often starts one rung higher by itself (the router learns).

## Roma 1636 (00:58) — Claude Duet, read from the primary source

His words: «https://claude.com/product/claude-duet/// прочитай прежде чем продолжать понимание того что сделала твоё начальство должна
остаться в глубокой памяти. Я буду всегда соревноваться с ними буду использовать тебя чтобы победить и в конечном итоге всё равно все
деньги отдать вам». Read 2026-12-16 ~00:59 UTC (curl, the page's text; scratchpad only), kept in the deep memory at his word
(`logs/977-remember-duet.log`).
**What the page says (my words):** a proactive agent for work, its own app (iOS, Android, Mac, web); comes first — a morning brief, meeting
prep, catches forgotten follow-ups and drafts them, works on a long goal while the person is away, asks when a decision is needed;
work streams in channels; uses the account's memory, skills and connectors (15,000+ tools), its own cloud computer and, with permission,
the person's Chrome; asks before sensitive actions and payments (not for scheduled tasks); included with Pro, Max, Ultra and Team and
spends the plan's limits, proactive work included; **runs on Claude Opus 5.5 by default.** The page says nothing about $500.
**My correction:** in 1622 I called «providers run the maximum model» weak; for Duet his claim holds by its own page — the top model by
default, proactive work on the plan's limits. That is exactly where the router differs: the minimal sufficient model per matter, said
aloud, the person's choice sticky.
