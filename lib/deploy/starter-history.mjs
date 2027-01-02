// A NEW VERSION OF A STARTER IS NOT RELEASED WITHOUT ITS OWN WORDS (1048; the owner, 2 January 2027: «Какой-то сторож защищает от выпуска
// обновления шаблонов если он не делает подобные описания для каждое новую версии?»). The starter keeps its history in STARTER-VERSIONS.md: a part
// `## 0.2.5 | 2027-01-02 | The title`, under it `### Added`, `### Changed`, `### Removed`, a line `- …` for each change. The site of every element shows it.

/** What the newest part lacks for this version; null when it is whole. @param {string} text @param {string} version `v0.2.5` @returns {string | null} */
export function historyLacks(text, version) {
  const number = version.replace(/^v/, ''), [head = '', ...lists] = (text.replace(/\r\n/g, '\n').split(/^## /m)[1] ?? '').split(/^### /m)
  const [said = '', day = '', title = ''] = head.split('\n')[0].split('|').map((s) => s.trim())
  if (said !== number) return `STARTER-VERSIONS.md begins with ${said || 'nothing'}, and ${number} is released: write its part first, “## ${number} | <day> | <title>” with ### Added, ### Changed, ### Removed`
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !title) return `STARTER-VERSIONS.md: the part ${number} needs its day and its title, “## ${number} | 2027-01-02 | <title>”`
  const named = lists.map((l) => l.split('\n')[0].trim()), strange = named.find((n) => !['Added', 'Changed', 'Removed'].includes(n))
  if (strange) return `STARTER-VERSIONS.md: the part ${number} has a list “${strange}”, and there are three: Added, Changed, Removed`
  const empty = named.find((_, i) => !/^- \S.{9,}/m.test(lists[i]))
  if (empty) return `STARTER-VERSIONS.md: the list “${empty}” of ${number} has no line that says it in words`
  return named.length ? null : `STARTER-VERSIONS.md: the part ${number} says nothing of what was added, changed or removed`
}
