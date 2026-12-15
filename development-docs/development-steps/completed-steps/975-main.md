# 975 + 976 — an artifact is an article of the site, and its PDF — CLOSED, live on «Рома 2»

**Roma's words:** 1536 «я бы хотел чтобы артефакт был устроен также как у нас устроен блога … в качестве обложки двух картинку которую ты
на генерировал … оглавление под одним основной блок текста и заканчиваться это все должно раздельно вопрос ответ … все атрибуты которые
мы используем для поисковой оптимизации»; 1537 «хлебных кружках не хватает … части маршрута артефакта?»; 1538 «напротив хлебных крошек
справа должна быть надпись скачать PDF, PDF должен возвращать PDF страницу с дизайном»; 1551 «формате A4 то есть по сути копия широкой
версии».

**Commits:** custom template workshop d9ca78d (975 + 976) → v0.3.304 with 972-7 and 972-8, pinned bf28dd69, «Рома 2» took it (facef23,
core 217be27), deployed; core 96b6d29b — `scripts/print.mjs` (the node's printer), the door `/api/node/print`, the tools artifact-markdown
1.1.0 and artifact-design 1.0.2; core built 20:27 after Roma's yes. A patch: 977 (below).

**Done (975):** the page `/<lang>/artifacts/<id>` on the blog's own template — crumbs «… › Артефакты › title» with the list page
`/<lang>/artifacts` of the public ones (a crumb with no page is an invalid `BreadcrumbList` item), the matter's drawn cover two to one
(`lib/covers/wide.mjs`: the room's edge columns stretched, no model, 1260×630; a private artifact or none drawn — 404), contents from its
`h2` sections (`headingsOf`, the same ids in text and contents), the text, questions with `FAQPage` (the table `tg_artifact_articles`; the
command takes `--faq-file` or an honest `--faq none`, a new artifact without that answer is refused in words), `keywords`, its Markdown copy.
**Done (976):** «Скачать PDF» opposite the crumbs → `[id]/page.pdf`: the element has no browser, the core's printer prints the element's
OWN page (its own key, its own path — the eyes' rules) as A4 sheets of its wide version with its design, the owner's strip and the page's
presses left off the sheet; the sheet is kept beside the element's data until the words or the picture change (`pdfKeep`); a node before
the printer — 501 «ещё не умеет печатать», never a blank file.

**Proofs (live, «Рома 2»):** page.pdf → 200 application/pdf, A4 (MediaBox 595.92×842.88), the cover 2:1 on the sheet, the strip and the
presses off it (logs/eyes/976-artifact.pdf); the door without a key → 401; an unknown artifact's page.pdf → 404; before the core build →
501. The article at 390 px — Surfaces seen: logs/eyes/975-artifact-article.png, logs/eyes/976-live-phone.png. The workshop's real `next
build` RC=0 before the release (logs/975-verify.log).

**Mistakes:** the route `page.pdf` carried `revalidate = 300` like its neighbours, so the first two requests after the core build kept the
501 for five minutes — fixed in 977 (a GET handler with no segment config; the file is the only keeper). Minor, open: the meta line ends
with a dangling «·» where «Скопировать» wraps (phone) or is hidden (PDF).
**Evolution of skills:** `telegram-mini-app` and the branch README tell agents about questions and `--faq none`.
