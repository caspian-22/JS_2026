"use strict"
const shopsProfit = Array.from({ length: 10 }, () => Array.from({ length: 7 }, () => 100 + Math.floor(Math.random() * 901)))

let arrayHolder = document.querySelector(".array-holder")
const answerCollection = document.getElementsByClassName("task-answer")
arrayHolder.innerHTML = renderArray(shopsProfit)

// --------------------------------------------- FUNCTIONS ------------------------------------------------------------------
function renderArray(array) {
    let content = ""
    for (const el of array) {
        content += `<p>[${el}]</p>`
    }
    return content
}

function summarizeArrElements(array, start, finish) {
    let sum = 0
    for (let i = start; i < finish; i++) {
        sum += array[i];
    }
    return sum
}

function chooseDayOfWeek(num) {
    let day
    switch (num) {
        case 1:
            day = "понеділок"
            break;
        case 2:
            day = "вівторок"
            break;
        case 3:
            day = "середу"
            break;
        case 4:
            day = "четвер"
            break;
        case 5:
            day = "п'ятницю"
            break;
        case 6:
            day = "суботу"
            break;
        case 7:
            day = "неділю"
            break;
    }
    return day
}
// ------------------------------------------------------------------------------------------------------------------------------

/*
1) загальний прибуток кожного масиву за тиждень;
*/
{
    const answerHolder = answerCollection[0]
    let answerHTML = ""
    for (let row = 0; row < shopsProfit.length; row++) {
        const sum = summarizeArrElements(shopsProfit[row], 0, shopsProfit[row].length)
        answerHTML += `<p>Прибуток ${row + 1} магазину: ${sum}</p>`
    }
    answerHolder.innerHTML = answerHTML
}
// ------------------------------------------------------------------------------------------------------------------------------

/*
2) загальний прибуток усіх магазинів по дням (загальний прибуток усіх магазинів за понеділок, за вівторок, і т.д.);
*/
{
    const answerHolder = answerCollection[1]
    let answerHTML = ""
    for (let day = 0; day < 7; day++) {
        const dayArr = []
        for (let row = 0; row < shopsProfit.length; row++) {
            dayArr.push(shopsProfit[row][day])

        }
        const daySum = dayArr.reduce((acumulator, el) => acumulator + el)
        answerHTML += `<p>Дохід за ${chooseDayOfWeek(day + 1)}: ${daySum}</p>`

    }
    answerHolder.innerHTML = answerHTML
}
// ------------------------------------------------------------------------------------------------------------------------------

/*
3) загальний прибуток за робочі дні
*/
{
    const answerHolder = answerCollection[2]

    let workingDaysSum = 0
    for (const row of shopsProfit) {
        workingDaysSum += summarizeArrElements(row, 0, 5)
    }
    answerHolder.innerText = workingDaysSum
}
// ------------------------------------------------------------------------------------------------------------------------------

/*
3) загальний прибуток за вихідні дні
*/
{
    const answerHolder = answerCollection[3]

    let weekendDaysSum = 0
    for (const row of shopsProfit) {
        weekendDaysSum += summarizeArrElements(row, 5, 7)
    }
    answerHolder.innerText = weekendDaysSum
}
// ------------------------------------------------------------------------------------------------------------------------------

/*
5) максимальний прибуток за середу
*/
{
    const answerHolder = answerCollection[4]
    let wednesdayMax = -Infinity
    for (const row of shopsProfit) {
        if (wednesdayMax < row[2]) wednesdayMax = row[2]
    }

    answerHolder.innerText = wednesdayMax
}
// ------------------------------------------------------------------------------------------------------------------------------

/*
сформувати загальний список (одновимірний масив) зі значенням, які що більші за 200
*/
{
    let answerHolder = document.querySelector(".task-arr")
    let numbers = []
    for (const row of shopsProfit) {
        for (const col of row) {
            if (col > 200) numbers.push(col)
        }
    }
    answerHolder.innerHTML = renderArray(numbers)

}
//
// ------------------------------------------------------------------------------------------------------------------------------

/*
7) відсортувати кожен тиждень за зростанням
*/
{
    const answerHolder = answerCollection[5]
    for (const row of shopsProfit) {
        row.sort((a, b) => a - b)
    }
    answerHolder.innerHTML = renderArray(shopsProfit)
}
//
// ------------------------------------------------------------------------------------------------------------------------------

/*
8) відсортувати тижні (рядки) за спаданням максимального елементи у цьому тижні (рядку), тобто при порівнянні рядків потрібно порівнювати максимальні елементи у кожному з цих рядків
*/
{
    const answerHolder = answerCollection[6]
    shopsProfit.sort((a, b) => {
        const maxA = Math.max(...a)
        const maxB = Math.max(...b)
        if (maxA < maxB) return 1
        if (maxA > maxB) return -1
        if (maxA === maxB) return 0
    })
    answerHolder.innerHTML = renderArray(shopsProfit)
}
//
// ------------------------------------------------------------------------------------------------------------------------------

/*
9) упорядкувати тижні (рядки) за спаданням суми елементів у рядку (тобто при порівнянні двох рядків треба знайти суму кожного з рядків і порівнювати ці суми, на основі цих сум буде зрозуміло, який з елементів повинен іти раніше).
*/
{
    const answerHolder = answerCollection[7]
    shopsProfit.sort((a, b) => {
        const sumA = summarizeArrElements(a, 0, a.length,)
        const sumB = summarizeArrElements(b, 0, b.length,)
        if (sumA < sumB) return 1
        if (sumA > sumB) return -1
        if (sumA === sumB) return 0
    })
    answerHolder.innerHTML = renderArray(shopsProfit)
}
//
// ------------------------------------------------------------------------------------------------------------------------------