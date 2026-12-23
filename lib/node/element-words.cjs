// AN ELEMENT'S WORDS FOR THE ARCHITECT ARE KEPT BY CODE, NOT CARRIED BY A MODEL (core step 1002). Roma, 2026-12-22, Telegram 3855: «внеси
// изменения в свою архитектуру чтобы вот такие огромные уведомления как выше не прилетали». Before it an element said `npm run tell-core`, the
// line woke the main agent and the main agent sent the words whole into the person's chat. Now the wake door gives them here: they become a
// quiet notice (`notices.cjs`) the person reads in the Pult — «Элементы пишут» —, Telegram hears of them by one line for all the elements
// (`notice-digest.cjs`), and the main agent gets them to judge, never to send on. The main agent sleeps — nobody is woken and nobody is asked:
// `npm run person` of its next session says how many came, `npm run words` prints them. No model.
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const notices = require('./notices.cjs')
const { head } = require('../agent-kit/node-line.cjs')

// the template's `scripts/ask-core.mjs --tell`, the same sentence since step 636; an element's key turns the marks before it into [ ]
// (`lib/node/caller.ts` markedFrom), so the sentence is looked for anywhere in the text
const SAYS = /Element \S+ tells the architect: «([\s\S]*)»\. Pass these words to the architect/
const heardFile = (root) => path.join(root, 'data', 'node', 'words-heard.json')

/** The words an element tells the architect, or null: a question to the core, a need, a task is none of them. */
const wordsOf = (text) => SAYS.exec(String(text ?? ''))?.[1]?.trim() || null

/** Keep the words and give the main agent its own line about them. `from` — the element the door knows, never the one the text names;
 *  `running` — the main agent's session runs now. Not words, or no element → null: the door goes on as before.
 * @param {string} root @param {{ from?: string | null, who?: string | null, text?: string, running?: boolean }} o
 * @returns {{ id: string, line: string } | null} */
function take(root, { from = null, who = null, text = '', running = false }) {
  const words = typeof from === 'string' && /^[a-z][a-z0-9-]{0,39}$/.test(from) && from !== 'build' ? wordsOf(text) : null
  const kept = words ? notices.add(root, { kind: 'words', from, who, text: words, away: running !== true }) : null
  if (!kept) return null
  return { id: kept.id, line: `Working process: ${head('tell-core', from)}Element ${from} tells the architect: «${words}». The node keeps these words in the Pult and tells the person of them by one short line: never send them on (skill answer-element). Needs the person's decision — a card in your own words; a defect, a need or an act of the core — your work, and the element hears what came of it; else nothing.` }
}

/** What the Pult's home shows of the unread quiet notices — how many, from how many elements, three names, the newest moment; null — none.
 * @param {string} root @param {(id: string, who: string | null) => string} [nameOf] */
function glance(root, nameOf = (id, who) => who ?? id) {
  const list = notices.quietOpen(root)
  if (!list.length) return null
  const names = new Map()
  for (const n of list) if (!names.has(n.from)) names.set(n.from, nameOf(n.from, n.who))
  return { n: list.length, els: names.size, names: [...names.values()].slice(0, 3), at: list[0].at }
}

/** Words that came while the main agent slept and that it has not read yet, the oldest first.
 * @param {string} root @returns {Array<{ id: string, at: string, from: string, who: string | null, text: string }>} */
function unheard(root) {
  let upto = ''
  try { upto = String(JSON.parse(fs.readFileSync(heardFile(root), 'utf8')).upto ?? '') } catch { /* never read */ }
  return notices.read(root).filter((n) => n.kind === 'words' && n.away === true && n.at > upto)
}

/** The main agent has read them (`npm run words`): a file of its own — the notices are written by the core's process alone. */
function heard(root, upto) {
  fs.mkdirSync(path.dirname(heardFile(root)), { recursive: true })
  fs.writeFileSync(heardFile(root), `${JSON.stringify({ upto })}\n`)
}

module.exports = { wordsOf, take, glance, unheard, heard }
