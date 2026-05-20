// Здесь показана работа с модулями, DOM, событиями и массивами данных.
// JSDoc-комментарии над функциями объясняют параметры и результат.

import { addTransactionToList, deleteTransactionFromList } from './transactions.js';
import { generateId, formatDate } from './utils.js';
import { renderTransaction, renderTotal, removeTransactionRow, showTransactionDetails } from './ui.js';

const form = document.querySelector('#transaction-form');
const amountInput = document.querySelector('#amount');
const categorySelect = document.querySelector('#category');
const descriptionInput = document.querySelector('#description');
const formError = document.querySelector('#form-error');
const table = document.querySelector('#transactions-table');

/**
 * Проверяет корректность формы.
 * @returns {boolean} true, если форма заполнена корректно.
 */
function validateForm() {
  if (amountInput.value.trim() === '') {
    formError.textContent = 'Введите сумму транзакции.';
    return false;
  }

  if (categorySelect.value === '') {
    formError.textContent = 'Выберите категорию.';
    return false;
  }

  if (descriptionInput.value.trim().length < 3) {
    formError.textContent = 'Введите описание длиной минимум 3 символа.';
    return false;
  }

  formError.textContent = '';
  return true;
}

/**
 * Создает и добавляет транзакцию.
 * @param {Event} event - Событие отправки формы.
 * @returns {void}
 */
function addTransaction(event) {
  event.preventDefault();

  if (!validateForm()) {
    return;
  }

  const transaction = {
    id: generateId(),
    date: formatDate(new Date()),
    amount: Number(amountInput.value),
    category: categorySelect.value,
    description: descriptionInput.value.trim(),
  };

  addTransactionToList(transaction);
  renderTransaction(transaction);
  renderTotal();
  form.reset();
}

form.addEventListener('submit', addTransaction);

table.addEventListener('click', event => {
  const deleteButton = event.target.closest('.delete-btn');
  const row = event.target.closest('tr[data-id]');

  if (deleteButton) {
    const id = deleteButton.dataset.id;
    deleteTransactionFromList(id);
    removeTransactionRow(id);
    renderTotal();
    return;
  }

  if (row) {
    showTransactionDetails(row.dataset.id);
  }
});

renderTotal();
