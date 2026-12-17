// WHAT THE NODE ITSELF WRITES INSIDE AN ELEMENT'S FOLDER — one list for everybody who asks «is this somebody's work?» (born in
// `element-code-state.ts`, 377 and 837-1; here since 983-2, because the builder's copy reads it outside TypeScript): the deployments
// board, the backup to GitHub, the builder's copy and its merge.
// 🔒 THE CONFIGS THAT CONFIG SENDS, `tsconfig.json` and `next-env.d.ts` (`next build` rewrites them), the install stamp and the agent's
// local settings are never an edit of the element — else every element would «wait for a deployment» for ever.
'use strict'

/** @type {RegExp[]} */
const NODE_WRITES = [/^DESIGN-CONFIG\//, /^APP-CONFIG\//, /^PLATFORM-CONFIG\//, /(^|\/)tsconfig\.json$/, /(^|\/)next-env\.d\.ts$/, /^\.install-stamp\.json$/, /^\.claude\/settings\.local\.json$/]

// 837-1: fields of the element's passport the NODE writes as working-process data, without a commit and without a build (the Telegram
// bots page, the Web4 switch, the calendar switch, payments, messenger settings — `writePassportField`, `element-web4.cjs`). A passport
// whose only difference from its last commit is in these fields waits for no deployment. ✗ measured on the server 2026-11-22: the
// Telegram bots page wrote `telegramBots` into Marketplace's passport, and the deployments board asked to rebuild the element.
const NODE_PASSPORT_FIELDS = new Set(['telegramBots', 'visibility', 'automation', 'payments', 'messengerSettings'])
const PASSPORT_PATHS = new Set(['OWN-SERVICE-PROPS/OWN-SERVICE-PROPS.json', 'OWN-SERVICE-PROPS.json'])

/**
 * Does the passport differ from its last commit ONLY in the node's own fields? `committed`/`now` — the two texts.
 * @param {string | null} committed @param {string | null} now @returns {boolean}
 */
function onlyNodePassportFields(committed, now) {
  if (committed === null || now === null) return false
  let a, b
  try { a = JSON.parse(committed); b = JSON.parse(now) } catch { return false }
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    if (NODE_PASSPORT_FIELDS.has(k)) continue
    if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) return false
  }
  return true
}

module.exports = { NODE_WRITES, NODE_PASSPORT_FIELDS, PASSPORT_PATHS, onlyNodePassportFields }
