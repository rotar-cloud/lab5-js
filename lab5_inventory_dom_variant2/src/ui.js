// Здесь показана работа с модулями, DOM, событиями и массивами данных.
// JSDoc-комментарии над функциями объясняют параметры и результат.

import { calculateTotalItems, findInventoryItem } from './inventory.js';
import { getRarityClass } from './utils.js';

const inventoryBody = document.querySelector('#inventory-body');
const totalItemsElement = document.querySelector('#total-items');
const itemDetailsElement = document.querySelector('#item-details');

/**
 * Создает строку таблицы для предмета.
 * @param {object} item - Предмет.
 * @returns {HTMLTableRowElement} Строка таблицы.
 */
export function createItemRow(item) {
  const row = document.createElement('tr');
  row.dataset.id = item.id;

  const rarityClass = getRarityClass(item.rarity);
  if (rarityClass) {
    row.classList.add(rarityClass);
  }

  const damageText = item.category === 'weapon' ? item.attack() : '—';

  row.innerHTML = `
    <td>${item.name}</td>
    <td>${item.category}</td>
    <td>${item.rarity}</td>
    <td>${damageText}</td>
    <td><button type="button" class="delete-btn" data-id="${item.id}">Удалить</button></td>
  `;

  return row;
}

/**
 * Добавляет предмет в таблицу.
 * @param {object} item - Предмет.
 * @returns {void}
 */
export function renderItem(item) {
  inventoryBody.append(createItemRow(item));
}

/**
 * Обновляет количество предметов.
 * @returns {void}
 */
export function renderTotalItems() {
  totalItemsElement.textContent = calculateTotalItems();
}

/**
 * Показывает описание предмета.
 * @param {string} id - ID предмета.
 * @returns {void}
 */
export function showItemDescription(id) {
  const item = findInventoryItem(id);

  if (item) {
    itemDetailsElement.textContent = item.getInfo();
  }
}

/**
 * Удаляет строку предмета с анимацией.
 * @param {string} id - ID предмета.
 * @returns {void}
 */
export function removeItemRowWithAnimation(id) {
  const row = inventoryBody.querySelector(`tr[data-id="${id}"]`);

  if (!row) {
    return;
  }

  row.classList.add('removing');
  setTimeout(() => row.remove(), 350);
}
