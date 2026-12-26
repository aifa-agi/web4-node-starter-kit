<!-- Step 1016. Written 26 Dec 2026 after Roma's 4776, 4778 (with a photo), 4779. In two halves: section 1 for him in Russian, section 2 for the builder. No release and no core build without his own word. -->

# Большое ждёт, маленькое сделано

## 1. Для Ромы

Большая карточка в ленте значит «здесь нужен ты». Как только ты что-то с ней сделал (подтвердил, закрыл, перенёс, добавил в план, ответил на письмо), на её месте остаётся одна тонкая строка:

- слева маленькая обложка дела;
- справа название дела в одну линию, сколько поместится, дальше «…»;
- под ним «Вы отметили это 25 дек, 11:45:22».

Так устроены все ленты: общий чат, план, дела, почта. И неважно, нажал ты кнопку или сказал словами.

## 2. For the builder

**His words, verbatim.**
4778 (02:20, the photo `data/services/build/channel/telegram/inbox/1798251607140-AQADBxFrG8VweFF-.jpg`): «Несмотря на то что я голосом даю команду закрыть тело [дело] но все равно требует даже эти кнопки. Очень важно, в случае завершения дела или пополнение карточки убирать её из общего чата чтобы она не занимала такое огромное размер а как ты знаешь карточка у нас очень большая вместо этого рисовать на её месте другую карточку которая представляет из себя свело [слева] очень маленькую корку [картинку] справа название де [дела] в одну линию сколько поместится … Внизу текст вы отметили это в : 25 дек 11:45:22. Визуально это очень важно потому что пользователь открываю свой чат видит какие-то невероятно огромные карточки но принимают стоит их отметить любое действие: подтвердить отменить и перенести добавить в план неважно все что ты будешь в общую ленту преимущественно маршрутизатора но в том числе и внутри плана, внутри дела и так далее должно выглядеть ассоциироваться примерно так огромные карточки мешают рабочие значит ними надо что-то сделать. Маленькие карточки не мешают работе это хорошо значит я с ними уже что-то сделал.»
4779 (02:21): «Пожалуйста решай эту проблему одновременно и в делах и в планах и в почте везде лента должна быть аккуратная чистая тонкая карточки которые не обработанные или письма которые не обработанные могут быть большими но после обработки должны превращаться буквально в одном малюсенькую карточку.»

**The defect on the photo.** «Рома 2», the matter «Продукты на праздник». He said «Спасибо, это дело закончилось», the HQ answered that it is closed, and under it the secretary's morning question still stands with its live keys «Закрыть», «Отложить» (its hour is 10:51, it stands below the words of 13:25). The question is made by `lib/projects/review.mjs:19` and `lib/projects/ask.mjs:53`, drawn by `tg/_widgets/dynamic/widget-dynamic-tg-projects/ui.i18n.ts:481`. Closing by WORDS does not settle an open question; a press does. Look for the class: every road that closes, moves or erases a matter (words, a press, the clock, the engine) must settle every open question and card of it, in the app and in the bot's chat.

**What is there already.** `lib/chat/one-keyboard.mjs` (4319): the keyboard before the last becomes a thin line `past { text, href }`: the seed of the small card, only text today. `lib/projects/one-card.mjs` (1502): one card of a matter in the bot's chat, the earlier ones leave by `removeCard` (`lib/projects/telegram.mjs:235`: deleted, or `folded`). `lib/engine/day-chat.mjs` `cardLine`: a day's card once other keys stand under it. `lib/projects/covers.mjs`, `lib/snippet/render.mjs`: the matter's drawn cover.

**The shape.** One module makes the small card for all four feeds: `{ cover, title, verb, at, href }`; the hour is the person's own wall, with seconds, as he wrote it. In the Mini App it is a component: the cover 34–36 px on the left, the title in one line with «…», the muted line under it; about 50 px high; a tap opens the matter, the day or the letter. No second small card for the mail: it takes the letter's own icon for a cover.

**The bot's own chat is the hard place: measure first.** The big card there is a PHOTO with a caption and keys (`sendPhoto`, `feed-card.mjs`). A photo message cannot become a text one. Ways, in this order: (a) `editMessageMedia` puts a thin strip in place of the photo, drawn by our own renderer: the cover on the left, the title in one line, the date under it; the caption and the keys go: his very shape, in its place; to be measured on a real phone: how thin a photo Telegram draws, and that a tap opens the picture, not the matter (then one short caption line with the link). (b) the photo leaves and a one-line message comes: it would stand at the bottom, not in its place: worse. The Bot API page is read before the code; the trial on his phone only when he is awake.

**The order.** 1. Stills 390 px from real markup: before and after in the general chat, the plan, a matter, the mail; shown to him in the morning. 2. The defect: closing by words settles the question; its test with a negative. 3. The module, the component, the four feeds, their tests (one-keyboard's guard reads every screen that draws a talk). 4. The bot's chat after the measure. Branch `w-1016-thin` in `data/workshop/custom-993-10-11`, from `w-1012-hq` (91ab9cfc). It rides in ONE template release with the plate's cure and the mail's first screens.
5. The laws go where every server has them, `tg/README.md` and the skill of the screens: big waits and small is done; no new button on the home (4761: «Сегодня почта завтра Messenger послезавтра что ещё домашний пылесос»), a new thing is a row of «Дела» and the one card «Ждут вас».

**Done when.** A matter closed by words, by a press and by the clock leaves no live key anywhere (a negative: another matter's open question keeps its keys) · each of the four feeds shows one small card per settled thing and big ones only for what waits · an old talk opened again looks the same · the phone at 390 px: the small card is at most 56 px high and its title never wraps.
