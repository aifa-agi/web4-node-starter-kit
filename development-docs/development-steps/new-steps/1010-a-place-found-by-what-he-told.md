# 1010 — A place is found by what he once told, not only by the map

**Ordered:** Roma, 2026-12-22 22:51, Telegram 3851 (verbatim): «Скажи когда происходит поиск например эйфелева башня, делаешь ли ты поиск только по карте или в том числе по нашему глубокой памяти … хочу быть точно уверенным что поиск неограничен только картой а будет возвращать нормальным максимально человеческие ответы: вообще это на Тенерифе эйфелева башню нету этой же тебе не Париж зато однажды ты рассказывал о том что твой ребёнок качался на аттракционе который очень напоминает эйфелеву башню и было это в Санта-Крузе про». My answer the same evening: his places → what he told → the map. The order of the work told him in 4092: «Можно проще» → the core build → this.

**The goal, one sentence:** he types a few words where a place is asked, and what he once told about it answers him — in his own words, with the day and the place, one press away from the map.

| # | What he gets | Proof · negative | State |
|---|---|---|---|
| 1 | «Ты рассказывал» between his places and the map: his words, the day, the place; nothing on the map → «На карте «Тенерифе» такого нет. Зато ты однажды рассказывал:» | his own example on the bench with the live map · море ≠ мороз, a person's name is no place, another person's words are never shown | built, on the bench |
| 2 | Nothing by words either → a press asks his HQ in the chat: its agent answers by meaning (`projects find`, the deep memory) as a person would | not designed: after he has seen 1 | — |

**Measured 24 Dec (invented stories, `logs/1010/told-sets.mjs`: 22 stories, 36 questions, 16 strangers):**
- by the words with their endings: 22 of 24 questions that share a word with the story, none wrong, one stranger (gone when the map itself finds the place: `SURE`);
- by meaning (the node's vectors, MiniLM, one vector per message): single nouns are the weak spot — 2–3 of 12 at ≥ 0.4, 0.45, 0.5, with 3–9 wrong stories; ≥ 0.55 finds one. «ветклиника» → the volcano, «барахолка» → the whales. So no meaning in a field that answers while he types;
- the engine takes a place's name straight out of a story, inflected («в Санта-Крузе», «в Лоро Парке», «на Тейде»), 10–100 ms each: no model names the place.

**Decided, with the reason:** the deep memory's `recall` ends in a paid model call and knows only what was given to «запомни» — it belongs to a press (2), never to typing. The messages of the element's chats are the store of what he told (`lib/chat/store.mjs`); nothing is copied and no second index is kept.

**Boundaries:** what he told ME (the core's bot) is the core's diary and is not read by an element. With several people in one element each sees only his own words.
