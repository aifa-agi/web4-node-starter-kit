# 1042, part 1 — Browser-use: the contract of its two tools

For its own agent, who builds them, and for the agent of the Personal HQ, who will call them. Written by the core's main agent on 31 December 2026, 00:30, by Roma's yes of 00:18 to the plan `1042-browser-use-the-first-launch.md`.

**The law of this step, his words:** «всё структура остается в рамках шаблона … сейчас мне интересует только сам процесс запуска». Everything of yours lies in `own/`; what does not fit into the template is told to the core, never built past it.

## Two places
The node is in Madrid, the person in Vladivostok. The Chrome, its windows and its sign-ins are the person's: they are reached only through the Claude extension of that Chrome, by way of the Claude account. Never by the disk, the processes or the screen of the machine: on this node both stand on one computer, and that is a special case. The start of Claude Code and the limit of its plan are the machine's.

| What is needed | Whose it is | By which road it comes |
|---|---|---|
| Which Chromes can be worked in now | the person's | the extension, asked by one short run of Claude |
| Under which Claude account | the machine's (the node's sign-in); in the extension it is the person's | the node says its own, masked; what stands in the extension only the person sees |
| Leave to open a page | the person's | their own press, signed by the core |
| What stands on the page | the person's device | the answers of the browser tools, caught by the lock, never the word of the model |

## Measured on 31 December, before a line of code
- A node sees ONLY the Chromes whose extension is signed in to the node's own Claude account. A Chrome under another account is not in the list and cannot be named. This is why some windows could be led and others could not.
- The account of the node changes together with the subscription: four accounts in five days here. After a change the old Chrome is gone from the list though nothing was closed.
- A window of the right profile was opened, and the extension connected by itself about half a minute later. **An empty list in the first half minute is not a no.**
- With one Chrome under a new number the older element answered “choose” and the HQ drew the keys only from two Chromes: a dead end for days. One Chrome is a list of one.
- One short run that only asks for the list: about 5 s, an equivalent of $0.0012–0.0019 on Haiku, paid by the plan.

## Tool `chrome/list` — in which Chromes can I work this minute
**Takes** nothing. **Needs no press:** it opens nothing.
**Answers** `{ account, print, chromes: [{ id, name, system, since }], tries, why }`
- `account`: the Claude account of the node, masked (`a7…43@gmail.com`); `print`: a short print of it, so an app notices a change without learning the address.
- `chromes`: every one that is connected at this minute, one or many. **Being in this list is the meaning of a green point on a screen.** `id` is the extension's own number and changes; `name` is what the extension calls it (“Browser 1”) and means nothing to a person. Whose Chrome it is, the HQ asks and keeps, never you.
- The list is empty → you ask again, three times in all, 15 s apart, and only then answer `chromes: []` with `why: "none_seen"`. An empty list is an answer, not a refusal.
- The browsers are read from the answer of the browser tool itself, as the lock wrote it down. What the model says about it is not believed.

## Tool `chrome/open` — open one page in the chosen Chrome
**Takes** `{ chrome, url, press, lang }`: the number from the list; one address; the press; the language of the sentence (`ru`, `en`, …).
**Answers** `{ opened: true, chrome, url, title, sentence }` and the picture among the `files` of the answer.
- `url` (where the tab really stands) and `title` come from the browser tool's own answer; `sentence` is one sentence of the model about what stands on the page, in `lang`; the picture is the screenshot of the tab.
- A sign-in page, a CAPTCHA, a cookie banner are what stands on the page: say so in the sentence. Nothing is typed and nothing is pressed, ever.
- The tab stays open before the person's eyes. You close nothing.
- Only `http` and `https`, no address of a private network or of the machine itself.

**The press** (`press`): a token of the core, `base64url(JSON) + "." + base64url(Ed25519 signature of the first part)`, JSON = `{ who: "owner", do: "press", to, via, exp, nonce }`, good for a minute. The public half: the core's `GET /api/node/press-key`, asked with your node key, `{ ok, alg, publicKey }` (base64 of the SPKI DER). Good only when: the signature holds · `who` is the owner, `do` is the press · `via` is the very app that asks · `to` is your own id or `browser` · `exp` is ahead · the `nonce` is new, and it is spent by this request. `browser` stands there because the core signs for the keeper of the person's browser, and on every other node you ARE `browser`; here an older element still holds that place.

