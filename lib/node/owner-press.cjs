'use strict'
// THE OWNER'S SIGNED ENTRY INTO AN ELEMENT'S PAGE (core step 1012, part 1). A page that holds a switch only the person may move («Мой
// браузер») cannot trust a call from this computer: an agent's curl looks the same. In the Pult the press is signed by Telegram itself, so
// the core turns that press into an entry for ONE element: `<page>?press=<token>`, token = base64url(JSON) + '.' + base64url(Ed25519
// signature of the first part), JSON = { who: 'owner', do: 'enter', to, exp, nonce }. The element checks it with the public half
// (`GET /api/node/press-key`), takes a nonce once and keeps its own short cookie.
// A PRESS (1012-2; Roma, 2026-12-25, Telegram 4664, 4667: the switch stands inside the Personal HQ, nothing opens outside Telegram): the HQ's
// Mini App hands over its launch data, `pressFrom` checks it with THAT element's bot and that the person is the owner of the node, and signs one
// press, `do: 'press'`, `via` — the element it came through. «Браузер» takes it in the header `X-Owner-Press`, once.
// 1043-S: a press may name its act, `what` = sha256 (hex) of the act's words («chrome/show send <show>»): the element that takes the press
// compares it, so a press made for one act opens no other. A `what` of another form is refused, never dropped.
// 🔒 Signed only after a check of the launch: the Pult's (`app/api/node/tg-app/route.ts`) or `pressFrom` (`app/api/node/press/route.ts`); no
// command signs. The private
// half is `data/node/press-key.pem`, for this computer's user only, never printed. An agent under that same user could read it: this stops
// a mistake, not an intent — the person hears of every turning on.
const crypto = require('node:crypto')
const fs = require('node:fs')
const path = require('node:path')

const TTL_MS = 60_000
const LAUNCH_S = 24 * 3600 // as long as the Mini App's own ticket lives
const fileOf = (root) => path.join(root, 'data', 'node', 'press-key.pem')

function privateKey(root) {
  const file = fileOf(root)
  if (!fs.existsSync(file)) {
    fs.mkdirSync(path.dirname(file), { recursive: true })
    const pem = crypto.generateKeyPairSync('ed25519').privateKey.export({ type: 'pkcs8', format: 'pem' })
    try { fs.writeFileSync(file, pem, { mode: 0o600, flag: 'wx' }) } catch (e) { if (e.code !== 'EEXIST') throw e }
  }
  return crypto.createPrivateKey(fs.readFileSync(file, 'utf8'))
}

/** The public half, base64 of its SPKI DER. */
const publicKey = (root) => crypto.createPublicKey(privateKey(root)).export({ type: 'spki', format: 'der' }).toString('base64')

function signed(root, said, now) {
  const body = Buffer.from(JSON.stringify({ who: 'owner', ...said, exp: now + TTL_MS, nonce: crypto.randomUUID() })).toString('base64url')
  return `${body}.${crypto.sign(null, Buffer.from(body), privateKey(root)).toString('base64url')}`
}

/** An entry of the owner into element `to`, good for a minute. */
const enter = (root, to, now = Date.now()) => signed(root, { do: 'enter', to }, now)

/** One press of the owner from the Mini App of element `via`: `{ ok, token }`, or why not. Only the Personal HQ may ask; the person is one of
 * the HQ's bot AND of the node's own bot — somebody invited to the HQ alone never moves the owner's switch.
 * @param {string} root @param {string | null} via @param {string} initData @param {number} [now] @param {unknown} [what] */
function pressFrom(root, via, initData, now = Date.now(), what = undefined) {
  const no = (reason, status) => ({ ok: false, reason, status })
  if (what !== undefined && !(typeof what === 'string' && /^[0-9a-f]{64}$/.test(what))) return no('bad-what', 400)
  if (!via || require('./hq.cjs').read(root)?.id !== via) return no('not-hq', 403)
  const to = require('../agent-kit/chrome-lock.cjs').keeper(root)
  if (!to) return no('no-browser', 404)
  const asks = require('./person-asks-telegram.cjs')
  const bot = asks.bot(root, via), main = asks.bot(root, 'build')
  if (!bot || !main) return no('no-bot', 409)
  const said = require('./telegram-webapp.cjs').check(initData, bot.token, { allow: bot.chats, maxAgeS: LAUNCH_S, now })
  if (!said.ok) return no(said.reason, 401)
  if (!main.chats.includes(said.user)) return no('not-owner', 403)
  return { ok: true, token: signed(root, { do: 'press', to, via, ...(what ? { what } : {}) }, now) }
}

/** The page of «Браузер» with the owner's entry in it, or null: no such element here, or no address a phone can open. */
function browserPage(root, lang) {
  const id = require('../agent-kit/chrome-lock.cjs').keeper(root)
  const site = id ? require('./tg-menu.cjs').elementSite(root, id) : null
  return site ? `${site}/${lang === 'en' ? 'en' : 'ru'}/admin/browser/work?press=${enter(root, id)}` : null
}

module.exports = { TTL_MS, LAUNCH_S, fileOf, publicKey, enter, pressFrom, browserPage }
