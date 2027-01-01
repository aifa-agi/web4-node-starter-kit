// THE NUMBER OF A PERSONAL HQ (core step 1043). Roma, 2026-12-31, Telegram 6603: «Личный Штаб 00 это будет тот Личный Штаб … который должен
// всегда работать без каких-либо исключений только на те же подписках что и ядро. А вот каждый следующая Личный Штаб получает свою
// собственную подписку».
//
// Two digits in the registry entry, `hq`, given once at birth (`npm run create -- --hq`):
//   00       — the node's first HQ: the core's subscription;
//   01 … 99  — every further HQ: a subscription of its own, never the core's (`claude-account.cjs` asks here).
// An HQ born before this step has no field: the one the node's record names (`data/main-agent/hq.json`, `npm run hq`) is 00.
// 🔒 A new number is above the highest one the registry holds now; the number of a deleted HQ may come back only when it was the last.
// No dependencies: the node's scripts, the kit bridges and the core's server read it (static requires only, 837-0f).
'use strict'

const fs = require('node:fs')
const path = require('node:path')

const NUMBER = /^\d{2}$/
const FIRST = '00'

const readJson = (f) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')) } catch { return null } }
const registryOf = (root) => readJson(path.join(root, 'WEB4-ITEMS-REGISTRY', 'web4-items.json')) ?? { services: [] }
const recordOf = (root) => { const id = readJson(path.join(root, 'data', 'main-agent', 'hq.json'))?.id; return typeof id === 'string' ? id : null }

/** The number of element `id`: `'00'` … `'99'`, or null when it is not an HQ the node knows as one. */
function numberOf(root, id, registry = registryOf(root)) {
  const s = (registry.services ?? []).find((x) => x && x.id === id)
  if (!s) return null
  if (NUMBER.test(s.hq)) return s.hq
  if (recordOf(root) !== id) return null
  // the record names 00 only while no entry holds that number itself
  return registry.services.some((x) => x && x.hq === FIRST) ? null : FIRST
}

/** The id of the node's first HQ, number 00, or null: one look at the registry and the record, for a menu of a thousand elements. */
function firstHq(root, registry = registryOf(root)) {
  const named = (registry.services ?? []).find((s) => s && s.hq === FIRST)
  if (named) return named.id
  const id = recordOf(root)
  return id && numberOf(root, id, registry) === FIRST ? id : null
}

/** The number of the next HQ born here, or null when all hundred are given. */
function nextNumber(root, registry = registryOf(root)) {
  const taken = (registry.services ?? []).map((s) => s && numberOf(root, s.id, registry)).filter(Boolean).map(Number)
  const n = taken.length ? Math.max(...taken) + 1 : 0
  return n > 99 ? null : String(n).padStart(2, '0')
}

/** A further HQ (01 …): it runs on its own subscription alone. */
const ownByNumber = (root, id, registry) => { const n = numberOf(root, id, registry); return n !== null && n !== FIRST }

/** The name people see: the number stands at its end, once. */
const nameWith = (name, number) => { const n = String(name ?? '').replace(/\s+/g, ' ').trim(); return n.endsWith(` ${number}`) ? n : `${n} ${number}`.trim() }

module.exports = { FIRST, NUMBER, numberOf, firstHq, nextNumber, ownByNumber, nameWith }
