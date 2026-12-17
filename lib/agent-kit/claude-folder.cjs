// WHERE CLAUDE CODE KEEPS A FOLDER'S CONVERSATIONS — ONE RULE OF THE NAME (node step 983-4).
// ✗ 2026-12-17, the bench of the builder: the rule lived in seven files, and five of them changed only «/», «\» and «:» — the conversation of the
// builder's copy (`<element>/.builder`, a dot) was never found, its second run died with «Session ID … is already in use», and on any node
// whose path holds a dot, an underscore, a space or a letter that is not Latin (`/Users/john.smith/…`, `C:\Users\Иван\…`) a cut conversation
// could not be continued and the window was never measured. Measured on Claude Code 2.1.351 (logs/983/probe-journal-dir.mjs): every sign that is
// not a Latin letter or a digit becomes «-»; a name longer than 200 signs is cut there and gets «-» and a hash of its own.
'use strict'
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')

const LONG = 200
/** The folder's name in Claude Code's `projects` (without the hash of a long one — `journalDir` finds it on the disk). */
const nameOf = (folder) => String(folder).replace(/[^a-zA-Z0-9]/g, '-').slice(0, LONG)

/**
 * The folder of the conversations of a working folder. `configDir` — an element's own Claude home (689), none — the node's `~/.claude`.
 * @param {string} folder @param {string | null} [configDir] @returns {string}
 */
function journalDir(folder, configDir = null) {
  const projects = path.join(configDir || path.join(os.homedir(), '.claude'), 'projects'), name = nameOf(folder)
  if (String(folder).length <= LONG) return path.join(projects, name)
  try { return path.join(projects, fs.readdirSync(projects).find((d) => d.startsWith(`${name}-`)) ?? name) } catch { return path.join(projects, name) }
}

module.exports = { nameOf, journalDir, LONG }
