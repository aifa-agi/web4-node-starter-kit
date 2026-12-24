// WHAT AN ELEMENT'S GITHUB IS — MEASURED, ONE LINE (node steps 849-1, 849-4a). ✗ 2026-11-24, fractera.ai (the server's main agent):
// asked «какой доступ к репозиторию у элемента?», neither `npm run card` nor `npm run state` said a word of GitHub, while the core's door
// `GET /api/architect/items/<id>/github` knew the repository, the token, its expiry and the unpushed commit; the element's own documents
// still said «the GitHub part is cancelled» after Roma had saved a token on its page. The binding is measured at the git and the stored
// link, never remembered (`binding.cjs`). The token itself is never read here: only whether the element has its own.
'use strict'
const { existsSync, readFileSync } = require('node:fs')
const path = require('node:path')
const { spawnSync } = require('node:child_process')

/** The stored link (`data/services/<id>/github/state.json`) and the element's own git, in the shape of the door's `elementGithubState`. */
function measure(root, id, dir) {
  let st = {}
  try { st = JSON.parse(readFileSync(path.join(root, 'data', 'services', id, 'github', 'state.json'), 'utf8')) || {} } catch { /* no link */ }
  const git = (args) => {
    if (!dir) return null
    // behind the wall the folder belongs to fe-<id>: git refuses «dubious ownership» without safe.directory per call (811-6)
    const r = spawnSync('git', ['-c', `safe.directory=${dir}`, '-C', dir, ...args], { encoding: 'utf8', timeout: 5000, windowsHide: true })
    return r.status === 0 ? String(r.stdout).trim() : null
  }
  const ahead = st.lastCommit ? git(['rev-list', '--count', `${st.lastCommit}..HEAD`]) : null
  return {
    repo: st.repo ?? null,
    expires: st.expires ?? null,
    lastPushedAt: st.lastPushedAt ?? null,
    lastCommit: st.lastCommit ?? null,
    commit: git(['rev-parse', '--short', 'HEAD']),
    dirty: (git(['status', '--porcelain']) ?? '').split('\n').filter(Boolean).length,
    ownToken: existsSync(path.join(root, 'data', 'services', id, 'github', '.env')),
    ahead: ahead === null ? null : Number(ahead),
  }
}

/**
 * One line for people and agents — from the door's state (with `tokenSource`, tails) or from `measure`.
 * The stored date is the element's OWN token's as soon as it has one. ✗ 2026-12-24, «Рома 2»: its own token had ended in the night, the line
 * said «the node's shared token …, until 2026-12-24» and «the write right was checked» — of a key GitHub had long refused.
 */
function lineOf(g, now = Date.now()) {
  if (!g || !g.repo) return 'GitHub: not connected — no repository is linked on its page «Строительство → GitHub» (measured now).'
  const token = g.tokenSource === 'element' ? `its own token${g.tokenTail ? ` …${g.tokenTail}` : ''}`
    : g.tokenSource === 'node' ? `the node's shared token${g.activeTail ? ` …${g.activeTail}` : ''}`
      : g.tokenSource === null ? 'NO token now — a push cannot go'
        : g.ownToken && !(Date.parse(g.expires ?? '') < now) ? 'its own token' : "the node's shared token, if the node has one"
  const day = String(g.expires ?? '').slice(0, 10), own = Boolean(g.tokenTail || g.ownToken), end = Date.parse(g.expires ?? '')
  const ended = own && Number.isFinite(end) && end < now, instead = ended && g.tokenSource !== 'element'
  const until = !g.expires ? '' : instead ? `; its own token${g.tokenTail ? ` …${g.tokenTail}` : ''} ENDED ${day}` : ended ? `, ENDED ${day} — GitHub refuses it` : `, until ${day}`
  const right = instead ? "whether the shared one may write here was never checked: the person types a new key of this element in the secure form (npm run ask-person — skill act-with-the-person in the core, secret-form in an element)" : ended ? 'the person types a new key of this element in the secure form (npm run ask-person — skill act-with-the-person in the core, secret-form in an element)' : 'the write right was checked when it was connected'
  const pushed = g.lastPushedAt ? `last push ${String(g.lastPushedAt).slice(0, 16).replace('T', ' ')} UTC (${g.lastCommit ?? '?'})` : 'never pushed'
  const ahead = typeof g.ahead === 'number' ? (g.ahead ? `, ${g.ahead} commit(s) not pushed (HEAD ${g.commit ?? '?'})` : ', nothing waits to be pushed') : ''
  const dirty = g.dirty ? `, ${g.dirty} uncommitted file(s)` : ''
  return `GitHub: ${g.repo} · ${token}${until} · ${pushed}${ahead}${dirty} (measured now; ${right}).`
}

module.exports = { measure, lineOf }