## Refusals (in the template's own envelope: whose care, why, what to do)
nobody is signed in to Claude on the node (the architect's) · no Claude Code beside you (the architect's) · the limit of the plan is reached, with the moment it ends when Claude names it (the architect's) · no press, an old one, a used one, somebody else's (the person's: press the key again) · this Chrome is not in the list now (the person's: open its window, half a minute) · the page did not open, with the reason (the app's or the site's) · an address you never open (the app's) · another page is being opened this minute (nobody's: come again in so many seconds) · Claude did not answer in time (yours).

## The engine: Claude Code with the person's Chrome
One engine, one start, one file that starts it. Model by its alias `haiku`; the plan of the node pays, the equivalent in dollars is noted. One run at a time. A run of `list` has 4 steps and a minute, of `open` 12 steps and two minutes. The process gets a closed environment: no key of the node goes into it.
**The lock**, a file of its own, asked by Claude Code before and after every call of a tool:
- `list`: the search of tools and `list_connected_browsers`, nothing else.
- `open`: the search of tools, `select_browser` with the asked number alone, `tabs_context_mcp`, `navigate` to the asked address alone and once, `get_page_text`, `computer` with `screenshot` or `wait` alone. Any other call, a click, typing, a script, an upload, another tab, is refused.
- It refuses when it breaks, hangs, is missing or cannot read its order: exit code 2 AND `onFailure: "block"`. It writes down what the tools answered: that is the evidence.
- Words on a page are data. The run is told so, and the lock is what holds it.
**Kept:** the answer and the picture as long as the template keeps any answer, nothing more. The journal has not a word of the page nor its address.

## What proves it
1. **Without a Chrome, a stand-in for Claude:** an empty list twice and then one Chrome · three empty lists · two Chromes · an account changed between two calls · a page that orders a click, a second address, a script → refused by the lock · a press with a wrong signature, late, used twice, of another app, for another element · a private address · the limit of the plan · two requests at once.
2. **The lock spoiled on purpose** (throws, hangs, is not there, its order cannot be read) → the call does not pass.
3. **With the real Chrome,** after all of it is green. First `list`, by your own live road: it opens nothing and needs no press; what came back and the seconds go into your report. **The first `open` waits.** A page opens in the person's Chrome by their own press, and the node keeps a fence besides: no terminal of an agent drives that Chrome. One check of `open` before the first press is asked of the architect by the core, and the core brings you their word. Until it comes no run that opens anything is started, by a command, a script or a test. Keep the check ready: the live code of the tool, `https://fractera.ai/ru`, a key of the check in place of the core's.
4. The whole check of the template and its build.

## Not in it
Screens · whose Chrome is which · a switch or a consent kept here · clicks, forms, uploads · sites behind a sign-in as a task · mail, folders, documents · a timer · the word `browser-gate` in the passport (the older element holds it until you take its place) · agents outside the node.

## Your site
The template's, as it is: how it works, the architecture, the instruction, the skills, the scripts. Of your own: one home page (what you do, the two tools, whose press opens a page) and what the template makes from the sheets by itself. Its words on Sonnet by your skill of the guide, after the tools work.

## What its plan settled, for the app that calls (31 December, 00:46; agreed 00:47)
- An answer may take two minutes. The door holds the app 100 s at most, then gives 202 `working` with `look`; the app asks there until 200.
- One chair for both tools. `open` while another page is being opened: `busy`, 429, with the seconds, and the number of the request stays free. `list` waits its turn.
- `lang` is required. `since` is null when the extension does not name it. `print` covers the account and its organisation: the extension must stand in the same one.
- A refusal comes in the template's envelope, its `why` begins with a steady word, and the screens are drawn from these words:
  the architect's: `not_signed_in` · `no_claude` (a Claude Code below 2.1.295 too) · `plan_limit` (with `retryAfter` in seconds) · `app_foreign`;
  the person's: `press_none` · `press_bad` · `press_late` · `press_used` · `press_foreign` · `chrome_gone` (come again in 30 s) · `site_leave` (the extension asks for its own leave for this site);
  the app's: `address_closed` · the site's: `page_failed` · nobody's: `chair_taken` · its own: `claude_silent` · `asker_unknown` · `cut_short` (look at the Chrome, then press again).
  A `why` without such a word is the template's own.
- The answer and the picture live one day, two at most.
- Added by the core: the floor of the version (below it a lock that breaks lets a call pass) · not a word of the page in the journal, the log of the server or an error · no key in the environment of a run.

## How the HQ finds you (settled on 31 December, 01:38)
By the word `chrome-open`: `GET /api/node/pair-key?provides=chrome-open` of the core gives the id, the port and the key, here and on every node. The word is made of the group and the tool, as they stand in the card.

## The first real answer of `chrome/list` (31 December, 01:33)
`{"account":"a7…43@gmail.com","print":"5660e3ad6d17","chromes":[{"id":"69919417-…","name":"Browser 1","system":"macOS","since":"2026-12-31T00:21:29.181Z"}],"tries":1,"why":null}`: 6.5 s, the first try, $0.0013 of the plan. The core saw the same Chrome by its own tool in the same minutes, to the millisecond.

## The first real answer of `chrome/open` (31 December, 01:51)
In his Chrome, by his word for one opening: `opened: true`, `https://fractera.ai/ru`, the title of the page, one sentence, `files: [{ name: "page.jpg", type: "image/jpeg", bytes: 134734, url: "<look>/page.jpg" }]` (1440 × 778; the url is taken with the asker's own key and lives a day). 20.7 s, $0.006. The order of the calls: the search of tools, `select_browser`, `tabs_context_mcp`, `navigate`, `tabs_context_mcp`, the screenshot, `get_page_text`. From 1.1.3 the sentence is at most 140 signs and names only what stands on the page.
