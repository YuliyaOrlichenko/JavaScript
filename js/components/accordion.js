export const initAccordion = () => {
  // Получаем все кнопки аккордеона
  const accordionButtons = document.querySelectorAll('.accordion__btn');

  // Если элементов нет — выходим
  if (!accordionButtons.length) return;

  // Функция для закрытия всех пунктов
  const closeAllItems = () => {
    accordionButtons.forEach(button => {
      button.classList.remove('accordion__btn--active');
      const content = button.nextElementSibling;
      if (content) {
        content.style.maxHeight = null;
      }
    });
  };

  // Обработчик клика по кнопке
  accordionButtons.forEach((button, index) => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      
      const content = button.nextElementSibling;
      
      if (content) {
        // Проверяем, был ли пункт уже открыт
        if (button.classList.contains('accordion__btn--active')) {
          button.classList.remove('accordion__btn--active');
          content.style.maxHeight = null;
        } else {
          // Закрываем все остальные пункты
          closeAllItems();
          
          // Открываем текущий пункт
          button.classList.add('accordion__btn--active');
          content.style.maxHeight = content.scrollHeight + 'px';
        }
      }
    });

    // Добавляем уникальный ID контенту для доступности
    const content = button.nextElementSibling;
    if (content) {
      content.id = `accordion-content-${index}`;
      button.setAttribute('aria-controls', `accordion-content-${index}`);
    }
  });

  // Закрываем аккордеон при клике вне его области
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.accordion') && 
        !e.target.closest('.accordion__btn') &&
        !e.target.closest('.accordion__content')) {
      closeAllItems();
    }
  });
};
