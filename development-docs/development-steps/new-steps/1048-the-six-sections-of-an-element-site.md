# 1048: the plan of the native starter v0.2.5, the map of an element's site

Written 2 January 2027, 13:55. Nothing of it is built yet.

His map, 7110, whole in `data/node/memory/episodes/2027-01.jsonl` (13:11 UTC): description · how it works (H1 the page; H2 where to find the button that turns it on and what one sees then; H3 how it works in pictures, the picture with its marks on the left, headings and words on the right; then the next function the same way) · how to install · how to set up · cases · under the hood: architecture and routes, skills, scripts. My answer with the four points of the mending: 7117, the same file, 13:19 UTC.

Workshop: `data/workshop/fractera-native-item-starter`, main = v0.2.4 = c4f05e5, clean.

## Two places

| What is needed | Whose it is | By which road it comes |
|---|---|---|
| The pages, the list of routes and the sections | the machine's: the files of the element | read from the disk at the build |
| The language of the site | the same for everybody: English | his decision, 7004 |
| The width of the screen | the person's | their own browser, by the style sheet |
| The day a page was changed | the day of whoever writes it | the line `changed` in the head of the page |

1. **`lib/site/sections.mjs`, the one list of the six sections**, in his order: `/` Description, `/how-it-works`, `/install`, `/set-up`, `/cases`, `/under-the-hood`; for each what it answers and which stage of `grow-with-the-architect` fills it. The menu, the check and the skill read this list. The addresses are fixed.
2. **A page of the starter alone:** a line `for: starter` in the head of a common page; `readPages` leaves it out on the site of an element (`starterSite()` in `pages.mjs` knows). The starter's own `/how-it-works`, `/set-up` and `/cases` carry it, so an element never shows them as its own. `/install` is common: how a starter gets onto a node, with `%NAME%`.
3. **The pages for developers go under the hood:** `how-it-works/*`, `build/*`, `stay-in-control/*` → `/under-the-hood/…`. `guide/moved.json`, old address → new, as permanent redirects in `next.config.ts`; an own page at an old address wins over its redirect. Redirects run before `proxy.ts` and the rewrites. The old addresses are named outside `guide/` in `own/guide/README.md:5`, `write-the-guide` (line 16), `lib/site/pages.mjs:109`, `scripts/check-site.test.mjs:21`, and perhaps in the own pages of `e7xco` and `ta9nq`: say it in the offer.
4. **`/under-the-hood/routes`:** a mark `{{routes}}` in `lib/site/facts.mjs`, from `app/**/route.ts` by `methodsOf`, with words. A route without words is red, as a folder is.
5. **The check, in `check-site.mjs`:** an element whose home is open to search and that has a tool → a missing or empty section is RED. Its home says `search: no`, or it has no tool → the missing ones are only LISTED. In `/how-it-works` and its pages every function has a screen with notes (`screensIn`), or a real `exchange` when only apps meet it.
6. **The skills:** `grow-with-the-architect` names beside each stage the section it fills, and that an agreed screen stands there the same day; `write-the-guide` holds the map and the ladder of a function. The page about writing the guide says the same to a person.
7. **The menu:** the frame and the menu of the site (`frame`, line 14, and `menu.client` in the site's components). Under the hood has about sixteen pages: look at its panel at 1024, 1280, 1440 and at the list of 390 (`node logs/1048/menu-walk.mjs`).
8. **The words** of the new pages by `voice-of-the-guide` and `humanizer`, the facts read the same day. English alone.
9. **The proof:** the guard red and green on made-up elements, the whole prebuild, a real build of a copy in the scratchpad, old addresses lead to the new ones, the screens looked at.

What the elements do when they take it: `e7xco` puts its chapters into `/set-up` (connect-your-chrome), `/how-it-works` (open-a-page, work-a-test-page), the page for apps under the hood, and writes the cases; `rxknt` does it with its part 11; `ta9nq` is still being built, so its missing sections are only listed.
