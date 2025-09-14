export async function updateFilterCounts() {
    try {
        const response = await fetch("./data/data.json");
        const products = await response.json();

        const typeCounts = {};

        // 🔁 Итерация по всем продуктам и их типам
        products.forEach((product) => {
            const types = Array.isArray(product.type) ? product.type : [product.type];
            types.forEach((type) => {
                typeCounts[type] = (typeCounts[type] || 0) + 1;
            });
        });

        // 🔄 Обновление интерфейса
        const checkboxes = document.querySelectorAll('input[name="type"]');
        checkboxes.forEach((checkbox) => {
            const type = checkbox.value;
            const count = typeCounts[type] || 0;
            const countSpan = checkbox
                .closest(".custom-checkbox")
                .querySelector(".custom-checkbox__count");
            if (countSpan) {
                countSpan.textContent = count;
            } else {
                console.warn(`Счётчик для типа "${type}" не найден`);
            }
        });
    } catch (error) {
        console.error("Ошибка загрузки данных:", error);
    }
}


