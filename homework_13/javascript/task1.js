"use strict";
/*
Задача 1. Генерація всіх підмножин: Реалізуйте рекурсивну функцію, яка генерує всі можливі підмножини заданого масиву.
 Наприклад, для масиву [1, 2, 3] можливі підмножини: [], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3].
*/
/*
Задача 2.  Дано масив імен спортсменів.
Розробити програму для виведення усіх можливих результатів змагань (списки імен у відповідності до місць, які вони займуть).

*/
const numbers = [1, 2, 3];
const sportsmen = ["Микола", "Петро", "Іван", "Гаврило"];
const totalNumber = sportsmen.length;
function generatePlacesOrder(selectedPlaces, notSelectedPlaces) {
    if (notSelectedPlaces.length === 0)
        document.write(`${selectedPlaces}<br>`);
    else {
        for (let i = 0; i < notSelectedPlaces.length; i++) {
            const nextSelected = [...selectedPlaces, notSelectedPlaces[i]];
            const nextNotSelected = notSelectedPlaces.filter((el, ind) => ind !== i);
            generatePlacesOrder(nextSelected, nextNotSelected);
        }
    }
}
