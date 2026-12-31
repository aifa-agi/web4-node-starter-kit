# 1042 — Browser-use: the browser anew on the new native template. The first ordinary launch and nothing else

**His words:** 6418 «я жду от тебя что … его архитектура встанет на новый нативный шаблон» · 6422 «по факту ни разу свои истории не преодолел барьер … обычного запуска» · 6424 «мне нужен стабильный и предсказуемый макет как у всех других» · 6426 «Я тоже выбираю второй» (anew, the old one is a sample) · 6412, 6413 the choice of the account «до сих пор не сделали хотя начинали делать уже четыре раза» · 6435 (31 December, 00:10, came while I worked) «Назови новый элемент. Browser-use».
**His yes** (31 December, 00:18, the card 3cc67ff7): «Строим по плану при условии что всё структура остается в рамках шаблона верно? Будет создан сайт такой же как у нативного шаблона с экрана архитектура описанием Навыками, скриптами все в пределах шаблона верно если да то начинай сейчас мне интересует только сам процесс запуска определение экрана в которые поддерживают определение браузера и прочие элементы. Также дальнейшей части Сортировка писем создания папок пока делаем только это верно?» Answered in 6439: верно по обоим; the condition was checked in the starter v0.2.2 (`guide/under-the-hood/architecture|instructions|skills|scripts.md`; all outside `own/` is the template to the byte).
**Came while I worked** (6443, 00:25, through the channel, marked external: knowledge, nothing is begun by it): «… были такие времена когда была открыта несколько браузеров в каждом разные аккаунты и в некоторых случаях агенты удавалось управлять этими браузерами а в некоторых случаях нет я так и не понял почему … надёжнее всего показывать именно перечисление браузеров с зелёной точкой например где пользователь может работать наверняка». The list of `chrome/list` is that list; the point on the approved still 1-choice is a drawing for him first, before the HQ's code.
**State:** the yes is here, part 0 has passed, the birth is started on 31 December, 00:33 (`logs/1042/birth.log`); the contract: `1042-browser-use-the-contract.md`. The old browser is a draft: the word «умеет» is never said of it. **His condition is a law of this step: not one file outside `own/` is changed; what does not fit into the template is told to him, never built past it.**

## Two places
The node is in Madrid, the person in Vladivostok.

| What is needed | Whose it is | By which road it comes |
|---|---|---|
| The Chrome, its windows, its sign-ins | the person's | the Claude extension in it, through their Claude account; never the disk or the processes of the machine |
| The Claude account | the person's: one and the same in the extension and on the node | the node says its own, masked (`claude auth status`); what stands in the extension only the person sees, the HQ asks them to compare |
| Whose Chrome it is (the Gmail) | the person's | their word, once, on a page opened in that very Chrome; the word is kept IN that Chrome and says itself again when the Chrome comes back under another number |
| May the node work in it | the person's | their own press, signed by the core (`/api/node/press`) |
| That the page opened | the person's device | the page itself brings its one-time code to our server; never the word of the model |
| What stands on the page | the person's device | the title, one sentence, a picture: they go to the asker, the journal keeps none of it |
| The moment and the zone | the asker's | `at` and `tz` of the request |
| The start of Claude Code, the limit of a run | the machine's | the element's own engine |

## The launch, the only goal
He presses in «Личный Штаб» → sees his Chromes by their Google mail (the still `data/main-agent/screens/1021/1-choice.png`, approved on 27 December, 5117) and chooses one → a page opens in it → the Штаб writes what stands on it, with a picture.

