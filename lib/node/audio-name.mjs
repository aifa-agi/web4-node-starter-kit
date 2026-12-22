// THE NAME A RECORDING GOES TO OPENAI WITH (2026-12-22, found by «Личный Штаб» on Roma's iPhone: «Не удалось расшифровать запись»). OpenAI reads the
// format of a recording from its file's NAME: an iPhone records mp4, the recorder called every recording «speech.webm», and the same sound that
// is read as m4a was refused with 400. So the name follows what the bytes are — never what the sender called them; bytes nobody knows — the
// type the browser gave, then the name as it came. For the two doors that give a recording to the tool voice-input: the panel's and every Mini
// App's (`app/api/transcribe`), the card's window of the Pult (`person-ask-files.ts`).
const at = (b, i, s) => [...s].every((c, k) => b[i + k] === c.charCodeAt(0))
const EXT = [[/mp4|m4a|aac/, 'mp4'], [/webm/, 'webm'], [/ogg|opus/, 'ogg'], [/wav/, 'wav'], [/mpeg|mp3/, 'mp3'], [/flac/, 'flac']]

/** The extension by the first bytes of the file, or null. @param {Uint8Array} b */
export function kindOfBytes(b) {
  if (at(b, 4, 'ftyp')) return 'mp4'
  if (b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3) return 'webm'
  if (at(b, 0, 'OggS')) return 'ogg'
  if (at(b, 0, 'RIFF')) return 'wav'
  if (at(b, 0, 'fLaC')) return 'flac'
  if (at(b, 0, 'ID3') || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0)) return 'mp3'
  return null
}

/** @param {Blob & { name?: string }} audio @returns {Promise<string>} */
export async function audioName(audio) {
  const kind = kindOfBytes(new Uint8Array(await audio.slice(0, 16).arrayBuffer())) ?? EXT.find(([r]) => r.test(audio.type ?? ''))?.[1]
  return kind ? `speech.${kind}` : audio.name || 'speech.webm'
}

/** The same recording under its own name; what is not a file passes as it came — the tool says so itself. @param {unknown} audio */
export async function namedAudio(audio) {
  if (!(audio instanceof File) || audio.size === 0) return audio
  return new File([audio], await audioName(audio), { type: audio.type })
}

/** One line for the log when OpenAI refused a recording: what it was, never its sound. @param {unknown} audio @returns {Promise<string>} */
export async function audioFacts(audio) {
  if (!(audio instanceof File)) return 'not a file'
  const head = new Uint8Array(await audio.slice(0, 32).arrayBuffer())
  return `${kindOfBytes(head) ?? 'unknown'} by its bytes, said «${audio.type}», ${Math.round(audio.size / 1024)} KB, starts ${[...head.slice(0, 16)].map((x) => x.toString(16).padStart(2, '0')).join('')}`
}
