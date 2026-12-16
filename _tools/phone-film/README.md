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
| `../../scripts/phone-film.mjs` | the stills: key frames per step, one moment (`--at`) or one card (`--card`), PNG, no model |

Use: `<PhoneFilm scenario={film} />` in a client island over a static page. A scenario is data:
`{ step: 2000, pause: 1000, zoom: 0.78, words: { close, placeholder }, scenes: [{ name, steps: [{ do: "voice", text }, { do: "dots" },
{ do: "card", id, card }, { do: "press", on: id | "miniapp", label }, …] } | { name, variants: [[…], […]] }] }` — a scene with
variants plays its next variant on every loop. Every word and picture comes from the caller; a matter card without its cover is refused.

Build cost: nothing at runtime but React; no network, no model. The pictures (covers, maps, previews) are files drawn once.
Caching: the scenario and its pictures are static files of the page that uses it.

Proof: `node scripts/phone-film.test.mjs` (the rules, with negatives); `node scripts/phone-film.mjs <scenario.json>` — the frames looked at.
Example: `logs/980-hero/hero/hero.json` (the landing's hero, built by `logs/980-hero/build-hero.mjs` from the real 971 cards).
