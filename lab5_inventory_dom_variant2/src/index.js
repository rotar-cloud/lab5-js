// Здесь показана работа с модулями, DOM, событиями и массивами данных.
// JSDoc-комментарии над функциями объясняют параметры и результат.

import { Item, Weapon } from './classes.js';
import { addInventoryItem, deleteInventoryItem } from './inventory.js';
import { generateId } from './utils.js';
import { renderItem, renderTotalItems, removeItemRowWithAnimation, showItemDescription } from './ui.js';

const form = document.querySelector('#item-form');
const nameInput = document.querySelector('#name');
const categorySelect = document.querySelector('#category');
const raritySelect = document.querySelector('#rarity');
const damageInput = document.querySelector('#damage');
const descriptionInput = document.querySelector('#description');
const formError = document.querySelector('#form-error');
const table = document.querySelector('#inventory-table');

/**
 * Проверяет корректность формы.
 * @returns {boolean} true, если форма корректна.
 */
function validateForm() {
  if (nameInput.value.trim().length < 2) {
    formError.textContent = 'Название должно содержать минимум 2 символа.';
    return false;
  }

  if (!categorySelect.value) {
    formError.textContent = 'Выберите категорию.';
    return false;
  }

  if (!raritySelect.value) {
    formError.textContent = 'Выберите редкость.';
    return false;
  }

  if (descriptionInput.value.trim().length < 3) {
    formError.textContent = 'Введите описание предмета.';
    return false;
  }

  if (categorySelect.value === 'weapon' && Number(damageInput.value) <= 0) {
    formError.textContent = 'Для оружия нужно указать урон больше 0.';
    return false;
  }

  formError.textContent = '';
  return true;
}

/**
 * Создает предмет по данным формы.
 * @returns {Item|Weapon} Созданный предмет.
 */
function createItemFromForm() {
  const id = generateId();
  const name = nameInput.value.trim();
  const category = categorySelect.value;
  const rarity = raritySelect.value;
  const description = descriptionInput.value.trim();

  if (category === 'weapon') {
    return new Weapon(id, name, category, rarity, description, Number(damageInput.value));
  }

  return new Item(id, name, category, rarity, description);
}

/**
 * Добавляет предмет в инвентарь.
 * @param {Event} event - Событие отправки формы.
 * @returns {void}
 */
function addItemToInventory(event) {
  event.preventDefault();

  if (!validateForm()) {
    return;
  }

  const item = createItemFromForm();
  addInventoryItem(item);
  renderItem(item);
  renderTotalItems();
  form.reset();
}

form.addEventListener('submit', addItemToInventory);

table.addEventListener('click', event => {
  const deleteButton = event.target.closest('.delete-btn');

  if (!deleteButton) {
    return;
  }

  const id = deleteButton.dataset.id;
  deleteInventoryItem(id);
  removeItemRowWithAnimation(id);
  renderTotalItems();
});

table.addEventListener('mouseover', event => {
  const row = event.target.closest('tr[data-id]');

  if (row) {
    showItemDescription(row.dataset.id);
  }
});

renderTotalItems();
