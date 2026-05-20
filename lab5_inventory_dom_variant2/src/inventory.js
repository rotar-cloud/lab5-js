// Здесь показана работа с модулями, DOM, событиями и массивами данных.
// JSDoc-комментарии над функциями объясняют параметры и результат.

/** @type {Array<object>} */
export const inventory = [];

/**
 * Добавляет предмет в инвентарь.
 * @param {object} item - Новый предмет.
 * @returns {void}
 */
export function addInventoryItem(item) {
  inventory.push(item);
}

/**
 * Удаляет предмет из инвентаря по ID.
 * @param {string} id - ID предмета.
 * @returns {void}
 */
export function deleteInventoryItem(id) {
  const index = inventory.findIndex(item => item.id === id);

  if (index !== -1) {
    inventory.splice(index, 1);
  }
}

/**
 * Находит предмет по ID.
 * @param {string} id - ID предмета.
 * @returns {object|undefined} Предмет.
 */
export function findInventoryItem(id) {
  return inventory.find(item => item.id === id);
}

/**
 * Возвращает количество предметов.
 * @returns {number} Количество предметов.
 */
export function calculateTotalItems() {
  return inventory.length;
}
