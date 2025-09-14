import { renderProducts } from './renderProducts.js';

export async function initFilter(containerSelector, products) {
  const container = document.querySelector(containerSelector);
  if (!container) {
    console.error(`Контейнер "${containerSelector}" не найден`);
    return;
  }

  if (!Array.isArray(products) || products.length === 0) {
    console.warn("Данные products не переданы или пусты");
    return;
  }

  function getSelectedValues() {
    const checkboxes = document.querySelectorAll('input[name="type"]:checked');
    return Array.from(checkboxes).map(cb => cb.value);
  }

  function filterProducts() {
    const selectedValues = getSelectedValues();
    const filtered = products.filter(product => {
      const types = Array.isArray(product.type) ? product.type : [product.type];
      return selectedValues.length === 0 || types.some(type => selectedValues.includes(type));
    });

    // Логирование для отладки
    console.log("Выбранные значения:", selectedValues);
    console.log("Отфильтрованные товары:", filtered);

    // Используем импортированную функцию renderProducts
    renderProducts(filtered);
  }

  const checkboxes = document.querySelectorAll('input[name="type"]');
  if (checkboxes.length === 0) {
    console.warn("Чекбоксы для фильтра не найдены");
    return;
  }

  checkboxes.forEach(checkbox => {
    checkbox.addEventListener("change", filterProducts);
  });

  // Инициализация: отобразить все товары
  renderProducts(products);
}







