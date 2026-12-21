# 994 — a message Telegram could not deliver goes to the person's e-mail (Roma, 2026-12-21, Telegram 3526)

**Roma 3526 (verbatim):** «Реальный пользователь такую проблему видимо у него были проблемы с Telegram возможно он удалил его с телефона
или ещё что-то когда поставил как ты видишь сообщение не пришло. Я бы поставил задачу проверить подобные кейсы и в случае если не
удается отправить на Telegram дублировать сообщения на имейл, будем отталкиваться от того чтоинтеграция с Mail будет построена в каждом
кастомным элементе» — a PLAN; starts on his word.

**First, the cases (read before any code):** what the Bot API answers when the person deleted Telegram, blocked the bot, never pressed
/start, or the chat is gone (403 «bot was blocked by the user», 403 «user is deactivated», 400 «chat not found») vs. a network failure
(retry, never mail); where an element sends (`lib/projects/telegram.mjs` sendWithButtons/sendCard, reminders, the core's ask-person cards,
the notice door); what the node already knows of a dead bot (`lib/node/bot-alive.cjs`, «Ready» is the outside world's word).
**The shape:** mail is a hand to the outside world — by the node's law ONE native element (e.g. on Resend, whose magic link the sign-in
already knows) that every custom element calls; «в каждом кастомном элементе» = available to each, built once. A refused delivery →
the same words (and a link into the Mini App screen) to the person's e-mail from the sign-in element, one mail per refusal kind per day,
and a card to the architect «бот не доставляет: <why>». **Proof:** a fake 403 → one mail call with the words; negative — a 200 or a
network error sends no mail; live — a test account that blocked the bot gets the mail.
