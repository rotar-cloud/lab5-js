// Здесь показана работа с модулями, DOM, событиями и массивами данных.
// JSDoc-комментарии над функциями объясняют параметры и результат.

/** @type {Array<{id:string,date:string,amount:number,category:string,description:string}>} */
export const transactions = [];

/**
 * Добавляет транзакцию в массив.
 * @param {{id:string,date:string,amount:number,category:string,description:string}} transaction - Новая транзакция.
 * @returns {void}
 */
export function addTransactionToList(transaction) {
  transactions.push(transaction);
}

/**
 * Удаляет транзакцию из массива по ID.
 * @param {string} id - Идентификатор транзакции.
 * @returns {void}
 */
export function deleteTransactionFromList(id) {
  const index = transactions.findIndex(transaction => transaction.id === id);

  if (index !== -1) {
    transactions.splice(index, 1);
  }
}

/**
 * Вычисляет общую сумму транзакций.
 * @returns {number} Общая сумма.
 */
export function calculateTotal() {
  return transactions.reduce((total, transaction) => total + transaction.amount, 0);
}

/**
 * Находит транзакцию по ID.
 * @param {string} id - Идентификатор транзакции.
 * @returns {object|undefined} Транзакция или undefined.
 */
export function findTransactionById(id) {
  return transactions.find(transaction => transaction.id === id);
}
