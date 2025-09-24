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

  // Получение кнопки сброса
  const resetButton = document.getElementById("catalog-form__reset");
  if (!resetButton) {
    console.warn("Кнопка сброса не найдена");
    return;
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

  // ✅ Обработчик сброса фильтров
  resetButton.addEventListener('click', (e) => {
    resetFilters(container, applyFilter); // Вызов сброса
  });

  // Привязка событий
  inStockRadio.addEventListener("change", applyFilter);
  allItemsRadio.addEventListener("change", applyFilter);

  // Инициализация: отобразить все товары
  applyFilter();
}

export function resetFilters(container, applyFilterCallback) {
  // Сброс всех чекбоксов
  const checkboxes = container.querySelectorAll('input[type="checkbox"]');
  checkboxes.forEach(checkbox => {
    checkbox.checked = false;
  });

  // Сброс радио-кнопок
  const allItemsRadio = container.querySelector('#all-item');
  if (allItemsRadio) {
    allItemsRadio.checked = true;
    // ✅ Опционально: отправляем событие change для радио-кнопки
    allItemsRadio.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // ✅ Добавлена небольшая задержка перед применением фильтра
  setTimeout(() => {
    if (applyFilterCallback && typeof applyFilterCallback === 'function') {
      applyFilterCallback(); // Теперь безопасно вызывается
    }
  }, 0);
}

