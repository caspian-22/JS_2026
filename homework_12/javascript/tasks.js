"use strict";
const startArrCollection = document.getElementsByClassName("start-arr");
const finalArrCollection = document.getElementsByClassName("final-arr");
const sortedArrsCollection = document.getElementsByClassName("sorted");
const totalCountCollection = document.getElementsByClassName("totlal-count");
const isElementCollection = document.querySelectorAll(".is-element");
const expandedCollection = document.querySelectorAll(".expanded-block");
expandedCollection.forEach((el) => {
    if (el) {
        const btn = el.querySelector(".exp-btn");
        const table = el.querySelector(".sorted");
        btn === null || btn === void 0 ? void 0 : btn.addEventListener('click', () => {
            table === null || table === void 0 ? void 0 : table.classList.toggle("expand");
            btn === null || btn === void 0 ? void 0 : btn.classList.toggle('rotate');
        });
    }
});
function renderSortingProcess(counter, arr) {
    return `
        <tr>
            <td class="count">${counter}</td>
            <td>${arr.toString()}</td>
        </tr>`;
}
function binarySearch(array, searchEl) {
    let startIndex = 0;
    let endIndex = array.length - 1;
    while (startIndex <= endIndex) {
        let middleIndex = Math.floor((startIndex + endIndex) / 2);
        if (array[middleIndex] === searchEl)
            return middleIndex;
        if (array[middleIndex] < searchEl)
            startIndex = middleIndex + 1;
        else if (array[middleIndex] > searchEl)
            endIndex = middleIndex - 1;
    }
    return -1;
}
function binarySearchMod(array, length) {
    let startIndex = 0;
    let endIndex = array.length - 1;
    while (startIndex <= endIndex) {
        let middleIndex = Math.floor((startIndex + endIndex) / 2);
        if (array[middleIndex].length === length)
            return middleIndex;
        if (array[middleIndex].length < length)
            startIndex = middleIndex + 1;
        else if (array[middleIndex].length > length)
            endIndex = middleIndex - 1;
    }
    return -1;
}
/*
Задача 1. Дано масив 30 випадкових цілих чисел. Підрахувати скільки було обмінів під час сортування бульбашкою
*/
{
    const baseArr = Array.from({ length: 30 }, () => 1 + Math.floor(Math.random() * 100));
    const startArrHolder = startArrCollection[0];
    const finalArrHolder = finalArrCollection[0];
    const sortingPhase = sortedArrsCollection[0];
    const countHolder = totalCountCollection[0];
    startArrHolder.append(baseArr.toString());
    let counter = 0;
    let endIndex = baseArr.length;
    let isSorted;
    let resultTable = "";
    do {
        isSorted = false;
        for (let i = 1; i < endIndex; i++) {
            if (baseArr[i - 1] > baseArr[i]) {
                [baseArr[i - 1], baseArr[i]] = [baseArr[i], baseArr[i - 1]];
                isSorted = true;
                counter++;
                if (counter <= 10)
                    resultTable += renderSortingProcess(counter, baseArr);
            }
        }
        endIndex--;
    } while (isSorted);
    finalArrHolder.append(baseArr.toString());
    countHolder.append(`Всього перестановок: ${counter}`);
    sortingPhase.innerHTML = resultTable;
}
// ------------------------------------------------------------------------------------------------------------
/*
Задача 2. Дано масив 30 випадкових цілих чисел. Підрахувати скільки було обмінів під час сортування змішуванням.
*/
{
    const baseArr = Array.from({ length: 30 }, () => 1 + Math.floor(Math.random() * 100));
    const startArrHolder = startArrCollection[1];
    const finalArrHolder = finalArrCollection[1];
    const sortingPhase = sortedArrsCollection[1];
    const countHolder = totalCountCollection[1];
    startArrHolder.append(baseArr.toString());
    let counter = 0;
    let startIndex = 1;
    let endIndex = baseArr.length;
    let isSorted;
    let resultTable = "";
    do {
        isSorted = false;
        for (let i = startIndex; i < endIndex; i++) {
            if (baseArr[i - 1] > baseArr[i]) {
                [baseArr[i - 1], baseArr[i]] = [baseArr[i], baseArr[i - 1]];
                isSorted = true;
                counter++;
                if (counter <= 10)
                    resultTable += renderSortingProcess(counter, baseArr);
            }
        }
        endIndex--;
        if (!isSorted)
            break;
        isSorted = false;
        for (let i = endIndex - 1; i >= startIndex - 1; i--) {
            if (baseArr[i - 1] > baseArr[i]) {
                [baseArr[i - 1], baseArr[i]] = [baseArr[i], baseArr[i - 1]];
                isSorted = true;
                counter++;
                if (counter <= 10)
                    resultTable += renderSortingProcess(counter, baseArr);
            }
        }
        startIndex++;
    } while (isSorted);
    finalArrHolder.append(baseArr.toString());
    countHolder.append(`Всього перестановок: ${counter}`);
    sortingPhase.innerHTML = resultTable;
}
// --------------------------------------------------------------------------------------------------------
/*
Задача 3. Дано масив 30 випадкових цілих чисел. Підрахувати скільки було обмінів під час сортування включеннями.
*/
{
    const baseArr = Array.from({ length: 30 }, () => 1 + Math.floor(Math.random() * 100));
    const startArrHolder = startArrCollection[2];
    const finalArrHolder = finalArrCollection[2];
    const sortingPhase = sortedArrsCollection[2];
    const countHolder = totalCountCollection[2];
    startArrHolder.append(baseArr.toString());
    let counter = 0;
    let resultTable = "";
    for (let i = 1; i < baseArr.length; i++) {
        const currentEl = baseArr[i];
        let j = i - 1;
        while (j >= 0 && baseArr[j] > currentEl) {
            baseArr[j + 1] = baseArr[j];
            j--;
        }
        baseArr[j + 1] = currentEl;
        counter++;
        if (counter <= 10)
            resultTable += renderSortingProcess(counter, baseArr);
    }
    finalArrHolder.append(baseArr.toString());
    countHolder.append(`Всього перестановок: ${counter}`);
    sortingPhase.innerHTML = resultTable;
}
/*
Задача 5. Дано масив імен. Застосовуючи відповідне сортування та бінарний пошук визначити, чи є у масиві ім’я «Olga» і під яким індексом.
*/
{
    const nameArr = [
        "Taras",
        "Olga",
        "Maksym",
        "Iryna",
        "Bohdan",
        "Sofiia",
        "Andrii",
        "Kateryna",
        "Denys",
        "Olena",
        "Yurii",
        "Anna"
    ];
    const startArrHolder = startArrCollection[3];
    const finalArrHolder = finalArrCollection[3];
    const sortingPhase = sortedArrsCollection[3];
    const countHolder = totalCountCollection[3];
    const isOlga = isElementCollection[0];
    startArrHolder.append(nameArr.toString());
    let counter = 0;
    let resultTable = "";
    for (let i = 0; i < nameArr.length - 1; i++) {
        for (let j = i + 1; j < nameArr.length; j++) {
            if (nameArr[i] > nameArr[j]) {
                [nameArr[i], nameArr[j]] = [nameArr[j], nameArr[i]];
                counter++;
                if (counter <= 10)
                    resultTable += renderSortingProcess(counter, nameArr);
            }
        }
    }
    const searchResult = binarySearch(nameArr, "Olga");
    let renderResult;
    if (searchResult === -1) {
        renderResult = "Ольги у масиві немає";
    }
    else {
        renderResult = `Ольга є у масиві під індексом ${searchResult}`;
    }
    isOlga.append(renderResult);
    finalArrHolder.append(nameArr.toString());
    countHolder.append(`Всього перестановок: ${counter}`);
    sortingPhase.innerHTML = resultTable;
}
/*
Задача 6. Дано масив імен. Застосовуючи відповідне сортування та бінарний пошук визначити, чи є у масиві ім’я довжиною 5 символів і під яким індексом.
*/
{
    const nameArr = [
        "Taras",
        "Olga",
        "Maksym",
        "Iryna",
        "Bohdan",
        "Sofiia",
        "Andrii",
        "Kateryna",
        "Denys",
        "Olena",
        "Yurii",
        "Anna"
    ];
    const startArrHolder = startArrCollection[4];
    const finalArrHolder = finalArrCollection[4];
    const sortingPhase = sortedArrsCollection[4];
    const countHolder = totalCountCollection[4];
    const isSearchedName = isElementCollection[1];
    startArrHolder.append(nameArr.toString());
    let counter = 0;
    let resultTable = "";
    for (let i = 0; i < nameArr.length - 1; i++) {
        let minIndex = i;
        for (let j = i + 1; j < nameArr.length; j++) {
            if (nameArr[j].length < nameArr[minIndex].length)
                minIndex = j;
        }
        if (minIndex !== i) {
            const temp = nameArr[i];
            nameArr[i] = nameArr[minIndex];
            nameArr[minIndex] = temp;
            counter++;
            if (counter <= 10)
                resultTable += renderSortingProcess(counter, nameArr);
        }
    }
    const searchResult = binarySearchMod(nameArr, 5);
    console.log(searchResult);
    let renderResult;
    if (searchResult === -1) {
        renderResult = "Імені такої довжини у елементі немає";
    }
    else {
        renderResult = `Це ім'я ${nameArr[searchResult]} під індексом ${searchResult}`;
    }
    isSearchedName.append(renderResult);
    finalArrHolder.append(nameArr.toString());
    countHolder.append(`Всього перестановок: ${counter}`);
    sortingPhase.innerHTML = resultTable;
}
/*
Задача 7. Сформувати двовимірний масив (4*8) з номерами днів (описати окремий тип для днів). Заповнити його випадковим чином. Підрахувати для кожного рядка кількість неділь.
*/
{
    // const multiArr: myArr = Array.from({ length: 4 }, ():Days[] => Array.from({ length: 8 }, ():Days => 1 + Math.floor(Math.random() * 7)))
    const multiArr = Array.from({ length: 4 }, () => Array.from({ length: 8 }, () => (1 + Math.floor(Math.random() * 7))));
    let content = "";
    for (const row of multiArr) {
        let sundays = row.reduce((sevensAmount, el) => {
            if (el === 7)
                sevensAmount += 1;
            return sevensAmount;
        }, 0);
        content += `<p class="sundays-count">${row} <span class="count">${sundays}</span></p>`;
    }
    const startArrHolder = startArrCollection[5];
    startArrHolder.innerHTML = content;
}
