# 972 — Roma's remarks of 2026-12-15, evening (he throws them one by one; «пока не отвечаешь … скажу отвечать тогда будешь отвечать»)

His words verbatim, the screenshot beside each, then what I found by code. Answer only after his «отвечай», all at once, short.

1. **1499 (18:26)** «Значит что хорошего модель забрала мой запрос и создала две карточки это уже неплохо. Я буду тебе накидывать
   вопросы ты пока не отвечаешь когда закончу накидывать и скажу отвечать тогда будешь отвечать. Так создала неплохо. Я проваливаюсь в
   карточку первую что делаю пытаюсь переключить модель» — photo: the car's talk in the Mini App, the field says «Haiku · усилие medium».
2. **1500 (18:26)** «Теперь в чате у меня модель Hayko а в карточке у меня остается модель почему?» — photo: both cards of 18:21/18:22 in
   the bot say «✨ Opus · medium».
   *Found:* the card signs the model that WROTE that answer; the field holds the choice for the NEXT message. His last choice was Haiku
   (18:12, 18:13 in logs/matters-dqtfc.jsonl), but my repair re-ran his words with `model: null` → the element's default, Opus · medium.
   My miss: the repair dropped his choice.
3. **1502 (18:28)** «Следующая проблема я пишу в чат сообщение появляется индикатор загрузки сообщения но ничего не появляется я долго жду
   и ухожу. А когда я открываю повторно этот чат элемента то вижу что появилось уже вторая карточка. Когда я открываю вторую карточку во
   вторую карточки есть моё сообщение а в первой карточке нет. Боже какой ужасный бардак ты представляешь моя лента превращается в
   сообщении из одних и тех же карточек это полная катастрофа в первой карточке есть первые два сообщения во вторую карточке есть первые
   три сообщения и так далее что за ерунда если я открываю карточку то я открываю карточку именно мы его проекта и я ожидаю увидеть в ней
   доступ по всему проекту. Также я ожидаю что во всём чате всегда существуют только одна последняя карточка таким образом ты должен
   удалить все ранее созданные карточки с проектом с тем же идентификатором понимаешь о чем я? Вот теперь отвечай»
   *Found:* (a) the endless loading = the limit of 18:08-18:21 (no run after 18:22 in the log); (b) the talk itself is whole (booklets 3
   messages, the car 6 - `logs/972-6-look.mjs`); «two in the first card, three in the second» = the window opened from the first card is
   still alive, minimized in Telegram (his photo: «LOCAL-Рома 2 и ещё 2»), and nothing in the Mini App re-reads a talk when its window
   comes back (git grep: no visibilitychange/activated in `tg/`); (c) nothing ever deletes a matter's old card (no Bot API deleteMessage).

**My say-back (18:3x), sent after his «Вот теперь отвечай»:** one card per matter in the chat, the last one, the old one deleted when a
new one comes; a card always opens the whole matter, fresh; words instead of the endless loading; a card older than 48 h cannot be
deleted by a bot (Bot API) - its button goes and it says «новая ниже». Asked: «Я правильно понял? Тогда беру в работу.»

