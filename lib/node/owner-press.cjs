'use strict'
// THE OWNER'S SIGNED ENTRY INTO AN ELEMENT'S PAGE (core step 1012, part 1). A page that holds a switch only the person may move («Мой
// браузер») cannot trust a call from this computer: an agent's curl looks the same. In the Pult the press is signed by Telegram itself, so
// the core turns that press into an entry for ONE element: `<page>?press=<token>`, token = base64url(JSON) + '.' + base64url(Ed25519
// signature of the first part), JSON = { who: 'owner', do: 'enter', to, exp, nonce }. The element checks it with the public half
// (`GET /api/node/press-key`), takes a nonce once and keeps its own short cookie.
// 🔒 Signed only after the Pult's own check of the launch (`app/api/node/tg-app/route.ts`); no command and no other door signs. The private
// half is `data/node/press-key.pem`, for this computer's user only, never printed. An agent under that same user could read it: this stops
// a mistake, not an intent — the person hears of every turning on.
const crypto = require('node:crypto')
const fs = require('node:fs')
const path = require('node:path')

const TTL_MS = 60_000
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

/** An entry of the owner into element `to`, good for a minute. */
function enter(root, to, now = Date.now()) {
  const body = Buffer.from(JSON.stringify({ who: 'owner', do: 'enter', to, exp: now + TTL_MS, nonce: crypto.randomUUID() })).toString('base64url')
  return `${body}.${crypto.sign(null, Buffer.from(body), privateKey(root)).toString('base64url')}`
}

/** The page of «Браузер» with the owner's entry in it, or null: no such element here, or no address a phone can open. */
function browserPage(root, lang) {
  const id = require('../agent-kit/chrome-lock.cjs').keeper(root)
  const site = id ? require('./tg-menu.cjs').elementSite(root, id) : null
  return site ? `${site}/${lang === 'en' ? 'en' : 'ru'}/admin/browser/work?press=${enter(root, id)}` : null
}

module.exports = { TTL_MS, fileOf, publicKey, enter, browserPage }
