# 980-2 — «⚠️ Внимание»: an outside contact wrote to the person through an element — the product's spec (NOT built; Roma 1735:
# «нарисуем экран позже будем его программировать … поставь сразу себе одну техническое задание»)

The film's scene 4 (`new-steps/980/980-main.md` §1, frames 26–35 of `logs/980-hero/hero/`) shows it; this is what makes it real.

## What it is

A message from a person or a business OUTSIDE the node (a master, a shop, a client) that one of the person's elements received through
its channel and that needs the person's decision. It differs from a reminder (967: the person's own clock) by having a sender, a text to
answer, and usually a matter it belongs to.

## The parts, by who does what

1. **The element** (the one that owns the channel — e.g. a WhatsApp bridge, a mail reader) receives the message, finds the matter it
   belongs to among its matters (by the sender, the thread, the words — its own agent decides when unsure) and calls the core's notice
   door: `POST /api/node/notice { from, kind: "warning", text, sender, channel, matter? }` with its own key. No model in the call.
2. **The core** (`app/api/node/notice/route.ts`, `lib/main-agent-cron/notice*.ts`): a new kind `warning` in `NOTICE_KINDS`, its word
   «⚠️ Внимание» (`lib/node/tg-app/words.cjs` nkinds, ru/en), `sender` ≤ 80, `channel` ≤ 40, `matter` = the element's matter path; the
   feed card in the main chat: «⚠️ Внимание · <element's name>», «Новое сообщение · <sender>», the text's first ~120 characters as the
   quote with «…», one button «Открыть».
3. **«Открыть»** opens the Pult's notice window of this kind (a sibling of 967's `reminder-window.cjs`): the header (kind · sender ·
   time), the WHOLE message, scrollable; under it the matter's card of 971 (its path, created · steps, the model, the gist, the snippet
   with its drawn cover) when `matter` is given; two buttons fixed below — «В проект» and «Отложить».
4. **«В проект»** opens that matter's chat in the element's own Mini App (the element bot's main Mini App with the matter in
   `start_param`, as 967's «Telegram Mini App» button does), the earlier talk with this contact above.
5. **The person's answer** typed in the matter's chat goes to the matter's own session (law «A matter's work runs in that matter's own
   session»); the element's agent sends it through the channel, answers «Сообщение отправлено», and when the agreed message names a time
   it adds the event to the element's own calendar (its Cron) and names it: «Добавлено событие: завтра в 14:30 — мастер, ремонт ящика».
6. **«Отложить»** — 967's sheet of six times (`snoozeAction`, today `kind !== "reminder"` is refused → it takes `warning` too); the core's
   calendar brings the warning back as a warning.

## Limits

- The channel itself (WhatsApp and others) is an element of its own and is NOT part of this step: a channel many elements use is a native
  element (CLAUDE.md §3), only through the provider's official API (WhatsApp Business Platform), its keys paid by its caller.
- The notice door's law stays: an element's code speaks only to the core's notice door, never to another agent.
- The person's message is sent only by the person's own press of «Отправить» in the matter's chat — never by the agent on its own.

## Proof when built (two planes)

- Door: a `warning` with `matter` → the feed card has the sender line and «Открыть»; a negative — `kind: "warning"` without `sender` → 400.
- Live: on «Рома 2» a test warning from the bench element → the Pult window shows the message and the matter's card, «Отложить» brings it
  back at its minute, «В проект» opens the matter's chat.
