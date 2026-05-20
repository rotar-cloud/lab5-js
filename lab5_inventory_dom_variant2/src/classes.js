// Здесь показана работа с модулями, DOM, событиями и массивами данных.
// JSDoc-комментарии над функциями объясняют параметры и результат.

/**
 * Базовый класс предмета.
 */
export class Item {
  /**
   * Создает предмет.
   * @param {string} id - Уникальный идентификатор.
   * @param {string} name - Название предмета.
   * @param {string} category - Категория предмета.
   * @param {string} rarity - Редкость предмета.
   * @param {string} description - Описание предмета.
   */
  constructor(id, name, category, rarity, description) {
    this.id = id;
    this.name = name;
    this.category = category;
    this.rarity = rarity;
    this.description = description;
  }

  /**
   * Возвращает строку с информацией о предмете.
   * @returns {string} Информация о предмете.
   */
  getInfo() {
    return `${this.name} (${this.category}, ${this.rarity}): ${this.description}`;
  }
}

/**
 * Класс оружия.
 */
export class Weapon extends Item {
  /**
   * Создает оружие.
   * @param {string} id - Уникальный идентификатор.
   * @param {string} name - Название оружия.
   * @param {string} category - Категория.
   * @param {string} rarity - Редкость.
   * @param {string} description - Описание.
   * @param {number} damage - Урон.
   */
  constructor(id, name, category, rarity, description, damage) {
    super(id, name, category, rarity, description);
    this.damage = damage;
  }

  /**
   * Возвращает сообщение об атаке.
   * @returns {string} Сообщение об уроне.
   */
  attack() {
    return `Оружие ${this.name} нанесло ${this.damage} урона!`;
  }
}
