

export function initFormValidation() {
  const form = document.querySelector('.questions__form');
  const errorMessageContainer = document.getElementById('error-message');

  if (!form || !errorMessageContainer) {
    console.error('Форма или контейнер ошибок не найдены');
    return;
  }

  const successModal = document.getElementById('successModal');
  const errorModal = document.getElementById('errorModal');

  // Проверка наличия обязательных полей
  const nameField = document.querySelector('input[name="name"]');
  const emailField = document.querySelector('input[name="email"]');
  const agreeField = document.querySelector('input[name="agree"]');

  if (!nameField || !emailField || !agreeField) {
    console.error('Обязательные поля формы не найдены');
    return;
  }

  // Функции для управления модалками
  const showModal = (modal) => {
    modal.style.display = 'flex';
    document.body.classList.add('no-scroll');
  };

  const closeModal = (modal) => {
    modal.style.display = 'none';
    document.body.classList.remove('no-scroll');
  };

  // Закрытие модалок по крестику
  document.querySelectorAll('.modal__close').forEach(btn => {
    btn.addEventListener('click', () => {
      closeModal(successModal);
      closeModal(errorModal);
    });
  });
  const validator = new JustValidate(form, {
    errorFieldCssClass: 'is-invalid',
    errorLabelCssClass: 'invalid-feedback',
  });

  console.log('Валидатор создан:', validator);

  validator
    .addField('input[name="name"]', [
      { rule: 'required', errorMessage: 'Это поле обязательно' },
      { rule: 'minLength', value: 3, errorMessage: 'Минимум 3 символа' },
      { rule: 'maxLength', value: 20, errorMessage: 'Максимум 20 символов' },
    ])
    .addField('input[name="email"]', [
      { rule: 'required', errorMessage: 'Это поле обязательно' },
      { rule: 'email', errorMessage: 'Неверный email' },
    ])
    .addField('input[name="agree"]', [
      { rule: 'required', errorMessage: 'Согласие обязательно' },
    ]);

  console.log('Правила добавлены');


  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!validator) {
      console.error('Валидатор не инициализирован');
      return;
    }

    try {
      const rezultValidate = await validator.revalidate();
      console.log('Форма невалидна', rezultValidate);
      if (!rezultValidate) return
      // Отправка формы
    } catch (errors) {
      console.error('Ошибки валидации:', errors);
      errorMessageContainer.textContent = 'Пожалуйста, исправьте ошибки.';
      return;
    }

    // Отправка формы только при успешной валидации
    try {
      const formData = new FormData(form);
      const expectedUrl = form.action; //
      const response = await fetch('https://httpbin.org/post', {
        method: 'POST',
        body: formData,
      });

      console.log('Ответ сервера:', response); // Лог ответа
      console.log('Статус:', response.status); // Лог статуса

      if (response.url === expectedUrl) {
        showModal(successModal);
        form.reset();
      } if (response.url !== expectedUrl) {
        showModal(errorModal);
        console.warn('Сервер вернул ошибку:', response.status);
      }
    } catch (error) {
      showModal(errorModal);
      console.error('Ошибка сети или неверный URL:', error);
    }
  });
}











