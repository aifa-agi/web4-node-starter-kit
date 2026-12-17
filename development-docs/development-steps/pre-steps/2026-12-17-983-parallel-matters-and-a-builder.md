# 983 (pre-step, a TALK — nothing ordered) — matters in parallel, a builder beside the chat

**His words (Telegram, 2026-12-17, verbatim):**

> 1993: …события в основном чате не могут ни проги с делами понимаешь о чем говорю? И теперь у нас каждое дело имеет как я понимаю независимого агента разработки так это или не так каждый может работать без своей модели как это или не так?Контекста доделала не попадает в контекст другого дела так это или не так
> 1999: А если ты говоришь что дела идут по очереди при этом контекст не пересекается то как же тогда модель помнит о чем она думал раньше?
> 2001: Скажи а почему дела не могут выполняться параллельно это связано с нашими ограничениями на мульти агент Ную разработку только по этой причине
> 2003: Ладно по поводу параллельной работы разных дел мы поговорим немножко позже а сейчас я хочу спросить про разработку. Если сейчас пользователь беседуют в чате может ли одновременно с этим идти не только дело но и строительство? Или сейчас мы зажаты ограничения потому что ещё это не разработали а разработали только параллельно работу агенты и дело?

**Facts (read in code):** one matter's run at a time per element (`matter-run.cjs`, 968 «One slot by default»: the limit, RAM 195–313 MB); each has its own transcript
(`--session-id` / `--resume`), no memory hooks, its own model. The chat and a build are ONE session (the face; the kind-split sessions were removed, 910-2).

**A hole between two laws:** the router's law (element instruction) hands `--kind build` to a matter's executor; `matter.md` §5 forbids it any code. Not seen live.

**What I proposed, waits for him:** (a) two slots, more or one by the limit's remainder, never the same matter twice — put off by him («немножко позже»); (b) a builder: its own
session and its own copy of the code (a git worktree), merged after its checks, one build at a time per element, the chat hands it the words and stays free, a card tells the progress.

> 2005, 02:19: Да это именно то о чем я с тобой говорил получается что у нас минимум стройка + чат +1 дело должны идти параллельно, верно?

**Agreed (2006 said back):** three places at once, each with its own memory — the chat (always answers, hands work out), ONE builder in its own copy of the code, ONE matter (the rest queue).
Only the builder is missing. Near the end of the limit they give way in this order: the builder, the matter, the chat last. Asked: shall I write the plan; code only after his «да» on it.

> 2007, 02:24: Зафиксируй план сбрасывай контекст ещё раз проверь детальный план и запускаю разработку

The plan is fixed: `new-steps/983/` (main + nine substeps). Found while writing it: the matter's run on a server stops the chat (F1 there).
