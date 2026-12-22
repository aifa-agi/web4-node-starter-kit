// THE ELEMENT'S JOURNAL SAYS WHETHER A TASK WAS TAKEN (node steps 850-1, 850-2, 851-1). The bridge used to call a task «started» when
// any file of the element's conversation changed after the paste. ✗ 2026-11-24, fractera.ai (the server's main agent, Telegram 1288): the
// marketplace's journal moved because its running turn and the person's channel messages were written into it — the node logged «работа
// началась» while the three pasted tasks stood unsent and Roma's two Telegram messages stayed `enqueue` with no `dequeue` for 40 minutes.
// And behind the wall (a server) the journal is 0700 of `fe-<id>`: the core could not list it and called a live task «not started».
// Now the journal's CONTENT decides, read as the element where it is walled:
//   took    — a prompt of a person or of the node (a user entry with text, never a tool result) was written after the paste, or a message was
//             handed to the turn that runs (an attachment `queued_command`);
//   waiting — a message was put into the session's queue (`queue-operation: enqueue`) and never taken out — the session holds it;
//   not     — nothing of the kind after the paste;
//   unknown — the journal could not be read; never a reason to say «not started».
'use strict'

/**
 * Self-contained on purpose: its source runs as `node -e` AS the walled element, which reads nothing of the core (`inlineCode`).
 * @param {string} dir the element's Claude project folder of this session's cwd
 * @param {number} at the paste's time, ms
 * @returns {{ state: 'took'|'waiting'|'not'|'unknown', tookAt: number|null, waiting: { since: number, count: number }|null, files: number, why?: string }}
 */
function scan(dir, at) {
  const fs = require('fs')
  const path = require('path')
  const res = { state: 'not', tookAt: null, waiting: null, files: 0 }
  let names
  try { names = fs.readdirSync(dir) } catch (e) { return Object.assign(res, { state: e && e.code === 'ENOENT' ? 'not' : 'unknown', why: (e && e.code) || 'unreadable' }) }
  // 981-6 (✗ 2026-12-16 13:45: «kub97: работа началась» — the only new record was `/login`, two pasted tasks never ran): a command typed in
  // the terminal and its output are no prompt; a skill's command still counts by the prompt it expands to, a record of its own
  const isWords = (x) => { const t = String(x || '').trim(); return t.length > 0 && !/^<(local-command-|command-(name|message|args)>)/.test(t) }
  const isPrompt = (j) => {
    const c = j && j.message && j.message.content
    if (typeof c === 'string') return isWords(c)
    return Array.isArray(c) && c.some((b) => b && b.type === 'text' && isWords(b.text))
  }
  for (const n of names) {
    if (!n.endsWith('.jsonl')) continue
    const p = path.join(dir, n)
    let st
    try { st = fs.statSync(p) } catch (e) { continue }
    if (st.mtimeMs < at - 1000) continue
    res.files++
    let text
    try {
      // ✗ 2026-12-22 14:22, s1f03: the task was pasted at 14:19:15 and taken, but its agent read six pictures in those three minutes — the last
      // 4 MB of the journal began after the paste, and a working element was called «not started». The window grows until it reaches the paste.
      const fd = fs.openSync(p, 'r')
      try {
        for (let len = Math.min(st.size, 4 * 1024 * 1024); ; len = Math.min(st.size, len * 4)) {
          const buf = Buffer.alloc(len)
          fs.readSync(fd, buf, 0, len, st.size - len)
          text = buf.toString('utf8')
          if (len >= st.size || len >= 128 * 1024 * 1024) break
          const first = /"timestamp":"([^"]+)"/.exec(text.slice(text.indexOf('\n') + 1))
          if (first && Date.parse(first[1]) < at) break
        }
      } finally { fs.closeSync(fd) }
    } catch (e) { return Object.assign(res, { state: 'unknown', why: (e && e.code) || 'unreadable' }) }
    let pending = 0
    let since = null
    for (const line of text.split('\n')) {
      if (line.charCodeAt(0) !== 123) continue
      let j
      try { j = JSON.parse(line) } catch (e) { continue }
      const t = Date.parse(j.timestamp || '')
      if (!(t >= at - 1000)) continue
      if (j.type === 'queue-operation') {
        if (j.operation === 'enqueue') { if (!pending) since = t; pending++ }
        else if (j.operation === 'dequeue' || j.operation === 'remove') { pending = Math.max(0, pending - 1); if (!pending) since = null }
      } else if (j.type === 'attachment' && j.attachment && j.attachment.type === 'queued_command') {
        // Claude Code hands a message that came mid-turn to the running turn as this attachment, never as a prompt of its own (✗ 2026-12-22 14:31,
        // s1f03: its role was read at 14:28 and the node said «not started»)
        // The end of a background job of its own travels the same way (`<task-notification>`): that is no word of anybody.
        const said = j.attachment.prompt
        if (!/^\s*<task-notification>/.test(typeof said === 'string' ? said : '') && isPrompt({ message: { content: typeof said === 'string' ? said : Array.isArray(said) ? said : '' } }) && (res.tookAt === null || t < res.tookAt)) res.tookAt = t
      } else if (j.type === 'user' && isPrompt(j)) {
        if (res.tookAt === null || t < res.tookAt) res.tookAt = t
      }
    }
    if (pending && (!res.waiting || since < res.waiting.since)) res.waiting = { since, count: pending }
  }
  if (res.tookAt !== null) res.state = 'took'
  else if (res.waiting) res.state = 'waiting'
  return res
}

/** The same scan as one `node -e` program: `node -e <code> <dir> <at>` prints its JSON. */
function inlineCode() {
  return `process.stdout.write(JSON.stringify((${scan.toString()})(process.argv[1], Number(process.argv[2]))))`
}

module.exports = { scan, inlineCode }
