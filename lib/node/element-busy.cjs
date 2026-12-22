// AN ELEMENT SAYS «BUSY» (core step 996, the protocol between «Личный Штаб» and Geochron; Roma, 2026-12-22, Telegram 3680: a person orders a
// map area and it downloads for minutes). The load rule puts to sleep the elements that may sleep; a download in the middle looks to it like
// an idle server. The element writes `busy.json` into its OWN data folder (`data/services/<id>/`, SERVICE_DATA_DIR) — no door, no key, no
// timer of the node: `{ "at": "<ISO, written again at least once a minute>", "what": "<a few words>", "percent": 0…100 }` — and removes it at the end.
// 🔒 A mark older than FRESH_MS is nothing: a process that died in the middle never keeps itself awake. A broken file is nothing too.
// 🔒 It is a request, not a right: below 0.5 GB the node's life comes first — a busy element sleeps last and goes on after its wake.
'use strict'
const fs = require('node:fs')
const path = require('node:path')

const FRESH_MS = 3 * 60_000

/** The element's fresh mark `{ what, percent, at }`, or null. */
function busyOf(root, id, now = Date.now()) {
  let b
  try { b = JSON.parse(fs.readFileSync(path.join(root, 'data', 'services', id, 'busy.json'), 'utf8')) } catch { return null }
  const at = Date.parse(b?.at ?? '')
  if (!Number.isFinite(at) || now - at > FRESH_MS || at - now > FRESH_MS) return null
  const what = String(b.what ?? '').replace(/\s+/g, ' ').trim().slice(0, 80)
  const percent = Number.isFinite(b.percent) ? Math.max(0, Math.min(100, Math.round(b.percent))) : null
  return { what: what || 'busy', percent, at: new Date(at).toISOString() }
}

/** Who may be put to sleep, in this order: `loss` first, then the heaviest. A busy one is never proposed; in danger it goes last. */
function sleepOrder(elements, loss, { danger = false } = {}) {
  const free = elements.filter((e) => !e.busy).sort((a, b) => loss(a) - loss(b) || b.mb - a.mb)
  return danger ? [...free, ...elements.filter((e) => e.busy).sort((a, b) => loss(a) - loss(b) || b.mb - a.mb)] : free
}

module.exports = { busyOf, sleepOrder, FRESH_MS }
