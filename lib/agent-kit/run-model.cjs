// 971-1 (Roma, 2026-12-15, Telegram 1360: «запланировать внесение изменения в архитектуру наших дел чтобы они хранили усилия модели …
// станет позже понятно почему»): every agent session the node starts — an element's face and a matter's run — knows the model and the
// effort it runs on, in its environment. The element keeps them on every answer it saves (`lib/chat/run-model.mjs` of the template) and
// the card's line «✨ Model · effort» shows them. A model or an effort the bridge did not resolve is left out, never guessed; whatever the
// core's own environment carried is dropped first. On a server the names cross the wall (`walled-session.cjs` KEEP_ENV).
const NAMES = ['FRACTERA_RUN_MODEL', 'FRACTERA_RUN_EFFORT']

/** The session's environment with its own model and effort — the resolved values of `agentArgs`, or none. Pure. */
function withRunModel(env, model, effort) {
  const out = { ...env }
  for (const k of NAMES) delete out[k]
  if (typeof model === 'string' && model.trim()) out.FRACTERA_RUN_MODEL = model.trim()
  if (typeof effort === 'string' && effort.trim()) out.FRACTERA_RUN_EFFORT = effort.trim()
  return out
}

module.exports = { withRunModel, NAMES }
