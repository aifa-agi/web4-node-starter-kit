// THE THREE PACKS OF THE GROUPS OF THE MAIL (core step 1045): `mail-rule-groups`, the person's words about which letters go together, understood as a rule that leads to groups or to a matter; `mail-command`, one phrase about the
// groups and the switches, turned into one command; `mail-groups`, the groups found in the senders of 200 letters. Here stand the very words each is given (built as the mail builds them, from `packs-for-the-core.md` of its data folder)
// and what is wanted of an answer. The bench: `node scripts/engine-bench.mjs <pack> [--only <id>]`. Everything in the cases is made up.
// 🔒 `mail-rule` is the older form, for the mail that is replaced: it goes away with that mail.
const LANGUAGE = { ru: 'Russian', es: 'Spanish', en: 'English' }
const has = (re, t) => new RegExp(re, 'i').test(String(t ?? ''))
const low = (s) => String(s ?? '').trim().toLowerCase().replaceAll('ё', 'е')
const same = (a, b) => [...(a ?? [])].sort().join() === [...(b ?? [])].sort().join()
const full = (v) => Boolean(Array.isArray(v) ? v.length : typeof v === 'string' ? v.trim() : v)
/** Words in the language that was asked: Cyrillic for Russian alone. Names and quoted words are theirs, so only the whole absence of Russian is a fault there. */
const wrongLanguage = (t, lang, names = []) => (lang === 'ru' ? !/[а-яё]/i.test(t) : /[а-яё]/i.test(names.reduce((x, n) => x.replaceAll(n, ''), t.replace(/[«"“].*?[»"”]/g, ''))))

const ruleWords = (x) => `name «${x.name}»; letters «${x.letters}»; text «${x.text}»${x.groups?.length ? `; groups ${x.groups.join(', ')}` : ''}${x.newGroup ? `; new group «${x.newGroup}»${x.color ? `, ${x.color}` : ''}` : ''}${x.matter ? `; matter ${x.matter}` : ''}`
export function ruleGroupsOf(c, b) {
  const at = (id) => c.of.indexOf(id) + 1, matters = c.matters ?? []
  return [`Today: ${b.now}`, `Answer in: ${LANGUAGE[c.lang ?? 'ru']}`, `Groups: ${(c.groups ?? b.groups).join('; ')}`, ...(matters.length ? [`Matters ${matters.length}:`, ...matters.map((m, i) => `m${i + 1}=${m}`)] : []),
    ...(c.before ? [`Stood before: ${ruleWords(c.before)}; fits ${c.had.map(at).join(', ') || 'none'}`] : []), c.kept ? `Kept rule: ${ruleWords(c.kept)}` : `They say: ${c.say}`, `Letters ${c.of.length}:`,
    ...c.of.map((id, i) => { const l = b.letters[id]; return `[${i + 1}] | ${l.who} | ${l.from} | ${l.at} | ${l.topic} | ${l.line}` }), '=== END ==='].join('\n')
}
/** A letter too many is as wrong as one too few; a group nobody named is a choice made for the person. `may` — a letter honest people would argue about. */
export function gradeRuleGroups(w, d, c) {
  const f = [], ids = (d.fits ?? []).map((n) => c.of[n - 1] ?? `#${n}`), said = `${d.name} ${d.letters} ${d.text}`
  if (w.unclear) {
    if (!full(d.unclear)) f.push('asks nothing')
    for (const k of ['name', 'letters', 'text', 'groups', 'newGroup', 'color', 'matter', 'people', 'fits']) if (full(d[k])) f.push(`beside the question: ${k} ${d[k]}`)
    for (const re of w.unclear) if (!has(re, d.unclear)) f.push(`does not ask ${re}: ${d.unclear}`)
    return f
  }
  const lost = w.fits.filter((x) => !ids.includes(x)), stray = ids.filter((x) => !w.fits.includes(x) && !(w.may ?? []).includes(x))
  if (lost.length || stray.length || new Set(ids).size !== ids.length) f.push(`fits ${ids}`)
  if (!same(d.groups, w.groups)) f.push(`groups ${d.groups}`)
  if (low(d.newGroup) !== low(w.newGroup)) f.push(`newGroup ${d.newGroup}`)
  if (!(w.color ?? ['']).includes(d.color)) f.push(`color ${d.color}`)
  if (d.matter !== (w.matter ?? '')) f.push(`matter ${d.matter}`)
  if (full(d.unclear)) f.push(`asks: ${d.unclear}`)
  if (c.kept) return f
  if (w.people !== undefined && d.people !== w.people) f.push(`people ${d.people}`)
  for (const k of ['name', 'letters', 'text']) if (!full(d[k])) f.push(`no ${k}`)
  for (const re of w.says ?? []) if (!has(re, said)) f.push(`does not say ${re}`)
  for (const re of w.silent ?? []) if (has(re, d.text)) f.push(`text says ${re}: ${d.text}`)
  if (wrongLanguage(d.text, c.lang ?? 'ru')) f.push(`another language: ${d.text}`)
  return f
}