**Checked and closed:** the first cards of 18:07 WERE in Russian (the talk's own messages); only a run's own last words, which nobody
reads, were English - no defect, nothing to change in stepTask.

4. **1504 (18:29)** «Пожалуйста перечисли все проблемы о которых я говорил дай им свое понимание и хочу видеть их формате чек листа» - sent
   as a checklist of seven (☐ the endless loading · ☐ the feed of equal cards · ☐ the first card without his message · ☐ a card = the
   whole project · ☐ Haiku in the chat, Opus on the card · ☐ the snippet not drawn · ☐ time, tokens and strength) + ✅ one phrase → two
   matters works; each with «Понял» and «Будет»; asked «Всё верно? Тогда беру в работу.» **His answer = the approval of the plan.**
   My promise in item 7: ONE release and ONE core build for all of it, the proofs without a model.

5. **1509 (18:32)** «Подожди я от неё предыдущее задание потому что единственная проблема которая сейчас себя проявляет по факту это только
   отсутствие картинки в сниппет по прошествии какого-то времени все в принципе стало работать у меня щас из всего предыдущего сообщения
   отмечает две вещи: – отсутствие картинки в Сниппет – в артефакт сложно понять в каком я нахожусь в режиме в приватном или в публичную
   добавь бейдж пусть он явно подсвечивает цветной зелёный публичный оранжевый приватный» - photo: the car's artifact «Текст для Эдуарда»,
   public, its state a grey line «Публичный · …/artifacts/mx…». **The checklist of seven is CANCELLED by him; two things stay.**
   *Found:* the covers of both matters were refused by the limit at 18:08; `needsCover` asks again only with an answer an hour later
   (covers.mjs ASK_AGAIN_S), so his 18:30 answer asked for none.
6. **1510 (18:33)** «И как я тебе сказал сейчас моя лента представляет себя бесконечную череду карточек вообще непонятно зачем оно нужна ты
   мне просто скажи ты можешь удалять сам те сообщения которые дублируются?» - answered: yes, within 48 hours, the answers stay inside the
   matter. **THREE things now:** (1) one card per matter, (2) the picture, (3) the badge green/orange, its screenshot before the release.
   Asked: «Удалить уже накопившиеся дубли прямо сейчас?» (a deletion in his chat - only on his yes).

7. **1512 (18:33)** «Даже ты мне сказал что карточки не были нарисованы только потому что у меня кончился лимит. Ну и что это же не
   оправдание сейчас у меня лимит есть я продолжаю общение а карточке всё равно не рисуется значит если мы попали в такую ситуацию значит
   карточки должны на любом следующем шаге проверить существуют или нет картинки а потом отрисовать верно?» - **his rule, taken as it is:
   at EVERY next step of a matter check whether the picture exists, and draw it when it does not** (my «once an hour» goes).
   *Done at once (18:35-18:36):* a one-off task to dqtfc asked both covers again: the car (card 35) and the booklets (card 34) drawn by
   Opus, ~30 s, $0.5 each; I looked at both; the public artifact mxp1eg1o3d7d0756's snippet.png shows the car too.
   *Found on the way:* the link picture's address `snippet.png?v=<artifact.updated_at>` (app artifacts/[id]/page.tsx:31) does not change
   when the COVER arrives later, and the public page is not drawn anew then - a messenger that saw the link before keeps the picture-less
   preview. Fix with the rest: v = the newer of the two stamps, the page refreshed when a cover is kept.

8. **1529 (19:01)** «Ещё пожалуйста зафиксируй в рамках этого обновления по умолчанию элемент должен оставаться на модели Sonnet Medium.» and
   **1530 (19:02)** «Успеваем выпустить в рамках этого обновления?» → **972-8**, in the same release.
   *Found:* three defaults said Opus - the core's rule for an element's session (`lib/agent-kit/modes.cjs` PASS_MODEL.main, medium), the field
   of a matter's talk (`useState("opus")` + high: every message of the Mini App carried it) and the model choice of the Mini App.
   *Done in the workshop:* `.claude/launch-model.txt` = `sonnet` (the folder's own word, read by `launchModel` before the core's rule - NO core
   build; Sonnet always runs on medium, 840-4), both pickers on sonnet, a test that holds the three together.
   *Measured:* `launchModel(workshop)` before - opus, after - sonnet for main, design, texts and study; a folder without the file - opus
   (negative control); the main agent - opus high, untouched. The test fails when one picker goes back to opus.
   *What it changes besides talk:* an element also BUILDS and designs on Sonnet until somebody says «переключись на opus» (his 570 of
   2026-10-22 «код - всегда максимальная модель» gives way to this newer word). A matter where he chose a model keeps it (the car and the
   booklets - Haiku). «Рома 2»'s running session is on Opus: after the deploy `npm run session -- model sonnet dqtfc`. Native elements are
   not touched - they come from another template.
