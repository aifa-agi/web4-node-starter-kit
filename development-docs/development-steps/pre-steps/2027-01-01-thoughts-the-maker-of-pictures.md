# Thoughts aloud: a native element that makes pictures (Roma, 2027-01-01) — NOT STARTED

**His words.** 6852: «Скажи опенАи умеет генерировать картинки?» · 6854: «для того чтобы возвращать пользователю картинки например для
сайта мы можем предложить использовать опенАи генератор картинок … придётся сделать нативный элемент который будет принимать от
пользователей их собственные ключи и инструкции параметр черновик средний или максимум … каждый пользователь на свое усмотрение сможет
использовать и другие модели … Таким образом у нас будет первый элемент мультимедиа?»

**The facts, read that day** (developers.openai.com/api/docs/guides/image-generation and /pricing): GPT-Image-2.6, Sunburst (detail) and
Flare (fast); makes, edits, takes reference pictures, SVG, GIF. One picture, the output alone: low $0.020 to 0.025, medium 0.034 to
0.043, high 0.041 to 0.053, xhigh 0.074 to 0.094, max 0.165 to 0.211. The organisation may have to be verified. A recurring character may
change between pictures. Nothing on the node makes pictures (`npm run find`).

**The shape told him (6853 and the answer to 6854):** the person's element asks → the native element draws with that person's own key (the
window `ask-person --secret … --for`, its own history) → the file goes to `storage` → back to the site. Three words, draft, medium,
maximum, the same for every model, with the price beside; medium by default, maximum only at the person's word. A wide name from the
start (pictures, later video, music, voice), built with pictures only.

**Asked:** does it come with every node, or is it sold in the marketplace? (His rule of 29 November: the creator agent builds none for the
marketplace.) My leaning: with every node.

**Before a plan:** his answer · the other models compared, with their prices on that day · a valid OpenAI key.
