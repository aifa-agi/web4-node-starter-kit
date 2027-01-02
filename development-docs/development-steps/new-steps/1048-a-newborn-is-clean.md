# 1048: the plan of a clean newborn, two halves and the versions, for the native starter v0.2.5

Written 2 January 2027, 14:20, after the owner's words 7151 (14:01), 7153 (14:05), 7155 (14:07) and «Добавляем в этот выпуск» (7157, 14:09). Nothing of it is built yet; the code was read, and what was found stands here so that nobody reads it twice.

Workshop: `data/workshop/fractera-native-item-starter`, HEAD 5e19c7e, clean. Nothing goes out before his own «да» to the release.

## Two places

| What is needed | Whose it is | By which road it comes |
|---|---|---|
| The outlines, the lists of skills, commands and versions | the machine's: the files of the element | read from the disk at the build |
| The language of the site | the same for everybody: English | his decision, 7004 |
| The day of a version | the day of whoever writes it, as a UTC date | written by `npm run own:version` into the file |

## 1. A newborn shows outlines, not the texts of the starter

Measured: today a newborn (`readPages` on a copy with another id) shows the starter's home, and `/how-it-works`, `/set-up`, `/cases` are absent.

- The starter's four texts go by `git mv` to `guide/starter/{index,how-it-works,set-up,cases}.md`, without the line `for: starter`; a `README.md` in that folder says: the words of the starter's own site, no element shows them. The pictures stay in `guide/pictures/`.
- `guide/{index,how-it-works,set-up,cases}.md` become outlines: `skeleton: yes` in the head, a heading and an answer with `%NAME%`, the real headings of the section, under each a `hint` that says what belongs there and who writes it. What a section needs: `lib/site/sections.mjs`, the skills `map-of-the-site` and `grow-with-the-architect` (the ladder of a function for `/how-it-works`). Nothing in the words of `LATER` of `check-site.mjs` («not written yet», «coming soon») and no dash.
- `lib/site/pages.mjs`: `readPages` leaves the folder `starter` out of `guide/`, and lays it over `guide/` only when `starterIn(living)`; the head `for` goes away (comment, line `head.for === 'starter'`). A new field `skeleton` (also in `pages.d.mts`); a skeleton is always `closed`, an own one too.
- A new drawing ```` ```hint ```` : lines `title | words`, a box with a dashed border, quiet, text in full ink by weight; in `lib/site/drawings.mjs` (head comment, `inWords.hint`, the regexp of `drawingsInWords`), `components/site/drawings.tsx`, the map in `components/site/markdown.tsx`, the kinds in `check-site.mjs` (`readWords`).
- `lib/site/page-parts.mjs`: a skeleton has no `road, changed, cover, starter, illustration, short, questions`. `check-parts.mjs` uses `partsOn`, so it follows.
- `scripts/check-site.mjs`: `siteWrong` asks a skeleton for no cover, drawing, «In short», questions; `mapOf` counts a skeleton as not written (an own one with the line left in the head as well).
- `lib/site/texts.ts` `read()`: skeletons out of `llms.txt`, `llms-full.txt`, `answers.md`, the home alone stays. `lib/site/link.ts` `fanIn` of a home without a fan: look that it holds.
- `guide/moved.json`: the line `/how-it-works` goes, a page stands there now; the exception for a section in `siteRedirects` (`permanent`) goes with it.
- Tests: `lib/site/sections.test.mjs` (the newborn's four paths are `null` today, they become skeletons), `own-pages.test.mjs`, `addresses.test.mjs`; `guide/README.md`, `own/guide/README.md`; the seal `scripts/tree.seal.json`; `guide/areas.json` if the tree wants words for `guide/starter`.

Why not a script at the installation, as he said it: the birth of the core makes the first commit BEFORE `npm ci`, so a script would leave four strange files in a clean tree, and until it ran the old text would stand there. Here it is clean from the first second. He is told this in one plain sentence.

## 2. Skills and commands in two halves

- `own/commands.json` is known already (`readCommands` in `lib/own/skills.mjs`, `check-instruction.mjs`), but `{{commands}}` mixes both files. `readCommands(root)` stays for the checks; `facts.mjs` gets `{{commands}}` = `scripts/registry.json` alone and `{{own-commands}}` = `own/commands.json`.
- An empty own half of skills and of commands is a `hint`: what will stand here, the phrase to say to the agent. It goes by itself with the first skill or command.
- The pages `guide/under-the-hood/skills.md` and `scripts.md`: two headings each, «of every native element» and «of this element», in the same order.

## 3. The versions

- `own/versions/<n>.md`: parts `## Added`, `## Changed`, `## Removed` beside What, Why, Proof, The way back; `readVersion` and `readOwn` in `lib/own/read.mjs`, `version()` in `scripts/own.mjs`. An old page without them stays right.
- A new file `own/versions/own.json`: for each version what the element had, `tool a/b`, `service x`, `skill y`, `command z`, `page /p`, `address n`, each with the hash of its content. Not in it: `own/INSTRUCTION.md` (the birth writes into it), `own/development`, pictures. The starter brings `{ "1.0.0": {} }`, so a newborn is judged from its first change; an element without the file (`e7xco`, `rxknt`, `ta9nq`) is not judged until its next `own:version`.
- `npm run own:version` writes the three lists itself out of the difference with the version before, a line for each thing with its name, and the words are left to the agent. `npm run own` (it stands in the prebuild) is red when: the last version is committed and something of the element changed since; the last version is a draft and a changed thing is not named in its right list; a line has a name and no words. The message says the exact command. `told(number)` says whether a version is committed.
- `{{versions}}` shows the number, the day, the title, and under them Added, Changed, Removed. `VERSIONS` of `own/index.mjs` and the answer of `/api/contract/changes` get `added`, `changed`, `removed` only when they are not empty.
- The starter's own history: one file `STARTER-VERSIONS.md` in the root (not in `guide/`, every `.md` there is a page), one part for a version, from v0.2.0 on out of git; the mark `{{starter-versions}}`. The page `versions.md` has two halves: the versions of the starter, the versions of this element with a `hint` how the next one is written while only 1.0.0 is there.
- The core, `scripts/template.mjs release` (line 175 on): a starter with `STARTER-VERSIONS.md` whose newest part is not the released version, or has no Added, Changed or Removed, is refused before anything else; its test in `scripts/template-workshop.test.mjs`.
- A skill `write-a-version` in `build-skills`, with a good and a bad example in his form («1.2.3: added …; 2.4.3: removed …, added …»); its name in `lib/instructions/skill-classes.json` of the core; `add-a-tool` and `grow-with-the-architect` lead to it.

## The proof

The guards red and green on made-up elements; the whole prebuild; a real build of the starter and of a copy with another id (`bash logs/1048/sections-walk.sh <scratch>`), the pages of the newborn looked at by eye at 390 and 1280: home, how it works, skills, commands, versions. The sheet to him (`data/main-agent/screens/1048/`; a still of 900 points at most, Telegram refuses a tall one). Then `npm run proofs:zones`, `template -- release native v0.2.5 --dry` WITH `--message` and `--ru` (without them it is refused, ✗ 14:02), the commit in `logs/1048-release-025.sh` changed to the new one, `--check`, and the one question: «Выпускаю?».
