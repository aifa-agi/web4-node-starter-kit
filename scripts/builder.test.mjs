// Node step 983 — the builder's tests at once, side by side (each works on scratch repositories of its own): the copy, the merge, the lane. One red — red.
import { spawn } from 'node:child_process'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const run = (file) => new Promise((resolve) => {
  const child = spawn(process.execPath, [join(HERE, file)], { stdio: ['ignore', 'pipe', 'pipe'] })
  let out = ''
  child.stdout.on('data', (d) => { out += d })
  child.stderr.on('data', (d) => { out += d })
  child.on('close', (code) => { console.log(code === 0 ? out.trim().split('\n').at(-1) : out); resolve(code ?? 1) })
})
const codes = await Promise.all(['builder-copy.test.mjs', 'builder-merge.test.mjs', 'build-lane.test.mjs'].map(run))
process.exit(codes.some(Boolean) ? 1 : 0)
