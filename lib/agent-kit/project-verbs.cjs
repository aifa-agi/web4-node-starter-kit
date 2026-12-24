'use strict'
// THE WORDS OF AN ELEMENT'S `npm run projects` (core step 1011-1; Roma, 2026-12-24, Telegram 4177: the dictionary). From the custom template
// of 1011 an EVENT of a matter is made by `event`, a line of its history by `record`, an event is moved by `mark`; before it `event` wrote
// the history and `step` moved a step. The core's packs are read by elements of both kinds, so a pack holds `{record}` and `{mark}` and this
// file fills them by what the element has: `lib/projects/verbs.mjs` was born with the new words.
const fs = require('node:fs')
const path = require('node:path')

const NEW = { record: 'record', mark: 'mark' }
const OLD = { record: 'event', mark: 'step' }

/** The element's folder by its id, or null. */
function folderOf(root, element) {
  try {
    const reg = JSON.parse(fs.readFileSync(path.join(/* turbopackIgnore: true */ root, 'WEB4-ITEMS-REGISTRY', 'web4-items.json'), 'utf8'))
    const e = (reg.services || []).find((s) => s && s.id === element)
    return e ? require('../web4-items/paths.cjs').itemDirAt(root, e.id, e.kind) : null
  } catch { return null }
}

/** The two words this element understands without a hint. An unknown element — the old ones: every version knows them.
 *  @param {string | null} element @param {{ root?: string, dir?: string | null }} [o] */
function verbsOf(element, { root = process.cwd(), dir } = {}) {
  const at = dir === undefined ? folderOf(root, element) : dir
  try { return at && fs.existsSync(path.join(/* turbopackIgnore: true */ at, 'lib', 'projects', 'verbs.mjs')) ? NEW : OLD } catch { return OLD }
}

/** A pack with its words filled. */
const fill = (text, verbs) => text.replaceAll('{record}', verbs.record).replaceAll('{mark}', verbs.mark)

module.exports = { verbsOf, fill, NEW, OLD }
