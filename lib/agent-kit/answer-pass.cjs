'use strict'
// AN ANSWER GOES INTO THE CONVERSATION THAT ASKED (node step 1001-4). fractera.ai, 2026-12-22, 21:53:32: a design pass of root asked the core;
// the main agent answered with the command of its skill, «Answer from the core to «…»», which names no pass. The bridge read it as work for
// the main pass: the answer waited behind the very session that had asked, and a quiet session is closed so that the waiting pass begins —
// an agent that ended its turn to wait for the answer would have been closed by it. Every wake passes one place (mount.cjs), so the node keeps
// here which pass asked and gives the answer that pass's word: the session that runs now, or, when none runs, the pass that asked. A task
// keeps its own word — it chooses its pass, an answer never does. In memory only: after a core restart an answer goes as before.
const { PASS_WORDS } = require('./modes.cjs')

const asked = new Map()
const live = (id) => globalThis.__web4TerminalSessions?.get(id) ?? null
const ANSWER = /^\s*(?:build process:\s*)?(?=answer from the core to «)/i
const QUESTION = /asks about the node's architecture: «/

/** The text of a wake as the agent gets it. @param {string} service whom it wakes @param {{ text?: string, from?: string }} [opts] @returns {string | undefined} */
function route(service, { text, from } = {}) {
  if (typeof text !== 'string') return text
  if (service === 'build') {
    if (from && QUESTION.test(text)) asked.set(from, live(from)?.pass ?? 'main')
    return text
  }
  const s = live(service)
  const word = PASS_WORDS[s ? s.pass ?? 'main' : asked.get(service) ?? 'main']
  return word && ANSWER.test(text) ? text.replace(ANSWER, `${word} `) : text
}

module.exports = { route }
