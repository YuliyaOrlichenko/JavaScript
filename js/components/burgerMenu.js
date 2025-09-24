export function toggleMenu() {
  const menu = document.querySelector('.header__catalog.main-menu');
  const overlay = document.querySelector('.menu-overlay');

  if (!menu || !overlay) return;

  const isActive = menu.classList.contains('main-menu--active');

  if (isActive) {
    // Закрытие: сначала скрываем меню, потом overlay
    menu.classList.remove('main-menu--active');

    // Ждем завершения анимации меню
    setTimeout(() => {
      overlay.classList.remove('menu-overlay--active');
    }, 300); // 300ms = 0.3s
  } else {
    // Открытие: сначала overlay, потом меню
    overlay.classList.add('menu-overlay--active');

    // Ждем завершения анимации overlay
    setTimeout(() => {
      menu.classList.add('main-menu--active');
    }, 300);
  }
}

// Функция для инициализации слушателей событий
export function initBurgerMenu() {
  const openBtn = document.querySelector('.header__catalog-btn');
  const closeBtn = document.querySelector('.main-menu__close');
  const menu = document.querySelector('.header__catalog.main-menu');
  const overlay = document.querySelector('.menu-overlay');

  if (!openBtn || !closeBtn || !menu || !overlay) return;

  // Событие для кнопки открытия
  openBtn.addEventListener('click', toggleMenu);

  // Событие для кнопки закрытия 
  closeBtn.addEventListener('click', toggleMenu);

  // Закрытие по нажатию Esc
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('main-menu--active')) {
      toggleMenu();
    }
  });

  // Закрытие при клике вне меню или overlay
  document.addEventListener('click', (e) => {
    const isClickInsideMenu = menu.contains(e.target);
    const isClickOnOpenBtn = openBtn.contains(e.target);
    const isClickOnCloseBtn = closeBtn.contains(e.target);

    if (
      !isClickInsideMenu &&
      !isClickOnOpenBtn &&
      !isClickOnCloseBtn &&
      menu.classList.contains('main-menu--active')
    ) {
      toggleMenu();
    }
  });
}









