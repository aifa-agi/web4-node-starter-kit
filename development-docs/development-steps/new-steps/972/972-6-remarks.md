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
