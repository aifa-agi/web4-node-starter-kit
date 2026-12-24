# Current steps — where the work stands right now

Read first in every session, before any plan and before any code; rewritten in place, never appended as a chronicle — **at most ~150
lines** (Roma 2026-11-27, Telegram 1731: «то что он разросся это плохо то что он работает это хорошо»). Updated by EVENT: the person's
decision (verbatim, at once), a fact that is expensive to measure again, a commit (its hash), a defect found on the way, the start of a
long or irreversible operation (before it), a changed next action. A section that stopped being true is deleted, not kept: the full
history of this file is git (`git log -p -- development-docs/development-steps/current-steps.md`; the last long version before this trim
is commit `37ad9cbf`). How steps are planned, proven and closed — skill `use-development-steps`.

**Open from before 6 Dec:** 915-4 and 915-6 (the archive), 913 (material the person sends → our own skill); the rest is in git, commit 37ad9cbf and later.

## Letter to my next session — THE CURRENT ONE (2026-12-24 14:45, PART 11 IS APPROVED; last read 4270)

**THE EFFORT:** HIGH (his 4122, 4037), elements and builders too; no ultracode, me alone. `data/node/build-mode.json` = high through 25 Dec. The secretary and the router keep the light models of their roles.
**The limit of the earlier account, 13:36: 5 h 82 % (reset 16:40), the week 55 % (reset 25 Dec 11:00) — measure again.** 4184: «Токены есть я дам доступ , продолжай как будто у тебя нет предела». HIS TRIAL LIVES ON THE SAME LIMIT: before 16:40 only light work beside it.

