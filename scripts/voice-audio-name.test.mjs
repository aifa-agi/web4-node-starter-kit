// The name a recording goes to OpenAI with follows its bytes (2026-12-22; `node scripts/voice-audio-name.test.mjs`, part of prebuild).
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { audioFacts, audioName, kindOfBytes, namedAudio } from '../lib/node/audio-name.mjs'

const file = (head, name, type) => new File([new Uint8Array([...head, ...new Array(40).fill(0)])], name, { type })
const text = (s) => [...s].map((c) => c.charCodeAt(0))
const MP4 = [0, 0, 0, 28, ...text('ftypiso5')]
const WEBM = [0x1a, 0x45, 0xdf, 0xa3]

test('an iPhone\'s mp4 called «speech.webm» goes as mp4 — the refusal Roma met; a real webm stays webm', async () => {
  assert.equal(await audioName(file(MP4, 'speech.webm', 'audio/mp4')), 'speech.mp4')
  assert.equal(await audioName(file(WEBM, 'speech.webm', 'audio/webm;codecs=opus')), 'speech.webm')
})
test('the bytes win over a wrong type and a wrong name (negative: the type alone would lie)', async () => {
  assert.equal(await audioName(file(MP4, 'x.webm', 'audio/webm')), 'speech.mp4')
  assert.equal(await audioName(file(text('OggS'), 'voice.oga', '')), 'speech.ogg')
  assert.equal(await audioName(file(text('RIFF'), 'a.bin', '')), 'speech.wav')
  assert.equal(await audioName(file([0xff, 0xfb], 'a', '')), 'speech.mp3')
  assert.equal(await audioName(file(text('fLaC'), 'a', '')), 'speech.flac')
})
test('bytes nobody knows: the type the browser gave, then the name as it came', async () => {
  assert.equal(await audioName(file([1, 2, 3], 'speech.webm', 'audio/mp4')), 'speech.mp4')
  assert.equal(await audioName(file([1, 2, 3], 'note.oga', '')), 'note.oga')
  assert.equal(kindOfBytes(new Uint8Array([1, 2])), null, 'negative: too short — not guessed')
})
test('the recording itself is untouched; what is not a file passes; a refusal is told by what it was, never by its sound', async () => {
  const mp4 = file(MP4, 'speech.webm', 'audio/mp4'), n = await namedAudio(mp4)
  assert.deepEqual([n.name, n.type, n.size], ['speech.mp4', 'audio/mp4', mp4.size])
  assert.equal(await namedAudio(null), null)
  assert.equal(await namedAudio('text'), 'text')
  assert.match(await audioFacts(mp4), /^mp4 by its bytes, said «audio\/mp4», 0 KB, starts 0000001c66747970/)
})
