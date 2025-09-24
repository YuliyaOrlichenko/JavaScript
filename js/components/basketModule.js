export const initBasket = () => {
  // Получение элементов
  const cartCounter = document.querySelector('.header__user-count');
  const emptyBlock = document.querySelector('.basket__empty-block');
  const productList = document.querySelector('.basket__list');
  const basketBtn = document.querySelector('.header__user-btn');
  const basketContainer = document.querySelector('.basket');

  // Проверка наличия основных элементов
  if (!cartCounter || !productList || !basketBtn || !basketContainer) {
    console.error('Не найдены обязательные элементы для работы корзины');
    return;
  }

  // Открытие/закрытие корзины
  basketBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Предотвращаем передачу события дальше
    basketContainer.classList.toggle('basket--active');
  });

  // Закрытие корзины при клике вне её области
  document.addEventListener('click', (e) => {
    if (!basketContainer.contains(e.target) && !basketBtn.contains(e.target)) {
      basketContainer.classList.remove('basket--active');
    }
  });

  // Обработчик кликов по кнопкам "В корзину"
  const catalogList = document.querySelector('.catalog__list');

  // Функция обновления счётчика
  const updateCounter = () => {
    const newCount = productList.querySelectorAll('.basket__item').length;
    cartCounter.textContent = newCount;
    saveCartToStorage();

    // Управление отображением сообщения "Корзина пуста"
    emptyBlock.style.display = newCount === 0 ? 'block' : 'none';

    // Диагностика: Логируем текущее состояние корзины
    console.log('Обновление счётчика:', { count: newCount });
  };

  // Функция сохранения корзины в localStorage
  const saveCartToStorage = () => {
    const cartItems = Array.from(productList.querySelectorAll('.basket__item')).map(item => ({
      id: item.dataset.productId,
      name: item.querySelector('.basket__name')?.textContent,
      price: item.querySelector('.basket__price')?.textContent,
      image: item.querySelector('.basket__img img')?.src
    }));

    localStorage.setItem('cart', JSON.stringify({
      count: parseInt(cartCounter.textContent),
      items: cartItems
    }));

    // Диагностика: Логируем сохранённые данные
    console.log('Сохранённые данные корзины:', {
      count: parseInt(cartCounter.textContent),
      items: cartItems
    });
  };

  // Восстановление корзины из localStorage при загрузке
  const restoreCartFromStorage = () => {
    const savedCart = JSON.parse(localStorage.getItem('cart'));
    if (savedCart && savedCart.items) {
      savedCart.items.forEach(item => {
        const cartItem = document.createElement('li');
        cartItem.className = 'basket__item';
        cartItem.dataset.productId = item.id;
        cartItem.innerHTML = `
          <div class="basket__img">
            <img src="${item.image}" alt="Фотография товара" height="60" width="60">
          </div>
          <span class="basket__name">${item.name}</span>
          <span class="basket__price">${item.price}</span>
          <button class="basket__item-close" type="button" aria-label="Удалить товар">
            <svg width="24" height="24" aria-hidden="true">
              <use xlink:href="images/sprite.svg#icon-close"></use>
            </svg>
          </button>
        `;
        productList.appendChild(cartItem);

        // Добавляем обработчик удаления
        cartItem.querySelector('.basket__item-close').addEventListener('click', () => {
          cartItem.remove();
          updateCounter();
        });
      });

      // Обновляем счётчик после восстановления
      updateCounter();
    } else {
      console.log('Корзина в localStorage пуста');
    }
  };

  // Вызываем восстановление корзины
  restoreCartFromStorage();

  document.addEventListener('click', (e) => {
    const addToCartBtn = e.target.closest('.product-card__link.btn--icon');

    if (addToCartBtn) {
      e.preventDefault();

      // Получение ID товара из атрибута
      const productId = addToCartBtn.dataset.productId;

      // Проверка на дубликат
      const existingItem = Array.from(productList.querySelectorAll('.basket__item'))
        .find(item => item.dataset.productId === productId);

      if (existingItem) {
        console.warn('Товар уже в корзине:', productId);
        alert('Этот товар уже добавлен в корзину!');
        return;
      }

      // Получение данных о товаре
      const productCard = addToCartBtn.closest('.product-card');
      const productName = productCard.querySelector('.product-card__title')?.textContent || 'Неизвестный товар';
      const productPrice = productCard.querySelector('.product-card__price-number')?.textContent || '0';
      const productImage = productCard.querySelector('.product-card__img')?.src;

      // Увеличение счётчика
      let currentCount = parseInt(cartCounter.textContent, 10) || 0;
      currentCount++;
      cartCounter.textContent = currentCount;

      // Скрытие сообщения "Корзина пуста"
      emptyBlock.style.display = 'none';

      // Создание элемента товара в корзине
      const cartItem = document.createElement('li');
      cartItem.className = 'basket__item';
      cartItem.dataset.productId = productId;
      cartItem.innerHTML = `
          <div class="basket__img">
            <img src="${productImage}" alt="Фотография товара" height="60" width="60">
          </div>
          <span class="basket__name">${productName}</span>
          <span class="basket__price">${productPrice} ₽</span>
          <button class="basket__item-close" type="button" aria-label="Удалить товар">
            <svg width="24" height="24" aria-hidden="true">
              <use xlink:href="images/sprite.svg#icon-close"></use>
            </svg>
          </button>
        `;

      // Добавление товара в список
      productList.appendChild(cartItem);

      // Обработчик удаления товара
      cartItem.querySelector('.basket__item-close').addEventListener('click', () => {
        cartItem.remove();
        updateCounter();
      });

      // Обновление счётчика после добавления
      updateCounter();
    }
  });
  // } else {
  //   console.warn('Элемент .catalog__list не найден, функционал корзины ограничен');
  // }
};