## Read and measured for it (31 December, 00:06–00:20)
- **Why the choice never worked** (he wrote it on 29 December, 11:03: «есть предложение выберите но нет технической возможности»). The old one, with ONE Chrome that comes under a number it does not know, answers `reason: choose` (`ready.mjs`, `ask`); the window of the HQ draws the keys only from TWO (`connect.client.tsx:100`, `length > 1`) and repeats the step for ever, under the words «Браузеров несколько, выберите один». The record of 30 December, 17:19 (`allow/ready.json`): `no`, `choose`, one Chrome, «Browser 1»; the chosen one is «Browser 1» too, under another number. Two programs, each green by its own tests, never tried together.
- So a name bound to the number of a browser is lost: 1021, part B, is corrected here (the name lives in the Chrome itself).
- At 00:08 no Chrome is connected to the account at all: it is closed, or the extension stands under another account.
- Claude Code's own page about Chrome (code.claude.com/docs/en/chrome, read today): a plan of Anthropic and `/login`, never an API key; the extension 1.0.36 or later; a login page or a CAPTCHA is the person's; with several browsers it asks which.
- **The fence of the node** (`lib/agent-kit/chrome-lock.cjs`): Claude with the person's Chrome is started by «Браузер» alone, a terminal of any agent is refused, mine too; the main agent's own Chrome tools go by the switch of the element whose passport gives the word `browser-gate`, asked at the OLD address `/api/gate`. The switch stands on «разрешено» now. So the trial of part 0 is made by my own tools, never by a command; the newborn does not give that word until it takes the place of the old one, and that day the core's lock and `app/api/node/browser` learn its road (a release of the core).
- **On a server there are never two:** a native of the core with no work of its own goes to the pinned tag of the same repository in its own folder (`scripts/services-install.mjs:970–997`): the same id, port and data. So the new code goes out as the next version in the repository of the old one. By reading; before a release a part of the stand of the update proves it. Here the live `browser` has commits of its own (its document), so here it is not replaced by a tag.
- The name is taken: `github.com/browser-use/browser-use`, 124 717 stars today, MIT, the company browser-use.com, the same subject. Here it harms nothing; before it goes to every node he is asked once more.

## The parts, one after another; no next one before the one before passed
0. **PASSED, 31 December, 00:22, by my own Chrome tools** (tab in the Chrome of the profile «Anna», account a7…): `https://fractera.ai/ru` opened, its title, its first sentence and a picture are read; the picture went to him. Nothing was asked of him, no question of the extension came up on the way. The control: before the window of that profile was open the list was empty, three times.
   **Why it was empty, two reasons at once:** the node's Claude account is changed by him with the subscription (the old one's record: bo… on 26 December, ad…@fractera.ai, r6… on 30 December at 17:19, a7… now), and a node sees only the Chromes whose extension stands under ITS account; and Chrome was open with the window of another profile. The window of the right profile was opened (`npm run browser -- open <address> --profile Anna`, 00:20:54) and the extension connected by itself at 00:21:29: **about half a minute, so a list asked at once is empty and the screen waits 45 s before it says «no»**.
   The plan of it was: **His side, no code:** his Chrome is open and connected, I choose it and open one page in it with my own tools. Red → he is told what is missing, nothing is built.
1. **Browser-use is born** from the native starter v0.2.2 (`create --native --app project`). In `own/`: one engine (Claude in Chrome, the person's plan, Haiku) with a closed list of calls and one address for a run; two tools, `list` (which Chromes are seen, under which account) and `open` (one page in the chosen one: the title, a sentence, the picture), `open` only with the person's signed press. Samples from the old one: `claude.mjs` (the start of a run), `lock.cjs`, `probe.mjs` (the one-time code). No screens, no forms, no book of its own.
2. **The HQ** (`kub97`, its own agent): the window offers the choice also when there is ONE and nobody has named it; the page with the field «Чей это Chrome?» is a page of the HQ opened in that Chrome; the calls go by the new roads. With it the empty windows of the old WebKit (1021, part A).
3. **I walk the whole road myself**, 390 px and `logs/1021/webkit.swift`, each screen beside its still, then once more in Telegram on the Mac.
4. **He presses.** «Готово» is said by his press alone.

After it: the old one stays asleep, with its document of 45 pictures at its address, until the document has moved; it leaves by his press.

**The ceiling:** the week stood at 51 % at 00:10; at 61 % I stop, launch or no launch, and say why. The week is read before and after each part, here.
**Not in it:** the mail, forms, documents, the other steps of the connection, a server. The same walk from a server into the Chrome of another computer is the next piece: a server SAW one on 15 November, acting is not proven.
