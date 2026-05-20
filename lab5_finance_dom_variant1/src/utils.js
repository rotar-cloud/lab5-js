// Здесь показана работа с модулями, DOM, событиями и массивами данных.
// JSDoc-комментарии над функциями объясняют параметры и результат.

/**
 * Генерирует уникальный ID.
 * @returns {string} Уникальный идентификатор.
 */
export function generateId() {
  return `${Date.now()}-${Math.floor(Math.random() * 100000)}`;
}

/**
 * Форматирует дату в читаемый вид.
 * @param {Date} date - Дата.
 * @returns {string} Отформатированная дата.
 */
export function formatDate(date) {
  return date.toLocaleString('ru-RU');
}

/**
 * Возвращает первые четыре слова описания.
 * @param {string} description - Полное описание.
 * @returns {string} Краткое описание.
 */
export function getShortDescription(description) {
  return description.trim().split(/\s+/).slice(0, 4).join(' ');
}