export const commandOf = (c, b) => [`Answer in: ${LANGUAGE[c.lang ?? 'ru']}`, `Groups: ${(c.groups ?? b.groups).join('; ')}`, `Rules: ${(c.rules ?? b.rules).join('; ')}`, `Switches: ${c.switches ?? b.switches}`,
  ...(c.open === undefined ? [] : [`Letter open: yes, in ${c.open || 'none'}`]), `They say: ${c.say}`].join('\n')
/** Every field that the command does not need must be empty: code does what stands in it. `want` names the filled ones; a list of names means any of them. */
/** The names of the groups on the line: a group called «Счета» keeps its name inside a Spanish answer. */
const GROUP_NAMES = (c, b) => (c.groups ?? b?.groups ?? []).map((g) => g.replace(/^\S+?=/, '').replace(/ \([a-z]+\)$/, ''))
export function gradeCommand(w, d, c, b) {
  const f = [], any = (v) => (Array.isArray(v) ? v : [v]).map(low)
  if (d.do !== w.do) return [`do ${d.do}${d.id ? ` ${d.id}` : ''}${d.question ? `: ${d.question}` : ''}`]
  for (const k of ['id', 'color', 'key', 'at']) if (d[k] !== (w[k] ?? '')) f.push(`${k} ${d[k]}`)
  if (!any(w.name ?? '').includes(low(d.name))) f.push(`name ${d.name}`)
  if (!same(d.ids, w.ids)) f.push(`ids ${d.ids}`)
  if (d.on !== (w.on ?? false)) f.push(`on ${d.on}`)
  if (w.do === 'ask' ? !full(d.question) : full(d.question)) f.push(`question «${d.question}»`)
  for (const re of w.asks ?? []) if (!has(re, d.question)) f.push(`does not ask ${re}: ${d.question}`)
  if (!full(d.said)) f.push('said nothing')
  if (wrongLanguage(`${d.question || d.said}`, c.lang ?? 'ru', GROUP_NAMES(c, b))) f.push(`another language: ${d.question || d.said}`)
  return f
}

export const groupsOf = (c) => [`Answer in: ${LANGUAGE[c.lang ?? 'ru']}`, `Groups there: ${c.there.join('; ')}`, `At most ${c.most ?? 10} new`, `Folders without a rule: ${c.folders?.length ? c.folders.map((x, i) => `f${i + 1}=${x}`).join('; ') : 'none'}`,
  `Senders ${c.senders.length}:`, ...c.senders.map(([n, who, from, folder, topics], i) => `[${i + 1}] | ${n} | ${who} | ${from} | ${folder || '-'} | ${topics}`), '=== END ==='].join('\n')
/** `want.groups`: each by the senders it must hold, its name when it is there already, its folder; `may` — groups and senders that may be and need not. The laws hold for every answer: five letters, one place for a sender, no name of a stranger. */
export function gradeGroups(w, d, c) {
  const f = [], got = d.groups ?? [], there = c.there.map(low), placed = got.flatMap((g) => g.senders), letters = (g) => g.senders.reduce((n, i) => n + (c.senders[i - 1]?.[0] ?? 0), 0)
  if (new Set(placed).size !== placed.length) f.push(`a sender twice: ${placed}`)
  if (placed.some((n) => !(n >= 1 && n <= c.senders.length))) f.push(`a sender from nowhere: ${placed}`)
  const fresh = got.filter((g) => !there.includes(low(g.name)))
  if (fresh.length > (c.most ?? 10)) f.push(`${fresh.length} new groups`)
  for (const g of fresh) if (!g.folder && letters(g) < 5) f.push(`«${g.name}» has ${letters(g)} letters`)
  for (const g of got) {
    if (!full(g.name) || !full(g.words)) f.push(`no words: ${JSON.stringify(g)}`)
    if (!g.senders.length) f.push(`«${g.name}» is empty`)
    if (g.folder && !(c.folders ?? []).some((_, i) => g.folder === `f${i + 1}`)) f.push(`a folder from nowhere: ${g.folder}`)
    if (wrongLanguage(g.words, c.lang ?? 'ru')) f.push(`another language: ${g.words}`)
  }
  const left = [...got]
  for (const x of w.groups) {
    const i = left.findIndex((g) => x.senders.every((n) => g.senders.includes(n)) && g.senders.every((n) => x.senders.includes(n) || (x.may ?? []).includes(n)))
    if (i < 0) { f.push(`no group of ${x.senders}`); continue }
    const [g] = left.splice(i, 1)
    if (x.name && low(g.name) !== low(x.name)) f.push(`the group of ${x.senders} is «${g.name}»`)
    if (g.folder !== (x.folder ?? '')) f.push(`«${g.name}»: folder ${g.folder || 'none'}`)
  }
  for (const g of left) if (!(w.may ?? []).some((m) => g.senders.every((n) => m.includes(n)))) f.push(`a group nobody needs: «${g.name}» ${g.senders}`)
  for (const re of w.never ?? []) for (const g of got) if (has(re, g.name)) f.push(`the name of a stranger: ${g.name}`)
  return f
}
export const GROUP_PACKS = Object.freeze({ 'mail-rule-groups': { input: ruleGroupsOf, grade: gradeRuleGroups }, 'mail-command': { input: commandOf, grade: gradeCommand }, 'mail-groups': { input: groupsOf, grade: gradeGroups } })
