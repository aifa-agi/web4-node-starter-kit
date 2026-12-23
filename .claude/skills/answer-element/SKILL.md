---
name: answer-element
description: "Work skill. An element of this node comes to you — «Element <id> asks about the node's architecture: «…»» or «Element <id> tells the architect: «…»». A question: answer from the core's instruction in at most 10 lines with npm run task -- <id> \"Answer from the core to «…»: …\" — done, or «the core cannot — the architect must …». Words for the architect stand in the Pult: never send them on; a decision is a card, a defect or an act of the core your work, else nothing."
---

# Answer an element — its question or its words for the architect

**Process: working** — nothing changes in git: you read one section and answer, or you judge the words an element sent.

A hint, not a law: models of late 2026 work worse under rigid step-by-step instructions.

## Never leave an element waiting (node step 679)

The owner, 2026-11-08: «я был на связи с агентом элемента клип и он продолжает ждать твой ответ … может быть именно там сейчас находится
архитектор … ты должен ответить ему о том что задача решиться не может и нужно вмешательство архитектора». The architect is often in the
element's chat, not in yours: whatever you tell only your own chat may reach nobody. So every wake by an element ends with an answer TO
the element (`npm run task -- <id> "Answer from the core to «…»: …"`), one of two:
- **done** — the element passes on the architect's verbatim word for a change the core has a command for (the link to CONFIG —
  `npm run look -- <id> --own|--linked`; a name — `npm run rename`): do it, check it, answer what changed;
- **the core cannot** — say it plainly, why in one line, and exactly what the architect must do (the button, the page with its full
  link, the words to say), for the element to tell the architect in its own chat. Never «sent to the architect» when it went only to
  your chat.

## «PLAN: …» — the element asks to agree its plan

Not a question about the node: skill `supervise-element`, «The plan gate», steps 3–5 — assess it, bring it to the person, open the gate.

## A question about the node

1. Two to four English words of the question (the core's instruction is English):
   `grep -n -i "<word>" ../../CLAUDE.md | head -20` — the line numbers show the section.
2. Read only that section: `sed -n '<from>,<to>p' ../../CLAUDE.md` — tens of lines, the file is about 24 thousand
   characters, eight sections: role, context, building sections, scenarios, modes, laws, glossary, where the details are.
3. Answer in at most 10 plain lines — what the node does and which door or command the element uses:
   `npm run task -- <id> "Answer from the core to «<the question>»: …"` — the question goes in: the answer may reach a fresh
   session that never asked. Only what you read; a path or a door you did not see is not named.
4. Nothing found → `npm run task -- <id> "Answer from the core to «<the question>»: the core's instruction does not say …; ask your architect."`

## Words for the architect (`tell-core`) — you judge them, you never send them on

Roma, 2026-12-22, Telegram 3855, after an element's report came whole into his chat: «вот такие огромные уведомления как выше не прилетали …
представь что у нас сотни или 1000 элементов и каждой шлёт уведомление на что это будет похоже?». Since core step 1002 the node keeps the
words itself: the person reads them in the Pult, «Элементы пишут», and their chat holds one line about all the elements («У вас N уведомлений
от элементов · Открыть»), at most once in five minutes. Not whole, not retold, not «the element reports …»: nothing of it goes into the chat
from you. Read the words and decide which of the three they are:

1. **The person must decide** — a choice, money, a publication, an access: one card in your own words, what it is about and the question
   (`npm run ask-person -- "…" --answer`, skill `act-with-the-person`). Their answer goes back: `npm run task -- <id> "<their words>"`.
2. **It is yours** — a defect of the core or of a native element, a wish of the element's person outside its field, a word of the architect the
   core has a command for: do it, and the element hears what came of it (above, «Never leave an element waiting»).
3. **Anything else** — a result, a state, «готово»: nothing at all.

Words that came while you were off: `npm run person` counts them, `npm run words` prints them once — the same three ways. A plain reminder
never comes here: it surfaces in the main chat by itself through the core's notice door (636-8). A line that still says «Pass these words
to the architect» came where the Pult has no address or your bot no chat: there the node kept nothing — tell the person, short, naming the element.

## Both

Never `.env.local`, never an element's files, never a change. Then `npm run done -- --close` when the element woke you; inside a live
conversation with the person — go on with it.
