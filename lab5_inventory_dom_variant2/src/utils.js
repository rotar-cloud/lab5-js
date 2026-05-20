// Здесь показана работа с модулями, DOM, событиями и массивами данных.
// JSDoc-комментарии над функциями объясняют параметры и результат.

/**
 * Генерирует уникальный ID.
 * @returns {string} ID.
 */
export function generateId() {
  return `${Date.now()}-${Math.floor(Math.random() * 100000)}`;
}

/**
 * Возвращает CSS-класс для редкости предмета.
 * @param {string} rarity - Редкость предмета.
 * @returns {string} CSS-класс.
 */
export function getRarityClass(rarity) {
  if (rarity === 'legendary') {
    return 'rarity-legendary';
  }

  if (rarity === 'common') {
    return 'rarity-common';
  }

  return '';
}
