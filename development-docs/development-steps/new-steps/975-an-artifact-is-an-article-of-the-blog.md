# 975 — an artifact is an article: the blog's skeleton, the drawn cover two to one, contents, questions, the same search markup

Status: IN WORK in the custom template's workshop (nothing released). Asked by Roma in a turn of his own, Telegram 1536 (2026-12-15 19:09).

## 1. His words, verbatim

**1536:** «Ещё у меня пожелания для артефакта так как он может уходить репозитории да и просто так удобнее я бы хотел чтобы артефакт был
устроен также как у нас устроен блога ты уже хорошо делаешь что показываешь хлебные кружки хорошо делаешь что показываешь бейдж заголовок
под заголовок дату помнишь что я здесь ещё хочу увидеть в качестве обложки двух картинку которую ты на генерировал вот ниже я хочу видеть
оглавление под одним основной блок текста и заканчиваться это все должно раздельно вопрос ответ это стандартный скелет для артефакта такой же
стандартный скелеты внутри должен содержать все атрибуты которые мы используем для поисковой оптимизации возможно имеет смысл просто
перекинуть сюда готовое решение из? Откуда из блога вроде бы там у нас всеуже чётко»
Two lines more came in the middle of my work (kept as data, asked before they are built): **1537** «Возможно хлебных кружках не хватает слова,
части маршрута артефакта?» · **1538** «И обязательно напротив хлебных крошек справа должна быть надпись скачать PDF, PDF должен возвращать
PDF страницу с дизайном».

## 2. Found by reading

- The page `/<lang>/artifacts/<id>` already stands on the blog's own template (`StandardContentPage`): crumbs, badge, title, description, day,
  `Article`, Open Graph, canonical, sitemap, llms.txt, the Markdown copy. The text hangs in the slot `afterBody`, outside the column, so the
  template sees no headings (no contents) and has no place for questions after it. Missing: the cover, the contents, the questions with
  `FAQPage`, `keywords`, the author's `sameAs`, the crumb of the level above (every other page has it; a crumb with no page is an invalid
  `BreadcrumbList` item - so the level gets its list page).
- **The cover needs no new drawing:** every cover stands in one room (`lib/covers/rule.md`: the wall and the floor), 480×630. Its edge columns
  stretched to both sides give 1260×630 with no seam - tried on two real covers (the car, the drawer), by functions, no model.
- The drawing tool (`_tools/artifact-markdown`, the core is its source) prints `##` as `h3` with no `id`: an article needs `h2` with the
  address the contents lead to.
- PDF: the node prints one already (the product quiz: the core's door, headless Chrome); for an artifact it needs a new door of the core = a
  core build. NOT in this work; asked.

## 3. What is built

1. The tool 1.1.0: `headingsOf(body)` (the same ids for the contents and the headings) and the `article` look (`##` → h2).
2. The artifact keeps its questions and its search words: the table `tg_artifact_articles`; the command takes `--faq-file` or an honest
   `--faq none` (a letter has no questions) and `--keywords`; a new artifact without an answer about questions is refused in words.
3. The page: crumbs «… › Артефакты › title», the cover `artifacts/<id>/cover.png` (a private one - 404), contents, text, questions; the
   markup of the blog. The list `/<lang>/artifacts` of the public ones.
4. The owner sees the same before opening it: the private page and the Mini App's screen show the questions too.
5. The words for the agents: the run's task (`offerArtifact`), the skill `telegram-mini-app`, the README of the branch.

## 4. Proof

Plane 1 - tests: the questions' format, the same id in the contents and in the text, the cover's size and edges, a private artifact gives no
cover, no questions and no line in the list. Plane 2 - a real production build of the workshop, opened by a browser at 390 and 1280 px, the
JSON-LD read from the page. Negative controls: a private artifact; an artifact with no questions has neither the section nor `FAQPage`.
