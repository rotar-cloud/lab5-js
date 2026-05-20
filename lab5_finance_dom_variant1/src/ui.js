// Здесь показана работа с модулями, DOM, событиями и массивами данных.
// JSDoc-комментарии над функциями объясняют параметры и результат.

import { calculateTotal, findTransactionById } from './transactions.js';
import { getShortDescription } from './utils.js';

const tableBody = document.querySelector('#transactions-body');
const totalAmountElement = document.querySelector('#total-amount');
const detailsElement = document.querySelector('#transaction-details');

/**
 * Создает строку таблицы для транзакции.
 * @param {{id:string,date:string,amount:number,category:string,description:string}} transaction - Транзакция.
 * @returns {HTMLTableRowElement} Строка таблицы.
 */
export function createTransactionRow(transaction) {
  const row = document.createElement('tr');
  row.dataset.id = transaction.id;
  row.classList.add(transaction.amount >= 0 ? 'transaction-positive' : 'transaction-negative');

  row.innerHTML = `
    <td>${transaction.date}</td>
    <td>${transaction.category}</td>
    <td>${getShortDescription(transaction.description)}</td>
    <td><button type="button" class="delete-btn" data-id="${transaction.id}">Удалить</button></td>
  `;

  return row;
}

/**
 * Добавляет строку транзакции в таблицу.
 * @param {object} transaction - Транзакция.
 * @returns {void}
 */
export function renderTransaction(transaction) {
  tableBody.append(createTransactionRow(transaction));
}

/**
 * Обновляет общую сумму на странице.
 * @returns {void}
 */
export function renderTotal() {
  totalAmountElement.textContent = calculateTotal().toFixed(2);
}

/**
 * Отображает полное описание транзакции.
 * @param {string} id - ID транзакции.
 * @returns {void}
 */
export function showTransactionDetails(id) {
  const transaction = findTransactionById(id);

  if (!transaction) {
    return;
  }

  detailsElement.textContent = transaction.description;
}

/**
 * Удаляет строку транзакции из таблицы.
 * @param {string} id - ID транзакции.
 * @returns {void}
 */
export function removeTransactionRow(id) {
  const row = tableBody.querySelector(`tr[data-id="${id}"]`);

  if (row) {
    row.remove();
  }
}
