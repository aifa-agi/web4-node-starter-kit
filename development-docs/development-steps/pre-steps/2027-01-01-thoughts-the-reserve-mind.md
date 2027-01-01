# Thoughts aloud: the HQ goes on when the subscription is at its limit (Roma, 2027-01-01) — A TALK, NOT STARTED

**His words, 6856 (20:35):** «правильно будет наоборот сделать если подписка у Anthropic закончилась например потому что лимит то вернуть
ответ через OpenAI … построить все диалоги для нашего чата и теоретически все кроме строителя … нон-стоп работы над проектами? … артефакты
они могут быть построены в какой степени без использования Anthropic Claude Code Agent? … тревожный баннер красного цвета … скрывает весь
экран а вместо этого он мог бы остаться тонкой плашкой … строительные процессы будут остановлены … и возобновятся после возобновления
подписки. Управление проектами, и память продолжит работать на моделях openАИ … сделать задел на будущее и для мощных компьютеров сделать
третий резервный режим работы на собственной локальной модели».

## What the code says today
- **Heads** (both routers, the ordinary question, planner, reader, people, all of the mail's, the memory's parse): a bare call, words in,
  one line of JSON out, no tools (`lib/agent-kit/router-run.cjs`, `decide-run.cjs`; Haiku and Sonnet). One start for all of them, and a
  bench with cases and a receipt for each pack (`scripts/router-bench.mjs`, `quick-bench.mjs`, `engine-bench.mjs`).
- **The executor of a matter, the secretary, the cover, the face of the HQ**: a Claude Code run with tools, its own conversation
  (`matter-run.cjs`, `matter.md`). It acts by the commands of the element (`projects`, `chat`, `calendar`).
- **An artifact** is words put into a fixed frame by a command, never a build (`matter.md` rule 3, step 998).
- **The builder**: Claude Code on Opus. **The hands in the browser**: the extension of Claude.

## What moves, and how hard
| Part | On OpenAI | Why |
|---|---|---|
| heads, memory | yes | text in, JSON out; the same benches judge another model |
| simple artifacts: a plan, a list, a text, a table | yes | one call, the frame is ours |
| the executor: reads the matter, a file, a letter, searches, writes back | yes, with work | needs its own small loop with a closed list of our commands, or the agent of OpenAI (Codex) |
| complex artifacts with code inside | partly | quality unproven |
| the builder, the browser | no, they wait | the agent of Claude, its extension |

## Where it hurts
1. The packs were tuned on Claude: every one is measured anew on the other model before it is let in.
2. The talk of an executor lives in Claude's own records; the other model starts from the matter itself (`brief`, the last 30 lines), and
   what the reserve did must be written into the matter so that Claude finds it after the limit.
3. Money: the subscription is paid, the key pays for every call. Consent once, a ceiling for a day, the price seen (the ledger is there).
4. Another company reads the person's matters and letters: a consent said plainly.
5. The switch: by the known limit beforehand, not after a failed call; no flapping; an act done once is never done twice.
6. Claude Code itself is never pointed at a foreign model: Anthropic «doesn't support routing Claude Code to non-Claude models through any
   gateway» (code.claude.com/docs/en/llm-gateway, read that day). So the reserve is a road of our own.

## The price (OpenAI's page, read that day; standard, per million, in / out)
gpt-6-luna $0.10 / $0.50 · gpt-6.1-terra $1 / $5 · gpt-6.2-sol $2 / $10. The memory's 19 parses on luna cost $0.0005 to 0.0009 each.

## The third rung, a local model
The same door, a third address. gpt-oss 20B is a file of 14 GB, 120B of 65 GB (ollama.com/library/gpt-oss). Ollama asks for 64 thousand tokens
of context for agents and gives 4 thousand below 24 GB of video memory (docs.ollama.com/context-length). This Mac, Intel i7-6820HQ with
16 GB, is not for it. A strong machine: the heads first, the executor later. The vectors are local already.

## The order proposed
0. The benches of today run through OpenAI's models: a proof before any code. Needs a valid key.
1. One door «think» with a list: the subscription → OpenAI → (later) local. The heads and the memory go through it.
2. The thin plate in the place of the red screen, drawn first.
3. The executor of the reserve and the simple artifacts.
4. The local rung.
The red screen's own text and place were not looked at: his words are taken for it.

## 6858 (20:41): could one of the servers of fractera.ai/ru/launch/managed-ai-agent-server run such a model?
The page names six (8, 12, 24, 48, 64, 96 GB; 4 to 18 cores; 167 to 1133 $ a year without the copies), no graphics card on any. gpt-oss-20b
needs about 16 GB and calls functions (huggingface.co/openai/gpt-oss-20b). It fits from 48 GB up beside a node, 24 GB is the edge.
The speed on a processor is MY ESTIMATE, not a measurement: a parse of the memory 1.5 to 3 minutes, a matter 10 minutes and more. So: work
at night and the last reserve, not the live chat. 48 GB costs 422 $ a year more than 12 GB, about 600 thousand parses on gpt-6-luna.
Offered: the prices of servers with a graphics card. Told him: the page says «Оплата откроется 1 января» and still «Скоро» on that day.