**🔒 STEP 1011 — HIS «ДА» IS GIVEN (4177).** All of it: `new-steps/1011-the-planner-speaks-first.md` («THE PLAN», «AFTER THE PLAN» — 4159 whom and by what, 4160 a site's form, 4167 answers in the spam, 4173 four natives on every server). Parts 1–6 DONE (`completed-steps/1011-1.md` … `1011-6.md`), and
**RELEASE A IS DONE, 24 Dec 13:33:** custom v0.3.332 (0e1878d), native v0.1.112 (33e520c) on GitHub and pinned; the core build 8e50eb754 (carries 1003, 1007-1, 1008-1, 1008-2, the ears, the door `/api/agents/decide`); «Рома 2» on 330a5f1, taken and deployed.
Proven live: 23 matters and 135 records equal field by field before and after (`logs/1011/dump.mjs`, copies in `logs/1011/before-0332/b`, `after-0332`); 6 matters and 13 events taken in at 13:32:50 by the SECOND SERVER OF THE DEPLOY, so the live log has no line «taken in» (ask `tg_facts` through kub97, not the log); the planner's live door 6.9 s with the right question; four screens at 390 px (`logs/1011/live-0332/`).
NOT proven: a real message of his with the buttons in Telegram, his phone.

**⚠ HIS TRIAL FAILED, 24 Dec 13:43–13:46 (4233 «Если что мы приехали в полную жопу»; answered 4236, the repair promised there).** His words to «Рома 2»: «В субботу хочу сделать барбекью нужно подумать кого позвать и закупить продукты», then «Это что ещё за странный адреса прежде чем предлагать какие-то адреса ты же должен узнать у меня где я живу вот я сейчас дома у тебя есть этот адрес». Found (matter `my1m410k5d008edd`, `logs/1011/trial-4233/`, out of git):
a) `tg_my_places` holds NO home, only «Мебельная мастерская» — `placesFor` (lib/engine/choices.mjs) searched the whole island with `near: null`; b) his complaint became «✅ …» under the question, the planner asked «где?» again, he pressed Hipertrebol; c) «Когда? «Решить, кого позвать»» with 14:00 — a thing to decide got an hour.
THE REPAIR (custom template, branch `w-1011-planner`, then a release and his «да» to nothing but the deploy): 1) no home → no shop from the map; «🏠 Я сейчас дома» opens the place screen, the home kept → the shops near it are asked; 2) words after which the same thing is asked again are no answer: no «✅»; 3) what is only to be decided («кого позвать») is asked by its essence, never «когда?». Proof on his two phrases, live heads after 16:40.
**🔒 HIS «ДА» TO THE WORK — 4270, 24 Dec 14:42: «Все согласовано запускаю в работу». NEXT ACTION: PART 11, the planner's own chat** — the plan file 1011, section «PART 11» (its six points, proofs, what to measure first). The engine's repair d60a6d28 is its base (17 samples, types 0; the whole bench of the planner on real heads NOT run). It goes BEFORE the mail. Promised to him: live stills of the real code before anything goes into «Рома 2», and his «да» to that. The last read message — 4270.
**WHERE PART 11 STANDS, 15:35:** the plan file from «Built (24 Dec 15:25)» to its end — read his 4274–4286 there. The engine is done with a scripted head (template e0737664, 20 of 20), A DAY IS A MATTER (4285): the button «План» opens the chat of the day `day-YYYY-MM-DD`, the released scale of hours is its artifact «День по часам»; no page `tg/planner`. The core's half waits in `data/workshop/core-1345`, branch `w-1011-11` (never edit the packs in the root: the live core reads them from the disk). NEXT: 1) three stills to him (the chat today, «День по часам» out of it, Saturday with the card) — offered in 4284; 2) the past occasion first, «Повторим?» (4274: his «да» is still awaited), 3) the door `tg/api/plan` and the screen; real heads after 20:00.
**THE LIMIT, 14:58: the week 99 % (reset TODAY 20:00).** Real heads only after it. A stop on the way — go on after 20:00 from the last commit.
**PART 7 IS BEGUN:** `data/workshop/fractera-mail-starter` (local, no remote; a WIP commit): `lib/mail/` (hosts, box, letter, send, look, whose, think, words), the door `/api/mailbox`, `jobs.mjs` grew `look`, `of`, `give`/`lang`/`jobs` in ctx, `callers.mjs` — `free` (all three go to the native template too). `node lib/mail/mail.test.mjs`: 13 of 15; red — 9 (after a broken line the letter goes again; my GUESS, not checked: the test server's `code` on a dropped socket is taken for «never reached») and 12 (the second letter of a talk). The look has no timer: the engine's question about its job is the look. LEFT: the tests, the packs `mail-out`, `mail-in` in the core (`decide-run.cjs` PACKS), a window with address + password, `lang` and `looked` in the engine's `natives()`, README, a page, a release.
**DONE BEFORE (the trial of 13:43 was watched; not again):** 1) in the background, first of all: `node logs/1009/trial-watch.mjs 2026-12-24T13:38:00Z 90` — it waits for his words to «Рома 2». I offered him «В субботу до обеда закупить продукты для барбекю» (tomorrow is Christmas, the shops are closed: the planner knows NO opening hours or holidays until 8a) and «Напомни завтра в 8 утра полить цветы» (one line, no matter).
What went wrong goes to its owner (the router's and the planner's packs — the core; screens and commands — the template). All right → close 1006, 1009, 1010, 1003, 1008 with their summaries.
2) **PART 7, THE MAIL** (the plan's row 7, 4159, 4167): a native element in a repository of its own, born from v0.1.112, its `lib/jobs/`; a job's item is `{ id, from, to, name?, text, at, spam? }`, `to` — the address of ours it answers, proven by the mail; the instrument sends and returns `{ wait }`, answers go in by `give`, the input comes with `answers: true`; a letter from somebody we did not write to is only told. ONLY HIS: money for a mailbox — one card, when the code asks for it, not before.
At his next word of his own turn: 4213 (a mailer on Resend beside part 7) and 4215 (a voice and a Gemini element among the preinstalled; «поговорим позже») go into the plan's rows.
3) RELEASE B also carries the neighbours' list on a server (`development-docs/BACKLOG.md`, the last entry).

