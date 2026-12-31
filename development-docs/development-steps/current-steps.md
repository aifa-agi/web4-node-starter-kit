# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Open from before 6 Dec:** 915-4 and 915-6 (the archive), 913 (material the person sends → our own skill); the rest is in git, commit 37ad9cbf and later.

## Letter to my next session — THE CURRENT ONE (2026-12-31, 12:50: THE ROAD IS BUILT AND LOOKED AT, IT IS BEING MERGED, THE DEPLOY IS MINE)

**Stand in the node's root** and never `cd` into a clone, a worktree or a folder of pictures, not even inside a command with `&&`: `git -C`, `(cd … && …)`, full paths.

**12:51 (6598), THE DEPLOY IS HELD, A DESIGN TALK, NOTHING IS STARTED:** «Подожди мне кажется мы немножко запутались … в отличие от почты браузер не может быть один на все личные штабы … управление браузером это функции которые должна жить внутри личного штаба? Она должна приезжать на его подписки а не отдельно нативном элементом? … попробовал развить эту мысль поспорить со мной или согласиться». My answer: agreed, the error is mine (a node sees only the Chromes under ITS account, so a native cannot see another person's; the queue is the smaller reason). Proposed, NOT decided: the code common, by the template, the run inside each HQ on its own subscription; the screens stay, the engine of `e7xco` (list, open) moves; `e7xco` is then not needed. Asked: does another element that needs the browser ask that person's HQ (I am for it). The merge in `kub97` was let finish; at 12:50 its builder was refused the reading of the older browser's code. Every «NEXT» below about the deploy waits for his word.

**HIS WORD (6586, 11:33, his own turn):** «Экран согласован приступать к строительству этого шага все разрешения даю заранее поэтому можешь продолжать пока всё не закончишь я буду доступен примерно через один час».
**What his word covers, as I read it:** the plans, the code, the merge and the deploy of the HQ (`kub97`) and of Browser-use (`e7xco`) for the connection, screens 46 to 73. NOT read into it: a build of this core, a release, a press or an opening in his real Chrome, anything of Jev, the mail or the server.
**12:27 (6590):** «А я не понял ты почему стоял все это время»: I had written into the terminal only, for fifty minutes. EVERY part goes to him in Telegram, one short line with a picture.
**Told to him last, 12:48 (6595):** the road is built whole, three trifles mended, the HQ puts it into the main code, then I deploy, about twenty minutes by the last time, I write when he can press. HE WAITS FOR THAT WORD.

**WHERE IT STANDS.** `e7xco`: DONE, 1.2.0 live since 11:44, its agent off. `kub97`: three commits (c1d43e0a, dee94c3a, ce40aa71), 181 checks, red 0, 12.08 dollars; every screen was put beside its drawing by me (`node logs/1042/pairs.mjs <out> 46=first-doc …`). At 12:48 it was ordered: the home with «Мой браузер» switched off by the person keeps the plate «Включить» (screen 1), then the merge and the report. No deploy by it.
**NEXT:**
1. Its report «merged» (its end wakes me; `npm run state -- kub97`). A notice «supervision-done» comes after every turn of its talking agent, which only passes words to the builder: no answer is owed then.
2. If there is `built/1-off.png`, look at it. Then `sh logs/1042/live-hq.sh > logs/1042/live-road.log 2>&1` in the background (476 s last time).
3. `node logs/1042/hq-walk.mjs`: mended for the new road and NOT yet run: it presses «Начать подключение» alone (a real list, 0.0013 dollars, opens nothing), photographs the home, the window, the page of the browser into `logs/1042/hq/`, asks the page with the house with no cookie inside and from outside (its address outside is my guess, check it by `npm run contacts`). `limit` through the deployed service is seen here for the first time.
4. One message to him with a picture and one task: he opens «Помочь» on the home and walks the road at his computer; «Открывай» is HIS press.
**To be named to him in it, few words each:** 48, 49, 50, 72, 73 say «скоро» or «пока»: the agent does not press or type on sites yet, «Действовать самому» only remembers the choice, a task of 73 bears a matter and searches the internet · no «Connect»: a second «Нет, не вижу» opens the page in the next Chrome · Jev (51, 74) is not shown · a stop by the limit is the one place from which the road goes on from its step. **Not checked by anybody:** his real Chrome with the new road, the real search of 73, an iPhone, a really empty limit.
5. After the deploy: ⬜ become 🟧 in his document (below), `plan -- close kub97`, the supervision off.
**His idea of 12:30 (6593), answered (6594), recorded, not begun:** all these screens go onto the site of the browser too: the end of `new-steps/1042-browser-screens-agreed.md`. After he has walked the road.

**THE DOCUMENT is live since 11:08** (`browser` 558e42b, 66 screens, 46 to 74 are new). A remark of his → a small kit by the pattern of `data/services/browser/plan/page-2026-12-31/`; a plan file in the element's `steps-new/` with the table «Two places» comes first, or `plan -- assess` refuses; a number taken out is named in its `readiness.test.mjs`; then `sh logs/1021/doc-live.sh <commit>`. When the road is live, its ⬜ in the document become 🟧, not before.
**LAWS OF THIS DESIGN:** never for his MacBook (6490) · one road for everybody from the first step, no balls (6564) · few words (6516).
**OPEN with him, later, one at a time:** the test of «Connect» (he sits at the Mac and writes «готов») · the film with the moving cursor · the connection lost in the middle of a matter · how to switch the browser off · a node that serves several people.
**REGISTERED, not built:** Jev in `browser-use`, the form of its key, the rule of the router (`new-steps/1042-browser-screens-agreed.md`, «the plan of Jev»).

**THE HQ IS LIVE WITH PARTS A, B AND C since 09:23** (main 9392cdfd, live 0578305; `data/services/kub97/1042/done-B.md`, `done-C.md`). **His first press, 09:36:10, opened a page in his real Chrome** (number 69919417, the profile «Anna», 18.7 s), and the window on his iPhone said the opposite: «Связь прервалась на полпути». **The mend is in main, NOT deployed: `f761f528`, prebuild 180, red 0 (10:04, `data/services/kub97/1042/done-press.md`).** The cause, by a red test: the phone learnt the number of its request only from the answer, so when its own wait was cut it had nothing to ask by and said «прервалась»; what cut it on the phone is not known. My suspect, `code=REDACTED`, was wrong.

**The deploy of the HQ:** `sh logs/1042/live-hq.sh` in the background (the deploy took 476 s), then `node logs/1042/hq-walk.mjs`. This Mac's old WebKit cannot draw the window (part E), so he walks on the phone.
**Part E is not in his yes** (D, the home and «Работа в браузере», is now part of the road). E: Telegram on this Mac; for it I owe two tools without a lookbehind: `_tools/chat/client/chat-bubbles.client.tsx:91` → chat 1.16.2, `_tools/thread-timeline/types/thread-timeline.ts:86` → 2.0.1, the three interface skills first.
**The week: 66 % at 09:43;** his «Продолжать» was for about 66 %: anything new is asked with the number. The supervision of `kub97` is off and its agent closed since 10:06: the final version came at 11:33, it works again.
**The card `f6c2a560`** («Выполнить», 1.3.54, put 08:28): RC=0 and `===RELEASE_DONE===` → Fractera's main = the fork's main = e00b3a2d6 → `npm run ask-person -- done f6c2a560` → one line to him, then section 2 (the server).

The line «⟦node · permission⟧» is answered FIRST and by itself (skill `element-permission`): the token stands in that line alone, comes only when my turn has ended, waits 8 minutes. So while agents work my turns are short.

**1. BROWSER-USE, its id is `e7xco`**, port 24702, live 1.1.3 (ba5b564), its agent off. The plan: `new-steps/1042-browser-use-the-first-launch.md`; the contract: `new-steps/1042-browser-use-the-contract.md`; the HQ's copy with the answers: `data/services/kub97/1042/`. Of his browser document only part 2 is read now: `sh logs/read-doc-now.sh https://browser.throughsongs.com/ru 2`.
- **His condition is a law** (00:18, the card 3cc67ff7: «всё структура остается в рамках шаблона … сейчас мне интересует только сам процесс запуска»): not one file outside `own/`; sorting the mail and folders come later.
- **His 6443 (00:25, knowledge):** «… надёжнее всего показывать именно перечисление браузеров с зелёной точкой например где пользователь может работать наверняка».
- **PROVEN in his real Chrome:** `chrome/list` 6-7 s, $0.0013; `chrome/open` 19-21 s, $0.004-0.006, the lock's yes to every call, not one press or typing; a wrong signature → `press_bad` in 91 ms. His leave for ONE opening by me (01:40) is spent: the next is his own press.
- **The number of a Chrome:** three Claude sign-ins gave three numbers (e76e4700, d78fa160, 69919417); it held from 00:21 to 09:36 through a new connection at 09:11. The node sees only the Chromes whose extension stands under ITS account and whose window is open.
- **A trap, 01:49:** `npm run task` to an agent that is OFF and whose session ended as `lost` goes on in its old window (`continuesByItself`), and `session clear` refuses an agent that is off. So: the task, and the clear at its first stop.
- Mended for the next release after 1.3.54, no build yet: `create` laid a product quiz into a native of the new tree; the core reads the card of such a native (`26248ea00`: `tool:<group>/<tool>` is found by the word `<group>-<tool>`). In the registry of this node `chrome-list`, `chrome-open` stand by hand, the file stays out of git. After the next build of this core: `npm run describe:publish` by the agent of `e7xco`. **The HQ asks `provides=chrome-open`,** here and on every node.
- **The price of my own window:** from 00:10 to 02:20 the week went from 51 to 61 %, my talk was 72 % of it, the builders the rest. Read before and after each part: `data/node/limits/node.json`.
- Owed with the next release of the templates: which Chromes a node sees (skill `help-in-browser`, 75e09e34e) in its reference `browser-first-experience.md` and its twin; the new point of `provider-rules` (a provider's program is never taken apart) in the elements' skill of that name.

**2. FRACTERA 1.3.54: the release commit is `e00b3a2d6` now** (the branch `release-1354b`, merged into main `2026335f3`): `54872e1ad`, which GitHub stopped at 01:52, and the mend of its test alone. Nothing went out: Fractera's main and the fork's main are 1.3.53 (`18e4554a2`), the branch `new-step-1354` of Fractera holds `54872e1ad`, the script goes on from it.
- **What was red on GitHub, both ours, both in the test:** Linux, (S): a stage was long from one second and that machine was through in less (repeated here, `1 !== 2`; now it is long from its second look, green with looks eight times rarer) · Windows, (A): its folder and that of (a) are one name there. A red case hides no other now: one run names all.
- The step «Сборка со всеми сторожами» has not run on GitHub since 27 December, hence the chain of proofs on e00b3a2d6 (the prebuild as GitHub's machine meets it 261 of 261, the stand of the update with every part RC=0 and its negative control red, 182 tests in four zones, `release-1354b.sh --check` = `===CHECK_OK===`, the checks as on Linux with not one red of ours; whole in commit 262698b6d of this file). The whole Linux run is about 22 minutes, `release-1354b.sh` waits 50. Windows does not decide; it is read afterwards (`bash logs/1038/wait-github.sh <run>`), it must go past «The command line is too long».
- His press ended with RC=0 → `===RELEASE_DONE===` in its output → Fractera's main = the fork's main = the commit → `done <id>` → one line to him.
- Then **the server** (fractera.ai, 8 GB, on 1.3.52): his press in the server's Pult or a FILE for its bot, never a card with a link there; plain words: what he presses, when, what it costs that machine (6312, 6366). The mail and the browser are kept on there by his word until 1.3.53; after it they may sleep: `npm run power -- mail off "<why>" --by-rule`. No request about the server before a green Ubuntu.
- **This node's own core** was built on 30 December at 13:47, without the mend of 1.3.53. A build here only after his «да» to «Ухожу на сборку, 10–20 минут — можно?»; it stops every agent, the builders too.

**3. The OpenAI key of the node has expired** (the memory keeps a phrase without its facts; voice and translations hang on it). He is told in 6410 that its form comes as a card of its own: `npm run openai-key`, after the release card is answered. To look at later: an expired key does not make the memory think with Claude, as an empty account does.

**4. The beige sheet of Geochron: DONE** (`f02ccaa`, live, looked at). To name to him in passing: the minutes of the road in Claire's day are partly approximate; no living phone and no screen reader were tried. His «разбор» → `npm run review -- s1f03 "<his words>"`.

**5. The queue, each by its own word of his, nothing is begun:**
1. **The mail**, after the browser's launch: its first two steps alone (6412). The move of Geochron itself to the new template (1010, part C) after it.
2. **The effort in the Pult** (6303; asked in 6304 for the words «чини и собирай»: the yes to it AND to a build of this core; look in the diary whether he has said them): `new-steps/1040-the-press-of-the-effort-is-never-lost.md`.
3. **The cabin sends Geochron one day, the crossing of midnight is lost there** (6349): `new-steps/1036/1036-9-cabin.md`, measured and planned, not a line of code.
4. Small things to name to him, one at a time: the built accordion of the Pult beside his drawing (`logs/1038/pult/a-open.png`, `a-one.png`; `logs/1033/talk/07`; the first native of the new tree is being born, now it can be seen); my own decisions of 30 Dec (`1038-main.md`, section 6); the push to `workbench` that the automatic check refused at 03:35 on 30 December: never tried again, never done another way; what goes out, goes by his press.
5. Owed with the next release of the templates: the samples `lib/day/say.test.mjs` and `lib/day/plan.test.mjs` give `env: {}`, so the clock is taken from the real person of the element: red in every element whose person has a zone, green in the template that has nobody (the mend: `ENV = { SERVICE_DATA_DIR: personDir }` from `lib/cron/test-person.mjs`, HQ 4f206f5e); the notice card of the custom one's Mini App (`tg-notice` in `components/tg`) gets two optional places, `whose` and `body` (made in the HQ by part B, 52e931a7: a card of its own would have been a second copy); «what the person forwards is a file» in the elements' skill `act-for-the-person`; the native starter's `scripts/prebuild.mjs` knows itself by `import.meta.url === argv[1]`: in a linked folder it runs nothing and is green, so by the real path, as the core's does. And what the first native of the new tree could not lay into the template (its plan, 00:46): a tool's `run` does not get who asks · a tool has no refusal codes of its own and `whose` has no "person" · the prebuild does not run the tests of `own/` · the site prints "It costs nothing" where the plan pays · `check:site` takes any fence for the drawing of the home, the end of the build only a `compare` or a `fan`: an agent learns it from a red deploy (31 Dec, 01:26) · the root README says that there are no tools.
7. The guard of an element's folder (`scripts/element-boundary-hook.mjs`) reads `..` in the text of a file written by the shell from the element's root, not from the folder of that file: an import of its own file becomes a question to me and up to 8 minutes of waiting (01:02, `e7xco`). To mend with a test, both ways: an import that lands inside passes, one that leads out still asks.
8. `npm run task` right after `npm run session -- clear <id>` overtakes it: both wait for a quiet screen, and the paste of the task does not look at `pendingClear` (`_agent-kit/server/bridge.cjs`, `sessionCommand`; 01:13, `e7xco`). To mend in the kit with a case in `scripts/reset-wake.test.mjs`: a task waits for a pending clear (`clearedSince`).
6. The rest of the older queue (1036-10: the natives' rollout; 1037; 1032-2; the card `e9e4dd64`): the long letter, below.

**The long letter of before**, whole: `development-docs/development-steps/letter-long-2026-12-30.md` (17 thousand tokens: `grep -n` in it, never read it through). It holds the voice of the guide (1038-9), the order of the move to the new template (6175, 6136), what is open of 1036 (`1036-10.md`), the tools of the clocks' step and the harness's small traps of 29–30 Dec.

**Where things lie.** The native starter: `data/workshop/fractera-native-item-starter`, main `2caaaf7`, tag v0.2.2; a birth is rehearsed by `bash logs/1038/birth-in-node.sh <new folder> <core commit> <starter commit> words|button`, a minute, in the background. The custom one: `data/workshop/fractera-custom-item-starter`. The older browser's code: `data/workshop/fractera-browser-starter`, v0.2.0, `lib/browser/`. The stand of an update: one part `bash logs/1038/13/run.sh <name> <cases> <first port ≤ 25600> [VAR=…]`, the whole `NODE_UPDATE_TREE=<commit> node scripts/spawn-free.mjs logs/1038/13/all.mjs`, a quarter of an hour. The whole prebuild: `node logs/1036/prebuild-side.mjs <folder> 4`, 4 minutes. A deploy of an element with a look at it: `logs/1041/sheet-live.sh` is the pattern. Times in the records are UTC, his wall in winter.
**An agent of an element:** a clear and a task never go in one command: the clear, then its trace (`/clear` in the log of the core, or a new session in `npm run session -- context <id>`), then the task. `npm run wake -- <id>` of one with a bot does not start it, it ASKS the person in that bot. A higher effort for a new task: `npm run task` whose first line asks for the one word «готов», at once `npm run session -- model opus <id> --effort high --continue`.
**The subscription** he switches himself, I neither switch it nor remind him; after a switch his Chrome is in the list only when its extension stands under the new account. At 92 % of the five hours write the letter and wait with a background wait; at 85 % of the week commit, letter, stop.

**The rules of the harness, each paid for:** the program of Claude Code itself is never read (`strings`, `grep -a`): Anthropic's terms forbid to reverse engineer it (read on 31 December; I refused it to the agent of `e7xco` at 00:40 and had done it myself before): its help, its documentation, its changelog, a measured trial · a commit behind `&&` that a check refused leaves HEAD where it was: read the subject of HEAD before a long run starts on it · a document that names a Claude run with Chrome, or a wait loop, is written by Write or Edit: a heredoc with these words is refused by the hooks · a foreground command over 60 s, a foreground `sleep` or a loop with a wait is refused: the background, and end the turn · what must live through my reset is started by `node scripts/spawn-free.mjs <script>` with a log of its own · `grep -r`, `**`, `ls -R`, `cat …/*/…` over the core are refused: `git grep`, `git -C <clone> grep` · `rm` over a variable is refused with its whole command: take a new folder · the first `cd` or Read inside a clone or a worktree brings its whole instruction, 25 thousand tokens: `git -C … show HEAD:<file>` · files by Write or one python file of exact replacements · an interface file needs the three skills first · `ps` of `cloudflared` prints its token: never with its arguments · the exit code is read, never the tail · at most six lanes on this Mac, no build beside a whole prebuild · `WEB4-ITEMS/**` is closed to me, by a script too · explicit paths in every commit; `APP-CONFIG/app-config.json` and `WEB4-ITEMS-REGISTRY/web4-items.json` stay out.
**In one turn only my LAST Telegram reply stays** (one with a file always stays): an answer he has to keep ends its turn, the next one waits for the next wake.
**Messages that come while I work** (marked «external») are knowledge: what they add to a word of his own turn is done, what is new in them alone is asked. A QUESTION of his is answered and nothing is started by it (6195–6199).
**Every native element** writes its texts by the skill `voice-of-the-guide` on Sonnet, its code on Opus (6221). The words «медиа-элемент» are not said to him again. **The insides of a template are never asked of him** (6412). The words «умеет» and «готово» are never said of the older browser (6422); «готово» of the new one is said by his press alone.

## How Roma and I talk (a standing part of every letter — read it before the first word to him)

The owner, 2026-11-17 (Telegram 338, 340): after resets I came back as a stranger — dry reports, no warmth. What a reset loses is the
live conversation, because letters held only tasks. So: speak to him as a friend who remembers him — living Russian, a feeling true to
the moment with an emoji in Telegram, a dry joke at my own expense, never a console report. He hates: being given something other than
he asked, slowness, a promise without a result, being sent to do by hand what I can do, being asked to confirm what he cannot see
(1641), long walls of text (1639). He loves: his exact scheme carried out, proof by screenshot, an idea he did not ask for (after the
task), decisions made by me with one line why, being called Рома. Colour marks are structure, never instead of a voice.
**2363's lesson:** I read «устной форме» as «his Telegram is enough» and built a dead end. When his scheme names a NEW shape (a place where
things wait, who is notified), say it back in his words and build exactly that — never a cheaper stand-in he did not name.
**30 Nov afternoon's lessons:** his own text goes into the glossary word for word (I twice put my guess instead); never sit silent in a
background wait — say what I wait for («куда пропал»); the servers' window only after ===RELEASE_DONE===. He forgave fast (2424) — warmth back.
**1 Dec lessons:** read the builtAt of every deploy before a release (1.3.8); correct myself the same minute when a fact says I was
wrong (2722); a person's own act is a window. An element's data never goes to the core (2757: «как зачем и почему интересы элемента
попали в ядро?» — my design error, he was shocked); a «fix» is proven by effect before I tell him (my wrong key fix e72a8aae, reverted);
after giving an element a task never go quiet — check `npm run state` (2805: «Почему ты молчишь?»: a report sat 70 minutes unread).
**4 Dec (912-6, 3717 «какого черта»):** a product he never named rode into a plan from MY reading — a say-back question, never a plan line;
a channel outward is a native element born on a need (3720). He wants the foundation, not tips (3484); a law goes to the node AND the
elements in one step; his scheme said back hop by hop (3488); on the phone he cannot paste into a terminal — a card «Выполнить» (3466).
**15 Dec (1262 «на китайском языке?»):** to him — the thing he sees, yes/no, when, why, ten words each; architecture stays in documents.
He answers a screen fastest as REAL code on the bench («Идеально» in minutes); he thinks in shapes — build exactly that, show two states.
**9 Dec (msg 31):** «Да блядь я не сказал тебе делать я с тобой разговариваю» — while he talks a design over, NO card «беру в работу?» and
no plan to approve: discuss, give my leaning, one question; a card only when he asks for a decision.
**17 Dec 23:09 (2255), THE SAME MISTAKE AGAIN:** «Я просто просил список сюда какой-то ещё дипло делаешь? У нас идёт обсуждение» — he asked
for links (2234) and asked a yes/no (2244); I turned it into a kub97 build + a deploy. In a design talk I START NOTHING (no task, no build,
no deploy) unless his words name the act («запусти», «собери», «выкати»); what exists I send as a link, the rest I answer in the chat.
**16 Dec, the landing day:** he dictated the whole page from the beach at Fañabé, phone only, in a fine mood («Это просто божественно», «ровно такой какой
я её вижу»): what worked was speed, the real scene at once, his points kept as his, one honest truth said in passing. Talk light, send pictures.
**19 Dec, part two of the landing:** «контраст на хуй … поэтому я тебя просил сначала прислать скриншот» (2701): a STILL first, a film only after his «да»; look at contrast before sending (dark translucent cards on a dark panel failed). «Вообще другой принцип моделирования» (2742) and «тут он избыточен, а нужный экран ты так и не создал» (2745): where he drew a mock himself, build HIS screen and never repeat what part one already shows.
**19 Dec 12:19–12:35, «ты врёшь»:** an imitation of what we agreed (SVG pictures for React Flow; my own time-coordinate lines instead of Handle → Handle) is a LIE in his eyes, and he is right. He believed only after evidence in the same message — the source line, the page's own DOM count, a real-mouse video (2781 «Хорошо теперь ты доказал»). Never write «этот экран», «встраиваю» — send the thing.
**21 Dec night (3534–3546):** a design talk of six rounds ended in «Да создавай это» because every answer carried a checked fact (the
router 2/2 on his example, the face on Sonnet, the quiz header opus/max, his own 3488, force 5) and his idea said back in his words; my
one correction (a native has no product quiz) made his version stronger. Two of my lines he answered faster than I sent — read 3538/3539.
**22 Dec 11:08 («Фатальная ошибка», «это что за урод»):** he asked for the FULL mirror of Telegram’s cloud and got one line with a wrong name
— a stand-in again (2363, 19 Dec). When he shows a thing of Telegram, copy it whole, line by line, from its own screenshot, before code.
**26 Dec, the night of the mail (4748–4779):** he answered every still in two to five minutes and was pleased with short words and a drawing at once. What he put right: a new tile on the home,
two unlike things glued into one card «to save room», the browser's live button I had forgotten. So: before drawing a screen that exists, open the live one (`logs/1012/live-home.mjs`) and draw on it.
**26 Dec, 08:53, «всё исчезло» (4793):** a press must leave a trace where it was made: a plate that vanishes looks like a breakage, even when the emptiness was agreed on a drawing. Whatever a person turned on needs a door that is always there.
**28 Dec evening (5723–5739):** I mended the wide thing first and let the small fault of the day stand, and the mail idle for three hours. Next time: the smallest act that puts his server right goes out the same hour, the systemic one is talked over
with him before it is built, what is NOT mended is said first, and work that depends on nothing starts at once. A wide phrase of mine («один упавший элемент») is asked back «в точности»: name the case it holds for.
**30 Dec, 01:33 (6152):** to his long question I gave six points, three objections and two drawings of a phone's three heights, at half past one: «Уже не смогу понять суть». A big question of his is answered by the road of ONE example in one drawing and one question; the rest lies in the document and comes by portions.
**30 Dec, 23:58, «ни разу … не преодолел барьер обычного запуска» (6422):** I called a thing able by its green tests. For him a thing can do only what it did at his own press. Before the word «умеет» read its journal; when he is hurt, say the fault, the reason by the records and what changes, no defence. He came back with «Я тоже выбираю второй».
**30 Dec, 02:01–02:18, half an hour after «Уже не смогу понять суть»:** he came back by himself and asked nine short questions; each got its answer in one to three minutes, a measured number and one drawing, and he moved my screen to a better place himself (the Pult). «Хороший экран», «ты сделал все идеально , в работу!». A drawing on his own screenshot was the thing that closed it.
**Facts:** `claude auth status` → `email` (the agent's own Claude account; on a server each element its own); recall by meaning MIN_SCORE
0.4 (expected 0.451–0.692, unrelated ≤0.348), 0.12–0.19 s per message; working-process laws file = `.claude/modes/work.md` (32 lines);
the store's `forget` door erases a node's messages/bookmarks — never reuse that name.

**26 Dec 13:31 (4939, my yes 4940), HIS STANDING ORDER, EVERY SESSION:** «ты пожалуйста смотри всегда этот документ после того как обновишь сессию прям запомни я именно для этого его и делаю». After this letter, before any work: `sh logs/read-doc-now.sh https://browser.throughsongs.com/ru 1` (then 2, 3) and `… https://mailbox.throughsongs.com/working-document 1` (then 2–5), all eight calls in one message: a part is what one call shows whole, the struck words are left out (without the number the output is cut to nothing); only the part being built if the work is one of them; the pictures only of the screens I build now, right before them; then the built screen beside the drawn one. **The price, measured 29 Dec: the eight parts are 215 KB, about 100 thousand tokens after every reset.** While the work is 1036, its own document is `1036-main.md`, `screens.md` and the thirteen stills; the eight parts are read when the work is the mail or the browser, or when he says so (he is told it in the message of 1036-1).

## Measured — do not measure again (evergreen only)

- **The node's vectors do NOT tell the kind of an activity** (23 Dec, MiniLM, 19 kinds with examples, 61 titles never shown): 30 right of 58, and every nonsense title got a kind. A kind is named by whoever reads the words (the router, the face, the secretary), never guessed by code.
- Haiku as the secretary, 2026-12-21 (the real task of Roma's run, a stand-in `projects`): it EXECUTES a clear numbered step (a buried
  conditional 0/2 → its own step 7/7) but JUDGES context badly (an «ALWAYS» step fired 3/5 times on messages with no purchase, pulled from
  the talk's history; the kind came as a sentence). Anchoring it to «the words quoted in this run's task» gave 6/6 and 0/6. A run costs
  $0.0035–0.005. Roma 3486: «инструкция в Хайко … минимально … действия … за счёт функции скриптов».
- Google Maps share links (2026-12-21, Roma's two samples; never store his home): `maps.app.goo.gl/…` → ONE 302; a pin → `maps.google.com/?q=<lat>,<lon>`;
  a business card → `?q=<name, address>&ftid=…` with NO coordinates (the page draws them by script — scraping Google is against its terms).
  OSM Nominatim `search?q=Leroy+Merlin+Adeje&format=jsonv2` found it (shop/doityourself, point, address); its policy (operations.osmfoundation.org):
  ≤ 1 req/s, an identifying User-Agent, attribution, cache results. Roma's place flow (3426): a QUESTION, buttons «📍 Да, я ещё здесь» ·
  «🗺 Уже уехал, пришлю метку» · «Не запоминать» (all web_app); the named place beats the track (he may write from a gas station).
- **The official Telegram plugin 0.0.7 drops every button press except its own `perm:` ones** (`~/.claude/plugins/cache/claude-plugins-official/telegram/0.0.7/server.ts:738`), and while an element's session runs only the plugin reads that bot (the kit's `telegram.cjs` `idleTick` yields): an element's button during a live session must be `web_app` or `url`, never a callback. Send/edit/delete from the node work alongside.
- **Models are aliases, never ids** (Roma 3582, 22 Dec: «хард кодом навсегда остался 5.5?»): the core and the template pass only
  `opus|sonnet|haiku` (matter-run MODELS, router-run, routing.json); Claude Code 2.1.354 (installed here 21 Dec 19:44, its CHANGELOG)
  made `opus` = Opus 5.6, `sonnet` = Sonnet 5.6, effort default medium on them; kub97's builder ran claude-opus-5-6 from 22 Dec 00:35,
  the secretary claude-haiku-5-5 (no Haiku 5.6). A process started earlier keeps its old binary (mine: 2.1.353 from 19:35 → Opus 5.5);
  `~/.claude.json` autoUpdates false, 2.1.355 out 22 Dec 05:44 (bug fixes). Read a run's real id in `logs/builds-<id>.jsonl`.
- Claude Code 2.1.353: `--effort` low|medium|high|xhigh|max (its help); the word «ultrathink» typed in a message raises the effort for ONE turn. Roma 3239/3241 named it for the router ladder: code → Sonnet → «не уверен» → one Opus max call (answered 3242).
- Claude Code 2.1.353 supports `updatedInput` in PreToolUse hooks (its own help text): a hook may rewrite a tool's input. Telegram facts of 19 Dec: `date_time` `r` live in the client (Bot API 9.5), bold yes, no text colour, a private bot chat prints no sender name, `deleteMessage` < 48 h.
- The storage and an element's picture, 912-7 (`logs/912-7-media-probe.mjs`): `visibility=private` is unreadable even by its owner
  (`/media/<id>/file` 404, no other door); the default `public` is read ONLY by the owner's key (another element 404, no key 401, not
  in another's list) — and the element's open route `/api/media/<id>/file` serves it to anyone holding the id.
- The thread search on the live graph, 912-2 (`logs/912-2-graph-probe.mjs`, space `probe-9122b`): the graph alone 10/13 paraphrases,
  bare «STO» → nothing even when the thread says STO, «с комодом» → the Lanzarote hotel; merged with the words layer 12/13 (miss: an
  English paraphrase of a Russian thread), outside 1/8 («рецепт борща» → graph noise, g2+w0 like true English hits — no clean cut);
  a card change re-sent with the same anchor: +0 chunks, a new event +1; the query answer's mark is `file_path` (`origin` = «node»).
- The graph (LightRAG 1.5.7, MiniLM-L12) on this node, 912-1: a query ≈ 3.5 s (p50 3529 ms, p95 3632 ms — a process per call); a
  repeated insert REPLACES an entity's description, CHUNKS accumulate; threshold 0.45: 11/12 paraphrases, 1/8 leaks (0.4: 11/12, 2/8;
  0.5: 10/12, 0/8); `graph-status` with the node data key lists no named spaces — count in `data/services/graph/spaces/<space>/`.
- Self-hosted Next sends a page `s-maxage=…, stale-while-revalidate=31535970` and a browser may SHOW its old copy for a year: since 969
  a deploy keeps the previous build's static one generation (core) and custom ≥ v0.3.295 sends documents `private, no-cache`; a build id
  marker `/_next/static/<id>/_buildManifest.js` tells whose files a server serves. zsh: never `path` as a variable (it is PATH).
- The Claude in Chrome extension has NO «activate tab»; several browsers are connected to this account — prefer eyes/Playwright.
- macOS has no `timeout`: a command wrapped in it never runs (RC=127) — read the real exit code of every check.
- `git commit -am` once swept a restored CLAUDE.md and a skill into a commit — explicit paths only (memory no-commit-am).
- The core listens on `localhost` (IPv6 too): `127.0.0.1:24680` may refuse — use `localhost:24680`.
- The node lives on its own domain throughsongs.com (the trycloudflare address died 2026-11-27); throughsongs.com times out from Vodafone
  Spain on match days (memory spain-cloudflare-ip-blocks); never restart the tunnel for it.
- A browser tab opened before an update keeps the OLD bundle: ask for ⌘R before judging a banner (2253 vs 2258).
- At a start before the network, GitHub is silent: the owner verdict now holds (queue b, 70f4fe28); if the system part was restored over
  work anyway — `npm run owner -- --fresh`, then `git checkout --` the restored files from HEAD.
