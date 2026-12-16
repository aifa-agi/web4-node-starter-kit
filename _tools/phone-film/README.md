# phone-film — an animated phone that plays a scenario (node step 980)

What it gives: a phone (or only its screen) that plays a person's work with their agent in Telegram, in a loop — a voice note, typed
text, the dots, the agent's words, matter cards, choice cards that dissolve, reminders and warnings with a picture, a press that lights
a button, the Telegram Mini App with buttons, a list, a confirmation, a scrolled message and a matter's chat. Roma, Telegram 1707–1735.

| File | Role |
|---|---|
| `types/phone-film.ts` | the scenario's shape; `checkScenario` (names the first bad step), `timelineOf`, `stateAt(scenario, t, loop)` — pure |
| `client/phone-film.client.tsx` | `PhoneFilm` (default; the clock and the loop; `at` freezes a still, `frame={false}` draws only the screen) and `FilmCard` (one card alone) |
| `client/film-screen.tsx` | the screen at one moment: the feed anchored to the bottom, the field, the Mini App sheet |
| `client/film-cards.tsx` | the voice note, a bubble, the dots, the buttons and every card kind |
| `client/phone-film.module.css` | the look: the film's own roles `--film-*` (Telegram's dark chat by default) |
| `types/routing.ts` · `client/routing.client.tsx` | the scene «one message, several matters» (`FilmRouting`): typed text, a marker, callouts, cards that fall like a deck and show what became of each |
| `types/fork.ts` · `client/fork.client.tsx` | the scene «a model for every matter» (`FilmFork`): a track with points, cards that unroll over one another, the models lit like neon |
| `types/plan.ts` · `client/plan.client.tsx` · `client/plan-draw.ts` · `client/plan.module.css` | the scene «every matter has its own time» (`FilmPlan`): a scale of days over a canvas of matters, a line «now» that stands while the tape runs |
| `types/anatomy.ts` · `client/anatomy.client.tsx` · `client/anatomy-parts.tsx` · `client/anatomy-draw.ts` · `client/anatomy.module.css` | the scene «what a matter is made of» (`FilmAnatomy`): a card opens into named layers, its buttons open an artifact on a tablet, a printed sheet, the matter's own chat |
| `client/chat-card.tsx` · `client/chat-card.module.css` | `ChatCard`: Telegram's dark chat as one still card, every word a skeleton |
| `types/motion.ts` · `client/scene-clock.ts` · `client/chat-phone.tsx` · `client/routing-draw.ts` · `client/scene.module.css` | the scenes' motions, clock, phone, layers and look |
| `../../scripts/phone-film.mjs` | the stills: key frames per step, one moment (`--at`) or one card (`--card`), PNG, no model |

Use: `<PhoneFilm scenario={film} />` in a client island over a static page. A scenario is data:
`{ step: 2000, pause: 1000, zoom: 0.78, words: { close, placeholder }, scenes: [{ name, steps: [{ do: "voice", text }, { do: "dots" },
{ do: "card", id, card }, { do: "press", on: id | "miniapp", label }, …] } | { name, variants: [[…], […]] }] }` — a scene with
variants plays its next variant on every loop. Every word and picture comes from the caller; a matter card without its cover is refused.

Scenes (1.6.0, for a phone's page too since 1.7.0): `<FilmRouting scenario={s} />` and `<FilmFork scenario={s} />` take ONE scenario — the phrase and its matters, each with its own
words of the phrase, colour, step, outcome, card (`was` — the card before the phrase reached it; `grows` — a part of its cover that grows) and
model. `checkRouting` names the first wrong thing. A scene starts from its beginning when it comes before the eyes, stands still while nobody
looks, moves only transforms and opacities, and shows one clear moment to a person who asked for no motion. `at` freezes it.
Its room decides the layout: under 480 px the narrow one (350 × 640, up to 1.15 of it), else the wide one (590 × 656); the parent gives the
width and needs no height, and no `perspective` of its own. Gists of one length keep the cards of the fork equal. Both languages of the
example: `scenarios/fractera-routing/routing.json`, `routing.en.json` (a snippet's picture carries its title, so the pictures go in pairs).

The plan (1.8.0): `<FilmPlan scenario={plan} />` takes `{ days, hours: [9, 20], now, till, lanes, fresh, message, twelve? }` — a moment is
`[day, hour]` (0 — today, −3 — three days ago), the night between the hours drawn is folded into a narrow band. A lane with `hero` is a matter
of this message: its name flashes with `since`, a callout tells its task at `dot`; give the first lane and the last but one SEEN (the 7th of
8). `fresh` is the new matter: two dots, made and its hour; `message` — the card that falls out of the line when the tape reaches it.
`checkPlan` names the first wrong thing. Example in both languages: `scenarios/fractera-plan/plan.json`, `plan.en.json`.

The anatomy (1.9.0): `<FilmAnatomy scenario={a} />` takes `{ color, backdrop?, card, parts, artifact, paper, chat, common }` — `card` is the real
card of a matter with its model's line and BOTH buttons (the chat, then the artifacts) and a gist of two lines; `parts` — eight names of its
layers with their meaning; `artifact.groups` — up to three groups of three options, `pick` is the one chosen; `paper` — a line for every
group; `backdrop` — a see-through picture behind everything. `checkAnatomy` names the first wrong thing. Example in both languages with its
pictures: `scenarios/fractera-anatomy/`.
`scenarios/fractera-beach/` — the evening on Playa de Fañabé drawn by code (`beach.webp` 2000 × 1250, `beach-phone.webp` the same cut for a phone), the
background of a landing's last screen; its left half is quiet, words stand there.
`<ChatCard title sub mark />` is a server component with no script: it fills the width it is given (277 : 364), or a parent that has a height.

Build cost: nothing at runtime but React; no network, no model. The pictures (covers, maps, previews) are files drawn once.
Caching: the scenario and its pictures are static files of the page that uses it.

Proof: `node scripts/phone-film.test.mjs` (the rules, with negatives); `node scripts/phone-film.mjs <scenario.json>` — the frames looked at.
Example: `logs/980-hero/hero/hero.json` (the landing's hero, built by `logs/980-hero/build-hero.mjs` from the real 971 cards).

## The round button (1.10.0)

Every film has a round see-through button at its bottom right (Roma, Telegram 1908, 1911): it stops the film where it is, keeps that moment
when the film leaves the eyes and comes back, and plays it on from there. Its look is the film button of design.fractera.ai: 46 px, white
at 14 % (26 % on hover), a ring of 1.5 px. Its words come with the scenario, `controls: { "pause": "…", "play": "…" }`; a scenario without
them has no button, and a still (`at`) never has one. The scene itself is `aria-hidden`; the button beside it is a real control.

- `FilmRouting`, `FilmFork`, `FilmPlan`, `FilmAnatomy` draw their own button.
- The hero's `PhoneFilm` often stands inside the page's own phone, so the page puts `<FilmHeroPause words={scenario.controls} />` where it
  wants (it is placed absolutely: right −6 px, bottom −12 px of its positioned parent); the hero's film and `FilmSwarm` both stand still
  while it holds them. `FilmPause` is the same button for a page that keeps its own state.
- A person who asked for no motion sees no button under the scenes: they do not play.

«What a matter is made of» since 1.10.0 (Roma 1896, 1898): the tablet, the printed sheet and the phone lean flat (a turn and a slant,
no depth), so Safari cannot lay the sheet through the tablet or the backdrop over the phone; no sheets fly out of the pressed button, and
the common chat with its flying pieces is gone. The scenario lost `color` and `common`.
