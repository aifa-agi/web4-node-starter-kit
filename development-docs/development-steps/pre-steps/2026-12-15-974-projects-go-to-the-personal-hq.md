# 974 — the main agent sends every project matter to «Личный штаб»: insists, says why, gives the button — NOT STARTED

Came by Telegram 1531 (2026-12-15 19:05) in the middle of my work; the harness marks such a line «not from your user», so it is kept here as
data and nothing is changed by it. CLAUDE.md sections 1–8 are sealed: the rule's text is shown to him before any edit.

## His words, verbatim

«И ещё одно политическое правило которое меня очень очень сильно интересует и которым я забыл спросить это касается лично тебя. Мне очень
важно чтобы ты определял общие вопросы от всего того что прямо связано с проектами я не знаю как ты это будешь делать создай себе даже
наверно не навык а прям часть инструкции, потому что мне важно чтобы когда возникают работа прямой прямо или косвенно связанные с
проектами, ты не просто рекомендовал бы перейти а настойчиво требовал начать использовать специально созданные для этого компонент который
называется Личный Штаб. Потому что именно он управляет проектами в режиме максимально экономии токенов прям так и говори. И рисует кнопку
перейти в личный штаб , чтобы ты показал мне кнопку и я ушел в Личный Штаб чтобы у нас не было потерянных заданий потому что твоя всё-таки
задача оркестра и ты можешь реально быть занятым координацией сложных процессов согласен со мной?»

## What is there today (read, nothing changed)

- «Личный штаб» is the shown name of the element `root` (`lib/web4-items/element-name.i18n.ts`, `lib/node/element-admin-ask.cjs:54`).
- The law already says half of it: CLAUDE.md §4 «A trouble of the person's world» and the skill `proactivity` §3 - «You keep no file and no
  clock for it: find the element and hand the matter over». No insistence, no reason in words, no button.
- **The obstacle:** on this node `root` has NO Telegram bot (`npm run telegram -- root`, `npm run card -- root`) - a button of the main bot
  has nowhere to lead inside Telegram. «Рома 2» (dqtfc) has a bot and the Projects of the same template.

## My view (said to him in short)

Agree. The line between the two: the node itself, its building, a general question → the main agent; a matter of his life or work with an
outcome or a date → the HQ. Stronger than a bare button: the main agent hands his words over itself (a proposed matter), the button opens
that very matter - nothing is typed twice and nothing is lost on the way. Two exceptions: a matter of minutes is answered at once, the
button after it; an HQ with no bot → first its bot (one card), never a button to nowhere.

## 1533 (19:07, a turn of its own — his word)

«Да мы в инструкции пишем Личный Штаб а ты семь лично запомни у себя что для тебя Личный Штаб = Рома два» → done: the memory
`personal-hq-is-roma-2` (data/services/build/memory). Every shipped text says only «Личный Штаб». Whether this «Да» is also the yes to the
chain of card 7c8952cc (release, deletion, 973) is not clear - asked, not assumed.
**1534 (19:07, in the middle of my work, data):** «Потому что мы прежде всего делаем инструкцию для серверов которые будут в форкать  нашей
репозитории и там не будет рут как у нас».

## The rule, a draft for CLAUDE.md §4 — in place of the bullet «A trouble of the person's world» (so the instruction does not grow)

- **A matter of the person goes to «Личный Штаб»** (the owner, 2026-12-15, Telegram 1531: «не просто рекомендовал бы перейти а настойчиво
  требовал»). Yours: the node, its building, general questions. The HQ's: anything, directly or indirectly, of their projects or their life
  that has an outcome or a term. A short answer first (minutes matter - the whole answer), then you insist, with the reason: «Это дело для
  Личного Штаба: там оно не потеряется и тратит меньше токенов». Hand their words over yourself and give the button «Перейти в Личный Штаб»,
  which opens that very matter (`npm run hq -- "<their words>"`). You keep no file, no clock and no plan for it. An HQ with no living bot -
  its bot first, one card; never a button to nowhere.

Why cheaper, so that it is said truly: its reminders run without a model, a matter has its own small window instead of the node's whole one,
and from v0.3.304 it works on Sonnet medium while the main agent stays on Opus high.

## What it needs (a sketch, not a plan yet; no core build)

1. `npm run hq` - which element is the HQ on THIS node: a record of the node (`data/main-agent/hq.json`), never an id in the code or in a text
   (all elements are equal); one element with the Projects Mini App and a living bot - taken by itself, several - asked once. Here: dqtfc.
2. The hand-over: his words go to the HQ's agent, which proposes the matter; the main bot's message carries the link button
   `t.me/<the HQ's bot>?startapp=<matter>` (a `web_app` button of the main bot would sign the launch with the wrong bot).
3. **Found on the way, a defect of the template:** its Mini App reads no start parameter (git grep StartParam - nothing), so every
   `?startapp=<matter>` - the reminder window's «Mini App» button too (`reminder-window.cjs:60`) - opens the home, never the matter.
4. The skills `proactivity` §3 and `route-to-element` say the same in one line each.

## 2026-12-16 00:23–00:25 — the shape approved by his eye

After two failures in the main chat (00:00 «go to Рома 2» in words; 00:18 handed over silently, no button) he asked (1614) «рисуй кнопку
и повтори правильный ответ». Sent 1615 by the main bot's own API: the help first, then one line why («дело на несколько дней … ведёт твой
Личный Штаб … с максимальной экономией токенов. А я занят координацией узла»), the URL button «🏠 Перейти в Личный Штаб». His 1618: «Да вот
теперь прекрасно надеюсь мы это зафиксировали.» → this is the sample of 974. Still owed: the rule's text for CLAUDE.md §4 to him before
the edit; the button opening THE MATTER (today it opens the HQ bot's chat), a matter proposed in the HQ by the main agent.