**Left by the parts:** the sealed instruction's «activities», Geochron's texts — part 9; the card's three buttons, «План +», the cross, the feed — part 10; a voice note and a photo go to the face; `npm run hq` proposes by the start window. `element-instruction.src.md` stands at its ratchet, 52585 bytes: a line in needs a line out.
**Benches:** `node lib/engine/planner.test.mjs 1/6`, `forks.test.mjs 1/4`, `SHARD=1/3 … acts|loop.test.mjs`; real heads — `node logs/1011/{planner,forks,acts,loop}-live.mjs <worktree>` (30–70 s, cents); the packs — `node scripts/engine-bench.mjs planner|reader --lanes 8`; the whole road — `case-4088.mjs … seed`, `DECIDE=1 FAKE_TG=… EL=… WHO=k9u76 NODE_OPTIONS="--import …/fake-tg.mjs" node logs/1006/serve.mjs <worktree> <data> start` (needs `.next-probe`: `NEXT_DIST_DIR=.next-probe npx next build`, then `git checkout -- tsconfig.json`), `node logs/1011/hook-live.mjs <worktree> <el> <data>`; pictures — `logs/1009/look.mjs`.
**Checks:** the prebuild in lanes `node logs/lanes.mjs <dir> <log>` (43–72 s the template, 131–214 s the core) and `npm run check:types`, both in the background; a release: `npm run template -- release <kind> <version> --dry` to its end on the very commit, and before it all tests with `SHIFT_DAYS=3 NODE_OPTIONS="--import scripts/clock-shift.mjs"`, four at a time (one minute).
**Rules paid for:** a new door of the Mini App is named in `scripts/check-routes.mjs` AND `OWN-SERVICE-PROPS/A2A-CARD.json`; a door of the CORE for elements — in `lib/node/element-doors.mjs` (the trap of 24 Dec in `server-wall`) · a shared skill has its source in `lib/instructions/skills/…/SKILL.src.md`, `npm run instruction:element -- element <worktree>` writes it · a file's age is never proof that nobody holds it.
✗ **News for a waiting card — `npm run ask-person -- reword <id> "…"`, never `again`** (its window prints it red; 4177). · Never asked again: did he close «Посмотреть на телефоне чек-лист крана» (4117). · 🔒 In ONE turn only my last text message stays; one with files always stays.
**Decided by me in the plan, he did not refuse:** the first button «Дело» · a kettle is a line of the day · the window «В работу / Позже / Обсудить» goes away.

**GitHub keys:** kub97's …HOoU ends 23 Jan 2027; Geochron's …FkwO ends 27 Dec, no repository is bound to it.
**1008-2** («Вернуть» brings back the CODE of the version before by a new commit) and 1008-1 (the deployment window) are LIVE since this build; not yet pressed by anybody. LEFT of 1008: R8 (words lead to the card; sections 4 and 6 are sealed: his word), R10 (a preview, «Развернуть ядро», the node's update in the same window). 1007-2 — the live proof on the next change of an account.
**1004:** OWED 1004-2 — the native template, 1004-3 — the core (`components/shell/` ONE source for the three). **1005** (3955): an element's reminder joins the one card «Уведомления от элементов». **1003:** point 3 NOT BUILT. **1000's landing section** is stopped (4056). **1006:** 7 and 8 are carried by 1009. The map is held for k9u76 — `release` it at the end of the cycle.
**DEFECTS, queue:** the boundary guard asked me five times about the builder's OWN `tool-results` — a wider door is Roma's word: propose it.
**WHERE THIS SESSION STANDS:** look at `pwd` first — an environment update moves the working folder. The core's commands by absolute paths (`npm --prefix <root> run …`, `git -C <root>`), the template's by `git -C <worktree>`; the worktree of the template — `data/workshop/custom-993-10-11`, branch `w-1011-planner` (behind main by the snapshot 0e1878d).

**Bot:** @Fractera_build_mc47x_bot, chat 9296863226 (Roma). «Герон»/«геохром» = Геохрон, «кран» ↔ «экран», «лизинг» = лендинг. **OUR TERMS ONLY:** маршрутизатор · строитель · секретарь · дело · Личный Штаб; his matters
live in kub97 = «Рома 2». **HIS STANDING WORDS:** 3607 «Ты у меня не спрашивай что тебе начать а просто делай и показывай работу …»; 3829 «Ни один агент я должен простаивать ни минуты, период бесплатных токенов ограничен до 25 декабря …»; the effort — 4037 above.

**⚠ THE SUBSCRIPTION:** What ate it: whole benches of the router at max effort, whole files read, a window over half. After a change of the account everybody wakes by itself now (1007-1, live since 24 Dec, not yet seen): look at `npm run where`, else `node logs/1007/builder-again.mjs kub97`.

**THE LANDING'S SECTION «Один день, три кнопки»** — handed to fractera.ai's agent by a temporary public repository, deleted 23 Dec 16:51 (4059–4071); it is NOT put on Geochron's page (4056). The original: `data/services/s1f03/day-three-buttons/` (README.md, tour.html, manifest.json,
`web/`), my tools `logs/1006/tour/` (`shoot.mjs`, `page.mjs`, `still.mjs`, `film-parts.mjs`), the bench: `node logs/1006/seed.mjs <worktree> $S/el $S/day-data` (`BOAT=14:00`), then `EL=$S/el WHO=k9u76 node logs/1006/serve.mjs <worktree> $S/day-data start` in the background, port 25601.

