export const generateProductCard = (product) => {
  // Форматируем числа с пробелами
  const formatPrice = (num) => num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

  // Капитализация названия города
  const capitalizeCity = (city) => 
    city.charAt(0).toUpperCase() + city.slice(1).replace(/([A-Z])/g, ' $1');

  // Генерация списка доступности по городам
  const availabilityHTML = Object.entries(product.availability)
    .filter(([_, count]) => count > 0)
    .map(([city, count]) => `
      <li class="tooltip__item">
        <span class="tooltip__text">${capitalizeCity(city)}: <span class="tooltip__count">${formatPrice(count)}</span></span>
      </li>
    `).join('');

  return `
    <div class="product-card product-card--small">
      <div class="product-card__visual">
        <img class="product-card__img" src="${product.image}" height="344" width="290" alt="${product.name}">
        <div class="product-card__more">
          <a href="#" class="product-card__link btn btn--icon" data-product-id="${product.id}">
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
        ${product.price?.old ? `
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
  `;
};


