// 971-1: every agent session knows its own model and effort — the face and a matter's run, at home and behind a server's wall.
//   node scripts/run-model.test.mjs
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const { withRunModel, NAMES } = require('../lib/agent-kit/run-model.cjs')
const { KEEP_ENV } = require('../lib/agent-kit/walled-session.cjs')

// the resolved values of `agentArgs` go in; what the core's own environment carried never leaks into a session
const inherited = { PATH: '/bin', FRACTERA_RUN_MODEL: 'opus', FRACTERA_RUN_EFFORT: 'max' }
assert.deepEqual(withRunModel(inherited, 'haiku', 'medium'), { PATH: '/bin', FRACTERA_RUN_MODEL: 'haiku', FRACTERA_RUN_EFFORT: 'medium' })
assert.deepEqual(withRunModel(inherited, null, null), { PATH: '/bin' }, 'negative: an unresolved model or effort is left out, never the inherited one')
assert.deepEqual(withRunModel({ PATH: '/bin' }, 'sonnet', null), { PATH: '/bin', FRACTERA_RUN_MODEL: 'sonnet' })
assert.equal(inherited.FRACTERA_RUN_MODEL, 'opus', 'the given environment is not changed')
// a server: only the names of KEEP_ENV cross the wall into the element's own run
for (const k of NAMES) assert.ok(KEEP_ENV.includes(k), `${k} crosses the wall`)
// both launches of the bridge's master put them in: the face (spawnAgent) and a matter's run (matterLaunch)
const bridge = readFileSync(new URL('../app/[lang]/(architectLayer)/architect/kits/_agent-kit/core/server/bridge.cjs', import.meta.url), 'utf8')
const body = (name) => bridge.slice(bridge.indexOf(`function ${name}(`), bridge.indexOf('\n}\n', bridge.indexOf(`function ${name}(`)))
for (const fn of ['spawnAgent', 'matterLaunch']) assert.match(body(fn), /runModel\(\)\.withRunModel\(env,/, `${fn} gives its session the model and effort`)
console.log('===RUN_MODEL_OK=== a session gets its own model and effort, the inherited ones never leak, both cross the wall, both launches set them')
