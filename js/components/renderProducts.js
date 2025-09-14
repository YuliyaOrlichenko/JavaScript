export function renderProducts(products, page = 1) {
  const catalogList = document.querySelector('.catalog__list');
  const paginationContainer = document.querySelector('.catalog__pagination');

  if (!catalogList || !paginationContainer) {
    console.error('Элементы .catalog__list или .catalog__pagination не найдены');
    return;
  }

  // Очистка контейнеров
  catalogList.innerHTML = '';
  paginationContainer.innerHTML = '';

  if (products.length === 0) {
    catalogList.innerHTML = "<p>Нет товаров по выбранным фильтрам.</p>";
    return;
  }

  const ITEMS_PER_PAGE = 6;
  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);
  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentPageProducts = products.slice(startIndex, endIndex);

  // Отображение карточек
  currentPageProducts.forEach(product => {
    // Форматируем числа с пробелами (например, 11540 → 11 540)
    const formatPrice = (num) => num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

    // Генерация списка доступности по городам
    const availabilityHTML = Object.entries(product.availability)
      .filter(([_, count]) => count >= 0)
      .map(([city, count]) => `
    <li class="tooltip__item">
      <span class="tooltip__text">${capitalizeCity(city)}: <span class="tooltip__count">${formatPrice(count)}</span></span>
    </li>
  `).join('');
    const productHTML = `
      <li class="catalog__item">
        <div class="product-card">
          <div class="product-card__visual">
            <img class="product-card__img" src="${product.image}" alt="${product.name}">
            <div class="product-card__more">
              <a href="#" class="product-card__link btn btn--icon" data-product-id="${product.id}>
                <span class="btn__text">В корзину</span>
                <svg width="24" height="24" aria-hidden="true">
                  <use xlink:href="images/sprite.svg#icon-basket"></use>
                </svg>
              </a>
              <a href="#" class="product-card__link btn btn--secondary">
                <span class="btn__text">Подробнее</span>
              </a>
            </div>
          </div>
          <div class="product-card__info">
            <h2 class="product-card__title">${product.name}</h2>
            
            <!-- Старая цена -->
            ${product.price.old ? `
              <span class="product-card__old">
                <span class="product-card__old-number">${formatPrice(product.price.old)}</span>
                <span class="product-card__old-add">₽</span>
              </span>
            ` : ''}
            
            <!-- Новая цена -->
            <span class="product-card__price">
              <span class="product-card__price-number">${formatPrice(product.price.new)}</span>
              <span class="product-card__price-add">₽</span>
            </span>
            
            <!-- Тултип с наличием -->
            <div class="product-card__tooltip tooltip">
              <button class="tooltip__btn" aria-label="Показать подсказку">
                <svg class="tooltip__icon" width="5" height="10" aria-hidden="true">
                  <use xlink:href="images/sprite.svg#icon-i"></use>
                </svg>
              </button>
              <div class="tooltip__content">
                <span class="tooltip__text">Наличие товара по городам:</span>
                <ul class="tooltip__list">
                  ${availabilityHTML}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </li>
    `;
    catalogList.insertAdjacentHTML('beforeend', productHTML);
  });
  
  if (totalPages > 1) {
    for (let i = 1; i <= totalPages; i++) {
      const li = document.createElement('li');
      li.className = 'catalog__pagination-item';

      const button = document.createElement('button');
      button.className = 'catalog__pagination-link';
      button.textContent = i;
      button.classList.toggle('active', i === page);

      button.addEventListener('click', () => {
        renderProducts(products, i); 
      });

      li.appendChild(button);
      paginationContainer.appendChild(li);
    }
  }
  initTooltips();
}

// Функция для инициализации подсказок Tippy.js
function initTooltips() {
  const buttons = document.querySelectorAll('.tooltip__btn');
  if (buttons.length === 0) {
    console.warn('Нет кнопок для инициализации Tippy.js');
    return;
  }

  buttons.forEach(button => {
    const tooltipContent = button.closest('.product-card').querySelector('.tooltip__content');
    if (!tooltipContent) {
      console.warn('Не найден .tooltip__content для кнопки', button);
      return;
    }

    // Создаем новый элемент и копируем в него содержимое
    const container = document.createElement('div');
    container.innerHTML = tooltipContent.innerHTML;
    container.style.display = 'block'; 

    tippy(button, {
      content: container,
      allowHTML: true,
      placement: 'right',
      theme: 'light',
      interactive: true,
      appendTo: () => document.body,
      onShow(instance) {
      }
    });
  });
}

// Вспомогательная функция для капитализации названий городов
function capitalizeCity(city) {
  return city.charAt(0).toUpperCase() + city.slice(1).replace(/([A-Z])/g, ' $1');
}




