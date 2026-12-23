# 1005 — An element's reminder joins the one card, and only the architect's elements speak here

The continuation of **1002** (live since 2026-12-23 10:03): there is one plan of this matter, this one. FOR LATER: after the three screens of the
day (1006); no code before that.

**His words** (Roma, 2026-12-23 11:06, Telegram 3955): «обрати внимание что выше в общей ленте всплывает напоминание от элемента. Мы правильно друг
друга понимаем что уже сейчас чат ядра фильтрует и позволяют всплывать только элементам архитектора … если 1000 человек будет использовать на
архитектуру то вся лента ядра будет завалена … Но даже это избыточно вместо того чтобы рисовать такую огромную карточку в чате … Уведомления вот
элементов: активных пять последняя 14 секунд назад. Кнопка открыть открывает пульт управления … Если приходит новые уведомления то старые карточка …
исчезает и появляется ниже в переписке где будет сброшено счётчик но добавлена новое уведомление … создай из этого план на будущее».

**What is true today (read in the code):** `tell-core`'s words are quiet and stand in one line (1002); a REMINDER of an element's clock (`/api/node/notice`,
kind `reminder`) comes whole into the core's chat AND into the element's own (kub97, 10:50 and 11:00: build:3938 + kub97:244, build:3949 + kub97:245).
**No filter by owner anywhere:** `notice/route.ts` takes any element of the registry, `element-words.cjs` and the Pult's list too; only the call keys know
`isOwnApp` (`lib/web4-items/element-app.cjs`). All elements of this node are his, so nothing foreign was ever seen.

## Substeps
1. **Whose words these are — one function, asked by the notice door, the wake door and the Pult:** an element of the architect (part of the project, a
   native, an app of his own) → here; an app of another owner → its own chat and its own Mini App only, the core keeps no words of it (a dead process of
   it is the core's business still, with no words). *Negative:* a test element of a second owner says three things and a reminder → nothing in the core's
   chat, nothing in the Pult, all of it in its own bot.
2. **A reminder of an element is quiet here when its own chat got it** (`own` ≥ 1 in the answer of `sendNotice`): it joins the card. The element has no
   living bot, or Telegram did not take its copy → the reminder comes whole here, as today: a reminder nobody showed is a lost matter. The core's own ones
   (the deep memory's «напомни мне …», the core's clock, battery, load) stay whole. *Negative:* the same reminder with the element's bot taken away.
3. **The card, in his words:** «Уведомления от элементов: активных 5, последнее 14 секунд назад» · «Открыть» → the Pult's list. The time is Telegram's own
   live one (`date_time`, format `r`: it runs on the screen, no edit). Something new: within five minutes of the last card — the same card, edited in silence
   (the number grows, the time from zero); later — the old one is deleted, the new one stands below. It leaves when the list is read. *Negative:* 40 in a
   minute → one card, one sound at most.
4. The Pult's list shows reminders beside the words, the same «Прочитано всё»; a reminder opens its matter.
