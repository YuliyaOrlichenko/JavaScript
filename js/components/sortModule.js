export const sortProducts = (products, sortType) => {
    // Создаем копию массива для неизменности исходных данных
    const sorted = [...products];

    // Проверка на корректность входных данных
    if (!Array.isArray(products)) {
        console.error('Ошибка: products должен быть массивом');
        return products;
    }

    switch (sortType) {
        case 'price-min':
            return sorted.sort((a, b) => {
                // Проверка наличия цены
                const priceA = a.price?.new || 0;
                const priceB = b.price?.new || 0;
                return priceA - priceB;
            });

        case 'price-max':
            return sorted.sort((a, b) => {
                const priceA = a.price?.new || 0;
                const priceB = b.price?.new || 0;
                return priceB - priceA;
            });

        case 'rating-max':
            return sorted.sort((a, b) => {
                // Проверка наличия рейтинга
                const ratingA = a.rating || 0;
                const ratingB = b.rating || 0;
                return ratingB - ratingA;
            });

        default:
            // Возвращаем оригинальный массив при отсутствии сортировки
            return products;
    }
};

