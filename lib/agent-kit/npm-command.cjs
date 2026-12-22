'use strict'
// ONE WAY TO KNOW AN ELEMENT'S OWN COMMAND IN A SHELL LINE (node step 993-5, hole 5 — its second time). The models write npm the short way too —
// `npm run -s projects -- reply …`, `npm --silent run chat -- save …` — and patterns that wanted the literal `npm run projects --` missed it.
// ✗ 2026-12-22 11:04, kub97, Roma's real matter: the secretary answered with `npm run -s projects -- reply …`, the card went out, and the Stop
// hook of matter-answer.cjs held the run — «Your answer has not reached the person» — the same card would have come twice had the model obeyed;
// and `npm run -s chat -- save --role assistant` would have passed the very refusal that hook is for.
// `ownCommand(script, sub)` gives the SOURCE of a regular expression: npm's flags before `run` (with a value: `--prefix <dir>`), after it and
// after the script's name, the bare `--`, then `sub`; or the script's own file (`node scripts/<script>.mjs <sub>`). `sub` is a source too.

const VALUED = String.raw`(?:\s+--?[A-Za-z][\w-]*(?:=\S+)?(?:\s+(?!run\b)[^\s-]\S*)?)*`   // before `run`: a flag may carry a value
const FLAGS = String.raw`(?:\s+--?[A-Za-z][\w-]*(?:=\S+)?)*`                              // after it: flags alone, never the bare `--`

function ownCommand(script, sub = '') {
  return String.raw`(?:\bnpm${VALUED}\s+run${FLAGS}\s+${script}${FLAGS}\s+--|(?:^|[\s/"'])${script}\.mjs["']?)\s+${sub}`
}

module.exports = { ownCommand }
