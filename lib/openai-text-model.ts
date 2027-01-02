import "server-only"

// МОДЕЛЬ ТЕКСТА OPENAI ДЛЯ НОВОГО КОДА ЯДРА (722-4). Закон `use-ai-generation` §2.2: модель — НАСТРОЙКА человека (`OPENAI_TEXT_MODEL`,
// страница Telegram архитектора), не строка в вызове. Пустая настройка — то же умолчание, что у двенадцати старых файлов
// (`?? "gpt-4o-mini"`, с 2 января 2027 `gpt-6-luna`; долг, описанный в навыке): здесь оно названо ОДИН раз, и новый код берёт его отсюда.
export function textModelId(): string {
  return process.env.OPENAI_TEXT_MODEL?.trim() || DEFAULT_TEXT_MODEL
}

// OpenAI turns gpt-4o-mini off on 14 January 2027 and names gpt-6-luna in its place (developers.openai.com/api/docs/deprecations).
const DEFAULT_TEXT_MODEL = "gpt-6-luna"

/** The new default reasons unless told not to, and a search by words waits 12 seconds at most. A model the person chose gets no word of
 *  ours: some refuse `none`, the older ones refuse the field itself. */
export function textModelEffort(): "none" | undefined {
  return textModelId() === DEFAULT_TEXT_MODEL ? "none" : undefined
}
