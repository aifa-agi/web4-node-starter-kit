# 1043-B. HQ 00 on a server works on the core's subscription: the design (1 January 2027, 17:20; no code yet)

**PUT ASIDE by Roma, 1 January, 17:13 (6744):** «Я не хочу сейчас решать задачу чтобы Личный Штаб не вводил свой пароль. Это явный сдвиг в сторону нашей основной задачи запустить браузер». Nothing of it is built until he says so; on a server the HQ signs in by itself.

**His words:** 6603 «когда пользователь устанавливает приложение должен всего один раз внести свою подписку»; 6727 «Личный Штаб … почти никогда не будет работать на своем компьютере … доделывать и тестировать на сервере».

## What is so today (read)
- Behind the wall the HQ runs as `fe-<id>`; the core's sign-in is a file of the node's user, 0600. `accountOf` → `none`: neither the HQ's agent nor Browser-use (born on a node, walled too) starts Claude.
- Anthropic, docs `chrome`: an API key or a long-lived token of `claude setup-token` does NOT drive Chrome; a full claude.ai sign-in is needed. Docs `authentication`: on Linux the sign-in is `.credentials.json`, 0600, in the config folder, and Claude Code renews it itself.
- Docs `legal-and-compliance`: no routing of requests through a plan on behalf of other users. HQ 00 is the architect's own, so its work is theirs; HQ 01 and on never come here.

## Two needs, two answers
| Need | Answer | Why |
|---|---|---|
| **B1. The browser's hands** | The run is started by the CORE, as the node's user, in an empty folder, with the closed list of Chrome tools alone: no files, no terminal, no MCP of anybody. HQ 00 asks a door of the core with its own key and the person's signed press; it gets the answer and the picture, never the sign-in | The sign-in does not cross the wall at all. The lock, the chair, the press and the run are in `e7xco` already (`own/`): the kit of part C, put at the core's side |
| **B2. The HQ's own agent** (face, matters, builder) | Open. (a) a token of `setup-token` given to the processes of HQ 00 alone: it cannot drive Chrome, which is good here, and can be taken back; but it asks for one more approval in the browser. (b) the same sign-in file shared with `fe-<id>`: two processes renew one file, and the whole sign-in lies with an element that reads strangers' letters and pages. My leaning: (a), asked for in the same sitting as the first sign-in | To be measured: how long the approval takes, whether a walled session starts on it with no question |

## Who may call B1
HQ 00 (`hq-number.cjs`) and an element of the project the architect named for it · never an app of its own, never HQ 01 and on (`furtherHq`), never a call from the internet (`fromInternet`) · `ELEMENT_DOORS` in the same commit. Control: HQ 01 → refused.

## Two places
| What is needed | Whose | By which road |
|---|---|---|
| The sign-in, the start of Claude Code | the core's, on the server | the node's user, never handed over |
| The Chrome, its tabs, what is in front | the person's | the extension, by the Claude account; `front: false` is the usual answer |
| The press | the person's | the signed press of the core, as today |

## The quick road to the first proof, no build
The test of `data/main-agent/files/fractera-ai-chrome-from-the-server.md` is made by the server's MAIN agent: it has the core's sign-in already. It answers the one thing everything stands on, a server acting in a Chrome far away, and needs none of B.

## Order
1. That test, when he sends it (held by 6731 until the update; nothing in it depends on the update: to be said to him with the next answer). 2. B1: the kit at the core's side, its door, tests with the controls, `prove:build-wall`, a core build by his yes. 3. B2 by measurement. 4. The custom template with the screens. 5. The release, the update, his walk on the server.

## Not proven
A server acting in a distant Chrome · a headless run as the node's user on Linux with these tools · B2 whole.
