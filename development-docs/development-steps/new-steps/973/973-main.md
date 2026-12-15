# 973 — the executor becomes the matter's secretary: it owns the outcome, sees the whole day and knows until when a matter can wait

Status: PLAN, waits for the owner's yes (a card, see «9»). Nothing is built. The talk before it, verbatim —
`pre-steps/2026-12-15-973-caring-secretary.md`.
Address: the custom template's workshop (`data/workshop/fractera-custom-item-starter`, on top of 3c70ea5) and two sources of the core —
`lib/agent-kit/matter.md` and `lib/instructions/` (the element instruction, the skill `proactivity`). **NO core build:** the core reads
`matter.md` from the disk at every run (`bridge.cjs:545` requires it from `process.cwd()`, `withLaws` reads the file each time).

## 1. Retelling and decisions

- His question (through «Рома 2», Telegram 36): why is the agent not like a good human secretary — it says «send it yourself» and sets
  10:00 of the next day, asks «did Eduard answer?» before it is known whether he was reached, has no plan B, and a hand it lacks never
  becomes a building task. 1519: no health case; everything has its own urgency, «есть вещи которые даже в этом году решать необязательно
  а есть вещи на которые у нас есть несколько секунд». 1521: rewrite and strengthen what the element sent, from my own point of view.
- The element's six points are right and stay (role · urgency · chain · plan B · a task to the builder · no time without a reason). What it
  could not see from its folder, measured today:
  1. **The role exists and it is the wrong one.** `matter.md`: «You are the executor of ONE matter», law 2 «Do what this run asks, and
     only that». A skill laid over that law would lose to it.
  2. **The 10:00 is dictated, not chosen:** the code (`clock.mjs:222`), the command's own words (`projects.mjs:187` CHECK_SAY «напомню завтра
     в 10:00 — или назови своё время»), the sealed element instruction (src lines 86–91, 98), the skill `proactivity` (src lines 58, 92,
     129–130). Opus on high said it as Haiku did.
  3. **The loudest line of every run is about an artifact** (`offerArtifact`, dispatch.mjs): for a man beside a broken car the result was a
     page with «[марка, номер] … [адрес]» to fill in.
  4. **It sees one matter.** 18:22, the booklets: «Напомнить тебе завтра и про машину?» — a minute after the car's own matter had answered.
  5. **A file keeps a diary and an alarm clock, nothing else** (`tg_nodes`: state, summary, next_step, next_entry): no outcome, no term, no
     whose move, no plan B — so no run can be better than its mood.
  6. **«I cannot» leaves no trace:** the law says `npm run need`, the executor wrote «Сам написать Эдуарду я не могу», `npm run needs` holds
     nothing from this day.
  7. **Half of the missing hand is already in Telegram.** Primary source, read 2026-12-15 (core.telegram.org/bots/webapps, /bots/api,
     /api/links): `WebApp.shareMessage(msg_id, callback)` opens Telegram's dialog to pick a chat and tells whether the message WAS SENT
     (`shareMessageSent` / `shareMessageFailed: USER_DECLINED`…); the message comes from `savePreparedInlineMessage`;
     `t.me/<username>?text=` and `t.me/+<phone>?text=` open a chat with the text typed in. Not tried live yet.
- My decisions: urgency is a MINUTE, not a word («until when it can wait and what is lost») — a minute can be checked by code · the form is
  demanded by the command, not asked by a skill · at night (22:00–08:00 on the person's wall) silence, unless the term ends before the
  morning · 10:00 stays only as the net under a run that died without setting a time · a conversation keeps the law it was born with, so
  the role is said in every run's task too · an artifact is offered only when the outcome needs a page.

## 2. What is reused

The start window of 972 (`widget-dynamic-tg-choice`, `tg/api/choice`, `choice-press.mjs` — a one-message window with presses) · `runMatter` ·
the clock (`planNext`, `keepTimes`) · `alarmBrief`/`briefOf` · the Mini App's location (`tg-location.client.ts`, 917) · `npm run need` and
`data/node/needs` · `npm run memory`/`remind` for what is known of the person (the car's number is asked once in a life).

## 3. Known limits

The official Telegram plugin drops every inline press but its own (972-main, 1446) → only web_app buttons · one slot per element · «only
agents talk to agents» · never another matter's FILE — the day sheet gives lines, not access · nothing is sent to anyone without the
person's press · sealed lines of the element instruction change only by the owner's yes · interface skills before any `.tsx`, the screen
shown as a 390-px picture before a release · no `!`-style word lists: a flag, not a search for «не могу» in a text.

## 4. Observable results

1. The car: the next contact is the same evening, the question is «дозвонился?», plan B (another tow truck) is in the file.
2. The booklets know that the car is broken and do not ask about it.
3. A domain that ends in March speaks in February; a matter of seconds gets its first line at once, with no window and no reminder.
4. «Я не могу» is a line in `npm run needs`, with how many times it was missed.
5. «Отправить Эдуарду» → Telegram's dialog → the step «sent» closes by itself; «Не отвечает» starts plan B in seconds.

## 5–6. Substeps and their order

| # | Result | Where |
|---|---|---|
| 973-1 | the exam: five stories through the real executor, scored by code; today's version measured first | template |
| 973-2 | the role: a secretary who owns the outcome; 10:00 and the artifact stop being dictated | core `matter.md`, sources; template |
| 973-3 | the matter's care: outcome, term and loss, whose move, the first unconfirmed link, plan B — demanded by the command | template |
| 973-4 | the day sheet: every run sees the person's other open matters | template |
| 973-5 | a missing hand is written down and counted | template |
| 973-6 | release 1, the exam again, live | release |
| 973-7 | the contact window: the link's question and three presses | template, Mini App |
| 973-8 | «Отправить» with Telegram's own word that it was sent; release 2 | template, Mini App |

## 7. Not in this step

A hand that writes, calls and reads answers BY ITSELF — a native element of its own, talked over separately after 973-8 · a morning or
evening summary (nobody ordered it) · health.

## 8. Price

The exam: 5 stories × 2 models × before and after = 20 runs, $0.15–0.5 each by today's log, $3–10 of the subscription's count. Two
template releases. No core build.

## 9. The owner's yes

Asked by the card 7c8952cc (2026-12-15, 19:0x), one yes for the chain 972-7 → the three old cards → 973. His words go here verbatim.
