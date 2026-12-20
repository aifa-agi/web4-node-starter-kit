# 990 — The Secretary's review: one wide button per matter → its chat → «Закрыть» / «Отложить»

**His words (Telegram, 2026-12-20):** 3102 — on a photo of the projects landing's review screen: «какой отвратительный интерфейс ты
разработал»; 3103/3104 — «логика кнопок совершенно не связано друг с другом. Лучше сделать одну кнопку широкую: ремонт ящика / визитка.
Нажимаю на эту кнопку открывается чат с этим делом и внутри чата есть две кнопки закрыть или отложить. Отложить подсвечивает наш
интерфейс стандартный отложить на один день два дня три дня неделю и месяц»; 3111 — on the four stills (kub97,
`data/services/kub97/review-screen/tasks-ui/1-morning … 4-after`): «Вот это я думаю прекрасно интерфейс. Переделывай».
My addition he saw on still 4 and kept: the morning message rewrites itself after each decision. My lean on the open question (3110, no
answer): after «Закрыть» or a chosen time the Mini App closes and he is back in Telegram.

**Today (measured):** the core's `rowsOf` (`lib/node/notice-own.cjs`) gives each matter of a reminder a row «✅ Выполнено» (signed done
page, 989-6/12) + «💬 <title>» (the matter in the element's Mini App). The template's matter chat (`widget-dynamic-tg-projects`,
`matter-chat.client.tsx`) has no decision buttons; the «when» grid lives in the choice window (`widget-dynamic-tg-choice`, h-12
rounded-xl secondary, 2 columns, ‹ Назад).

## Substeps
- **990-1 (core)** `rowsOf`: one full-width `web_app` button per matter, its text the title, into that matter's screen with the reminder's
  id (`?review=<notice>`). A reminder without matters keeps its one button.
- **990-2 (template)** the matter screen opened with `?review=` shows «✅ Закрыть» and «⏰ Отложить» above the field. «Закрыть» closes
  the matter through the same door «Выполнено» uses (989-11/12); «Отложить» opens the sheet «Когда напомнить?» — 1 день · 2 дня · 3 дня ·
  неделя · месяц (the check at 10:00 of that day, `armCheck`); after either the Mini App closes (`web_app_close`).
- **990-3 (core)** the decision reaches the card: its line for that matter becomes «✅ <title> — закрыто HH:MM» or «⏰ <title> — до <day>»,
  its button goes; all decided → no buttons.
- **990-4 (kub97, its builder)** the landing screen #review redrawn to this flow (message → chat → sheet → rewritten message), ru/en.
- **990-5** the custom template release, kub97 takes it; ONE core build after his yes; deploy kub97; the bench on his phone; then the
  Fractera release for the servers.

## Proof — two planes
1. Tests: `rowsOf` — two matters → two rows of ONE button each, text = title, url carries `review=`; **negative control**: a reminder
   with no matters → its one button as before. The template: the decision door closes / re-arms the matter (its tests).
2. The bench on kub97: a forced morning review → one message, a wide button per matter; tap → the chat with two buttons; «Закрыть» →
   the matter closed and the card rewritten; «Отложить · 2 дня» → the check moved and the card says «до …».

**Test checklist:** ☐ one button per matter ☐ no-matter reminder unchanged ☐ chat shows the two buttons only from a review ☐ Закрыть
closes ☐ Отложить re-arms at 10:00 ☐ card rewritten ☐ Mini App closes ☐ landing redrawn ru/en ☐ bench on his phone.
