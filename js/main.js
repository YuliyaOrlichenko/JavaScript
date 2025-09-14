import { initBurgerMenu } from './components/burgerMenu.js';
import { LocationDropdown } from './components/locationDropdown.js';
import { renderProducts } from './components/renderProducts.js';
import { initFilter } from "./components/filterModule.js";
import { updateFilterCounts } from './components/updateFilterCounts.js';
import { initAvailabilityFilter } from "./components/availabilityFilterModule.js";
import { sortProducts } from './components/sortModule.js';
import { initBasket } from './components/basketModule.js';
import { initAccordion } from './components/accordion.js';
import { createDayProductsSlider } from './components/slider.js';
import { initFormValidation } from './components/formValidation.js';



window.addEventListener('DOMContentLoaded', () => {
    initBurgerMenu();
    new LocationDropdown();
    fetch('./data/data.json')
        .then(response => {
            if (!response.ok) throw new Error('Ошибка загрузки данных');
            return response.json();
        })
        .then(data => {
            let productsData = data; // Объявление переменной
            productsData = data; // Сохраняем оригинальные данные

            // Получаем элемент селекта
            const sortSelect = document.querySelector('.catalog__sort-select');
            // Функция применения сортировки
            const applySorting = () => {
                // Вызов функции сортировки
                const sortedData = sortProducts(productsData, sortSelect.value);
                renderProducts(sortedData); // Перерисовка товаров
            };

            // Назначаем обработчик события
            sortSelect.addEventListener('change', applySorting);

            // Первая отрисовка с текущей сортировкой
            applySorting();

            // Инициализация других компонентов
            updateFilterCounts(data);
            initFilter(".catalog__list", data);
            initAvailabilityFilter(".catalog__list", data);
            initBasket();
            initAccordion();
            createDayProductsSlider(data);
            initFormValidation();
        })
        .catch(error => {
            console.error("Ошибка:", error);
            document.querySelector(".catalog__list").innerHTML = "<p>Не удалось загрузить товары.</p>";
        });

});