Our old talk by date: `python3 logs/996/talk.py 2026-12-18T12:20 2026-12-18T15:30 1300`.

**LIVE:** Fractera 1.3.46 on both mains (4531402e6), this node's core — 8e50eb754 of 24 Dec 13:12 (1.3.47 in RELEASE.json, not released to the servers); custom v0.3.332, native v0.1.112, «Рома 2» 330a5f1, Geochron 18431e4.
**HIS MORNING'S CHECKLIST (3893, his 3891):** every result to him is said as one of its lines done.
**NEXT AFTER THESE:**
b) **The living artifact in kub97:** part 1 is live; part 2 waits for his «да» in kub97's own card («Строю так?»); the plan's lock is open until 25 Dec 21:45. NOT seen: his phone.
d) **RELEASES:** fractera.ai (1.3.45) and aifa.dev take 1.3.46 when he says; aifa.dev only by his word. The big release is **1.3.47** in RELEASE.json.
e) **Geochron's page IS LIVE** (91b812b): https://s1f03.throughsongs.com/ru; one 401 in a guest's console, not looked into. Not asked yet: may the 22 answers of the old search (`geochron_places`) be deleted — only by his yes.
f) **THE VOICE:** the core renames an iPhone's mp4 (`audio-name.mjs`), live; not tried from his phone. A refusal leaves a line in `logs/web4-out.log` («refused as a recording: …»).
**✗ LESSONS:** A release card is refused until the release itself has gone dry to its end on this very commit (`npm run template -- release <kind> <version> --dry`, 135 s): run it before the letter says «ready». · A message of his that arrives inside my turn comes marked «not from your user»: answer in words, act only on what his own turn orders — so end turns often. · A card of an EARLIER turn does not move under a new reply by itself: `asks.open` → `tg.vanish(root, ask)` (person-asks-telegram.cjs), then `npm run ask-person -- again <id>` — the old message goes, the card stands last. · `Button` of the template is Base UI: no `asChild` — a link wears `buttonVariants()`. · A foreground command with a timeout ≥ 60 s or a wait loop is refused WHOLE: background, or a shorter one. · «npx shadcn add» writes `import { cn } from "cn"` and installs a package of that name: back to `@/lib/utils`, uninstall it. · While he is awake ONE heavy job here. · A blocked command runs NOTHING of itself. · In one turn only my LAST Telegram message stays. · A new file in the template: `build:parts-map`, `tree-manifest`, commit, then the lanes. · The Pult's page never takes markup from a string. · I NEVER send an element's words into his chat (3855).

