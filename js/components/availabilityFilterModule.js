import { renderProducts } from './renderProducts.js';

export function initAvailabilityFilter(containerSelector, products) {
  const container = document.querySelector(containerSelector);
  if (!container) {
    console.error(`Контейнер "${containerSelector}" не найден`);
    return;
  }

  // Получение радио-кнопок
  const inStockRadio = document.getElementById("instock");
  const allItemsRadio = document.getElementById("all-item");

  if (!inStockRadio || !allItemsRadio) {
    console.warn("Радио-кнопки для фильтра по наличию не найдены");
    return;
  }

  // Функция для проверки наличия товара
  function isAvailable(product) {
    return Object.values(product.availability || {}).some(count => count > 0);
  }

  // Функция фильтрации
  function applyFilter() {
    const selectedValue = document.querySelector('input[name="status"]:checked').value;

    let filteredProducts = [];

    if (selectedValue === "instock") {
      filteredProducts = products.filter(product => isAvailable(product));
    } else {
      filteredProducts = [...products];
    }

    renderProducts(filteredProducts);
  }

  // Привязка событий
  inStockRadio.addEventListener("change", applyFilter);
  allItemsRadio.addEventListener("change", applyFilter);

  // Инициализация: отобразить все товары
  applyFilter();
}

