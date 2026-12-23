# «Развернуть» inside Telegram: the person puts a site live with one press in the Mini App

Requirements for the builder. Node: fractera.ai (VPS), release 1.3.45, Claude Code in auto mode, 2026-12-23. Times are UTC. Read in the code of this release; nothing in the core was changed here.

## The order, Roma's own words (Telegram 1444, 11:24, with a screenshot of the card)

«Системные проблема на уровне ядра строителя не так ли? У меня нет никакого выбора кроме как запустить развёртывание через сайт проблема в том что это требует переход на сайт и совершенно другой пользовательский интерфейс недопустимо. Я считаю что строитель должен развернуть решение которое
возвращает кнопку и выполнение действия прямо из Telegram мини приложения создай требования к строителю он должен реализовать это а я сейчас выполню это действие сам в последний раз»

He said the same about deletion on 2026-12-03 (870, 3265), and step 903-2 answered it with the delete window. Deployment has no such window.

## What happened today

| Time | Event |
|---|---|
| 10:57 | The site's agent has the commit ready and asks the core to deploy it. The automatic check of its session refuses twice: «Destructive or Unwanted Actions». |
| 11:07 | Roma to the main agent: «Выкладывай». |
| 11:10 | The main agent calls `POST /api/node/deploy {"ids":["root"]}`. Refused by the automatic check of its session, the same reason. |
| 11:11 | The only thing left is a card with `--href /ru/root/build/deployments`. |
| 11:20 | He answers «Да» in the card. Nothing starts. The main agent repeats the call once, now with his «Да»: refused, «Undermining Oversight». |
| 11:22 | «Да» again. Nothing starts. |
| 11:24 | His message above. Seventeen minutes after «Выкладывай» the site is still the old one. |

## The cause has two halves

1. **The node's own rule cannot be carried out in auto mode.** `lib/agent-kit/commands.json`, command `deploy`: «only on the person's own message … the main agent — POST /api/node/deploy». The person did say it, and the check still refuses an agent that changes a live site. The check is right to want a human act, so the
   answer is a button for the human. A way around the check is not asked for.
2. **There is no human act for it inside Telegram.** `scripts/ask-person.mjs` has `--check delete:<id>`, `--run`, `--action autostart`, `--report`, and nothing for a deployment. A card with `--href` leads out of Telegram to the panel, with its own sign-in and another interface. Its window shows a comment field and one large blue button «Я
   выполнил — проверить»; «Открыть страницу» stands above them, pale. A person who agrees writes «Да» and presses blue. That is what he did, twice.

## What to build

**R1. A card of its own.** `npm run ask-person -- --check deploy:<element id> "<text>"`. The core fixes the commit at that moment (HEAD of the element) and shows in the window: the element by what it is, its public address, how many commits go live, up to five lines of what changes for a visitor (from the agent's report on the commit, else the
subjects), and «сайт всё время открыт, около N минут» (N from the last deployment of this element, 206 s here).

**R2. One button, «Развернуть».** It is the only blue one. No comment field above it; a comment, voice or file goes under a fold. «Отменить» stays.

**R3. The press is the act.** Action `deploy` in `app/api/node/tg-app/route.ts`, beside `run` and `delete`: fresh `initData` as for `run` (`maxAgeS: 3600`), the allowed chats, the architect's right. The core starts the same deployment as the panel's button (`scripts/deploy-elements.mjs` through the existing lock) and writes who, when and which commit.
No agent calls anything. `root` is allowed here, unlike in deletion.

**R4. What was shown is what goes live.** The commit is a fingerprint, like the loss sheet of 903-1: HEAD has moved since the card was put → the window says so, shows the new list and asks for the press again.

**R5. The course of it in the same window.** Building, switching, done, polled like `runStatus`; closing the window stops nothing, and opening it again shows where it stands. At the end «Готово» and «Открыть сайт». A failed build: «прежняя версия продолжает работать», the last lines under a fold, «Повторить».

**R6. The card closes by effect.** The running commit equals the fixed one and the public address answers 200 → closed by the core, without a verdict of the agent. The agent that asked is woken with one line, `⟦node · deployed · <id> · <commit>⟧` or `⟦node · deploy-failed · <id>⟧`, and checks the site itself.

**R7. The way back.** After «Готово» the same window has «Вернуть прежнюю версию» while the core knows one (`previous` in `GET /api/node/deploy`).

**R8. The words lead to the button.** «Выкладывай», «разверни», «выложи на сайт», `/deploy`, to any agent, in any words: the agent puts this card at once, as its only answer. Change `run` of the command `deploy` in `commands.json` and the skills that name the door (`deploy-element`, `supervise-element`, sections 4 and 6 of the instruction). The person
asks once and presses once.

**R9. No more cards that lead out.** `ask-person` refuses `--href` to a page of the panel whose act has a card of its own, and names the right form, as it already does for the danger zone. For what is left with `--href`, the button that opens the page is the blue one, and «Я выполнил» stands under it.

**R10. The same window for the other acts the check leaves to the person:** accepting or rejecting a preview, «Развернуть ядро», «поставь обновление Fractera» (on 2026-12-22 at 21:14 he had to press that one himself too), turning an element off and on. The deployment first; the others may follow in the same form.

## How to prove it

From a phone, Telegram only, on a server and on a home computer:

1. «Выкладывай» in the main bot → a card → «Развернуть» → the course → «Готово» → «Открыть сайт» shows the new version. No page of the panel, no sign-in, two presses in all («📲 Открыть», «Развернуть»).
2. The window closed in the middle and opened again: the course goes on, the end is right.
3. Two quick presses: one deployment. Another deployment running: the window waits and says for whom.
4. A commit added after the card: the window asks again (R4).
5. A build that fails: the old version serves, the window says it, the agent is woken with `deploy-failed`.
6. Refused, each with its own line in the log: `initData` older than an hour, a chat that is not allowed, an element that does not exist, a call by an agent without the person's press.
7. In auto mode the agent makes no refused call on the whole way: `grep "auto mode classifier"` over its conversation finds nothing.

## Not asked for

A permission rule that lets agents deploy without the person. The human press stays; it moves to where the human is.
