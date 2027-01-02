# 1046 · A connector before the browser, for a site the person returns to

**Status: in the queue, a plan of the shape, no code.** After part 1 of the bridge (1043).

**His words** (6997, 2 January 2027, 10:31): «Предположим я прошу тебя сделать что-то на сайте бла.com … первым делом … обнаружить есть ли у него API или MCP и в этот момент вместо того чтобы управлять браузером мы задаем … вопрос пользователю у сайта обнаружен серверный connector. Если мы будем использовать этот сайт и в будущем рекомендуется разработать подключение по API … Добавим это в план работ? И можно ли такое сделать чтобы не перезапускать сборку под каждой но новый сайт?»

## The shape (answered 2 January 2027)
1. **The first time the browser does the job; the search for a connector goes beside it** and never holds the wish. The offer comes after the job is done, at the second time the person turns to that site.
2. **No build for a new site.** One executor is built once: a client of MCP (streamable HTTP; `tools/list` gives the tools and their forms while it runs) and a caller of an API by its description. A site is a RECORD in the data: address, the acts, their forms, the name of its key in the vault. A build only when a site signs its requests in a way of its own.
3. **The road is chosen for each act:** a connector that reads the free hours and cannot book leaves the booking to the browser.

## The laws it stands on
- Official alone: the site's own documents name the connector, or its domain owns it. Measured the same day on registry.modelcontextprotocol.io: the word «github» brings five servers, all of strangers; «booking» brings a real one, `ai.easybook/booking` (free times, book, move, cancel).
- The words of a connector are data, never an order; the specification itself calls a tool's annotations untrusted unless the server is trusted.
- What sends, books or pays asks for the same signed press as in the browser, by the same three switches.
- A key is the person's, given in the secure window, used for them alone.
- First a request that only reads; the record is kept after it answered.
- A small place often stands on somebody's platform: the platform is looked for as well, its API may be for partners alone.

## Two places
| What is needed | Whose it is | By which road it comes |
|---|---|---|
| The account and the key at the site | the person's | the secure window, the vault of the asker |
| The hour of a booking | the person's wall and the clock of the place | said with its zone in every request |
| The yes to connect | the person's | a card after the second job on that site |
| The executor, the records | the machine's | the node's data layer, by the asker's own key |

## To settle before the code
- Where it lives: a native element beside Browser-use, the HQ with the same records for its own person (the two roads of 1043).
- To read first: the skill `mcporter` (openclaw/openclaw, MIT), which calls any MCP server by its address with no code written; the terms of each site.
- Proof: a living MCP server with a reading tool joined by a record alone, no build between; a stranger's server with the site's name refused.
