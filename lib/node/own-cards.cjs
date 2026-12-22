'use strict'
// WHICH CARDS AN ELEMENT'S OWN MINI APP SHOWS AND PRESSES (node step 993-11-5). Roma, 2026-12-22 (Telegram 3611): «сейчас у меня всплыл
// уведомление с предложением продолжить общение на новом аккаунте … живёт только в чате Telegram … в проектах, в чате проекта у нас тоже должны
// эти окна всплывать». Its own cards (`by` — the element, 893-9) and, new here, a question of Claude Code standing in ITS OWN terminal
// (`check: term:<element>`) that the node asked: on the node's login the account question is the architect's, its card is «by build» — so the
// element's Mini App never saw it while its agent stood silent. 🔒 The architect's alone: the element asks for it (`questions=1`) and presses
// its option (`architect: true`) only when the viewer of its signed ticket is the architect — an older element asks for nothing and hears
// nothing; 🔒 the node's accounts are never told to an element (821): their e-mails go masked, the press is by the option's number.
const asks = require('./person-asks.cjs')

const TERM = /^term:([a-z0-9][a-z0-9-]*?)(?:--[a-z0-9-]+)?$/
/** The element whose terminal a question's card stands for, or null. */
const terminalOf = (card) => TERM.exec(String(card?.check ?? ''))?.[1] ?? null
/** A question of this element's terminal that the node asked, not the element. */
const nodeQuestion = (card, element) => (card?.by ?? 'build') !== element && terminalOf(card) === element

/** The open questions of this element's terminal asked by the node. */
const questionsOf = (root, element) => asks.open(root).filter((a) => nodeQuestion(a, element))
/** May this element's Mini App do `act` on this card: anything on its own one; on the node's question — the architect's press of an option. */
const mayAct = (card, element, act, { architect = false } = {}) => Boolean(card) && (card.by === element || (act === 'option' && architect === true && nodeQuestion(card, element)))
/** The words of a question with every e-mail masked: «a711770343@gmail.com» → «a7…@gmail.com». */
const masked = (text) => String(text ?? '').replace(/([A-Za-z0-9._%+-]{2})[A-Za-z0-9._%+-]*@([A-Za-z0-9.-]+\.[A-Za-z]{2,})/g, '$1…@$2')

module.exports = { terminalOf, nodeQuestion, questionsOf, mayAct, masked }