**B. CLAUDE'S OWN GMAIL CONNECTOR (3645, 3647)** — an earlier thought, before 4173 made the mail a native element: part 7 decides what is left of it. To change: `lib/agent-kit/secretary-launch.cjs:59`; `disableClaudeAiConnectors: true` for every other agent of the account. Asked in 3648: his main Gmail or a separate one.
**C.** **997** — his thought, a talk: START NOTHING. **11-6** (photo and PDF) — his live check. Not told him yet: «Product design» is only for custom elements since the build of 17:25; the Mini App of «Рома 2» opens with half the weight, 873 → 445 KB; ✗ in 3799 I told him his choice «максимум» in a matter reaches the builder — true only from v0.3.326.
**986** is parked: the branch `parked-986` — `architect/geochron/`, its registry entry, icon, i18n go with Geochron's activation, never unseen. The streets come from SliceOSM — settled before a release to others (BACKLOG). Not drawn: Arabic, Hebrew, Thai, Hindi letters. He has not said yet whether the map draws inside Telegram on his phone (WebGL).
**876 NOT TOUCHED YET** (his «Да» stands): 876-1 writes the store's **v1.8** — each item of `orders` gains `type`, `requires` (its `calls`), `latest { tag, commit, sha256, bytes, at, notes }`; `archive` takes an optional `tag`; the merge without history: a commit of the kept base tree, ours over it, theirs over it, `git merge` in a temporary worktree. The store's half — a letter to fractera.ai's agent.
**LIVE BUT NOT YET SEEN ON HIS OWN WORDS** (kub97, the core of 17:25): `watch-live.mjs`; a secretary run with no `projects brief`/`chat load` (item 8), a time ahead → «set by code» (item 7), the question in the matter's chat, the listeners (item 11, `new-steps/993/993-10.md`). The summaries 11-4, 11-5 are written when seen.
**Defects of ours, queue (a wider door of a guard is Roma's word — propose):** `check:boundary-hook` run in the main root is red on 11 samples because the plan lock answers first for the sample element: run it in a worktree; the guard of 946 reads a letter's prose in a heredoc as a wait loop. The panel's «Изоляция» says «Нет» on a server with the wall (`lib/node-state/measure.ts` knows only a container) — with 1.3.47. A session that hung after a build's return takes no task: `close`, a few seconds, `offer`/`task` again.
**WHERE I WORK:** the core's root, branch `main`; worktrees `core-signin` (branch `w-1008-r7`, free), `core-1345` (free), `custom-993-10-11` (branches `w-984-day`, `w-1004-day-only`). Files of `WEB4-ITEMS/**` are closed to me by any tool.
**Clues:** a job of ~60 s and more → run_in_background; the prebuild in lanes: `node logs/lanes.mjs <dir> <log>` (131–214 s for the core; red there by the place alone: `build-shell-kit`), a red one again alone; a letter — by a file in the scratchpad, then a short splice; a path with `[lang]` goes whole, `git --literal-pathspecs add`; no recursive grep or find from the root — `git grep`; the words guard of the
template refuses «block» for a section; zsh does not split `$R` with spaces into a command. `npm run check:types` before every build and every release: no prebuild runs it. A Telegram word that arrives MID-TURN is answered at the task's end; end turns often, never silent for long (3782). A decision that changes an element's work goes to the element first.
**My own reset:** this letter + `npm run done -- --note`, then `npm run session -- clear --continue`.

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
**Facts:** `claude auth status` → `email` (the agent's own Claude account; on a server each element its own); recall by meaning MIN_SCORE
0.4 (expected 0.451–0.692, unrelated ≤0.348), 0.12–0.19 s per message; working-process laws file = `.claude/modes/work.md` (32 lines);
the store's `forget` door erases a node's messages/bookmarks — never reuse that name.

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
- Claude Code 2.1.353: `--effort` low|medium|high|xhigh|max (its help); the word «ultrathink» typed in a message raises the effort for ONE turn (binary identifiers `ultrathink_effort`, `ultrathinkTypedRaises`, `perTurnEffortActive`; grep the 316 MB binary by `grep -a -b -o` + `dd` at the offset — a regex with leading context runs for minutes). Roma 3239/3241 named it for the router ladder: code → Sonnet → «не уверен» → one Opus max call (answered 3242).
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
