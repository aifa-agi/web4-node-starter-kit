# 997 — The nature of a matter: an end or a rhythm, one growing result or a new one each time

**State:** a thought of Roma's to discuss, nothing is built and nothing is approved. Routed as C: checked 985 (Geochron's groups), 990 (the morning
question), 993 (the router, the start window) — each would USE these attributes, none owns them.

**Roma, 2026-12-22 12:08, Telegram 3618, verbatim:** «Мне сейчас пришла мысль в голову которую нельзя потерять пожалуйста где-нибудь её зафиксируй:
когда создаются проект важно определить будет ли он носить краткосрочный характер условно говоря ремонт ящика это проект который имеет несколько
событий которых есть дела будут разветвления но тем не менее у него есть конечная точка либо это будет проект циклический или повторяющийся например
регулярные исследования которые еженедельно возвращают артефакт также важно будет ли этот артефакт один то есть он будет внести себе прогрессирующую
результат например анализ посещаемости ресурсов, либо этот артефакт будет разным то есть для каждого недели будет создан свой репорт и этих
артефактов будет условно говоря неограниченное количество. Также я не понимаю сказать честно как-то вообще в принципе влияет на процесс запуска и на
то храним ли мы где-то такие атрибуты и характеристики для проекта на мой взгляд это важно как минимум обсудить и зафиксировать»

## What is true today (read in the template's code, 2026-12-22)

- A matter (`tg_nodes`) keeps: its place, title, state (open · waiting · done · cancelled), a summary, the next step and its calendar entry. **No word
  about its nature.** The only trace of a rhythm is `repeat` of a calendar entry (once · daily · weekly …), and the matter does not know it.
- An artifact written again with `--id` is overwritten (`UPDATE tg_artifacts SET body`): it can grow, but **last week's version is lost**. Without `--id`
  every run makes a new one. Nobody says which — the agent decides anew each time.
- The start does not depend on it: the router reads the kind of the work (a hint, a text, a plan, a research, a build), a place and a time.

## The two attributes his words name

1. **Nature:** it has an end («починить ящик») · it lives in a rhythm («каждую неделю»).
2. **Result:** one that grows (a site's traffic) · a new one every time (a weekly report).

## What each would change, by code (my leaning, for the talk)

- With an end — a goal, a last step, «готово»; the morning «Это дело ещё живо?» fits it. In a rhythm — it is never asked «закрыть?»: the code watches a
  missed turn instead («на этой неделе отчёта не было»).
- One growing result — the same artifact is updated, its earlier versions kept, the person hears what changed. A new one every time — the artifacts of the
  matter stand as a series by date.
- Geochron: an end gives a deadline, a rhythm — a window that repeats in the day.
- Set at the birth, in the same start window: read from the person's words («еженедельно» → a rhythm), corrected with one press; changed later in the matter.

## Open for him

- Who decides at the birth: the code reads it from his words and he corrects — or the window asks every time.
- «Проект» and «дело»: in his words of 17 December a project holds matters; here he calls «ремонт ящика» a project. Today it is one matter with steps and
  branches. Is the attribute the matter's, the project's, or both?
