import { generateProductCard } from './productCardGenerator.js';

export const createDayProductsSlider = async (data) => {
  try {
    const goodsOfDay = data.filter(item => item.goodsOfDay);
    const sliderList = document.querySelector('.day-products__list');
    if (!sliderList) return;

    sliderList.innerHTML = '';
    goodsOfDay.forEach(product => {
      const slide = document.createElement('li');
      slide.className = 'day-products__item swiper-slide';
      slide.innerHTML = generateProductCard(product);

      // 🔄 Добавляем обработчик клика на кнопку "В корзину"
      const addToCartButton = slide.querySelector('.product-card__link.btn--icon');
      if (addToCartButton) {
        addToCartButton.addEventListener('click', () => {
          addToBasket(product); // Передаем данные о товаре
        });
      }
      sliderList.appendChild(slide);
    });

    // Ожидание рендера
    await new Promise(resolve => setTimeout(resolve, 0));
    initDayProductsSlider();
  } catch (error) {
    console.error('Ошибка:', error);
  }
};

export const initDayProductsSlider = () => {
  const sliderContainer = document.querySelector('.day-products__slider');
  if (!sliderContainer) return;

  // Уничтожение старого слайдера
  if (window.dayProductsSwiper) {
    window.dayProductsSwiper.destroy(true, true);
  }

  window.dayProductsSwiper = new window.Swiper('.day-products__slider', {
    slidesPerView: 4,
    spaceBetween: 24,
    loop: false,
    navigation: {
      nextEl: '.day-products__navigation-btn--next',
      prevEl: '.day-products__navigation-btn--prev',
    },
    breakpoints: {
      320: { slidesPerView: 1, spaceBetween: 16 },
      768: { slidesPerView: 2, spaceBetween: 20 },
      1024: { slidesPerView: 3, spaceBetween: 24 },
      1280: { slidesPerView: 4, spaceBetween: 24 }
    },
    on: {
      init: (swiper) => updateNavigationButtons(swiper),
      slideChange: (swiper) => updateNavigationButtons(swiper)
    }
  });
};

function updateNavigationButtons(swiper) {
  const prevBtn = document.querySelector('.day-products__navigation-btn--prev');
  const nextBtn = document.querySelector('.day-products__navigation-btn--next');

  if (prevBtn) {
    prevBtn.disabled = swiper.isBeginning;
  }

  if (nextBtn) {
    nextBtn.disabled = swiper.isEnd;
  }
}







