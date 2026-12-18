"use strict"
// --------------------------------------------------------------------------------------------------
/*
1. Користувач вводить кількість елементів. Створити масив, що складається з вказаної кількості елементів заповнених нулями.
*/
// --------------------------------------------------------------------------------------------------
document.write(`<article class="nb-card"><div class="nb-card-content">`)
document.write(`<h4 class="nb-card-title">Задача 1</h4>`)

const elementsNumber = parseInt(prompt(`Задача 1. Введіть кількість елементів:`, 8))
// const newArr = Array.from({ length: elementsNumber }, el => el = 0)
// або
const newArr = new Array(elementsNumber).fill(0)

document.write(`<p class="nb-card-text text-card">Користувач вводить кількість елементів. Створити масив, що складається з вказаної кількості елементів заповнених нулями.</p>`)
document.write(`<p class="wrap">[${newArr}]</p>`)
document.write(`</div></article>`)
// --------------------------------------------------------------------------------------------------
/*
2. Користувач вводить кількість елементів. Створити масив, у якому перша половина заповнена 1-цями, а друга заповнена 7-ками.
*/
// --------------------------------------------------------------------------------------------------
{
    document.write(`<article class="nb-card"><div class="nb-card-content">`)
    document.write(`<h4 class="nb-card-title">Задача 2</h4>`)

    const elementsNumber2 = parseInt(prompt(`Задача 2. Введіть кількість елементів:`, 8))

    const newArr = new Array(elementsNumber2).fill(1)
    const halfLength = Math.floor(elementsNumber2 / 2)

    for (let i = halfLength; i < newArr.length; i++) {
        newArr[i] = 7
    }
    document.write(`<p class="nb-card-text text-card"> Користувач вводить кількість елементів. Створити масив, у якому перша половина заповнена 1-цями, а друга заповнена 7-ками.</p>`)
    document.write(`<p class="wrap">[${newArr}]</p>`)
    document.write(`</div></article>`)
}
// --------------------------------------------------------------------------------------------------
/*
3. Користувач вводить кількість елементів.
Створити масив, у якому перші 5 елементів заповнені 1-цями, а інші до кінця масиву заповнені 7-ками.
*/
// --------------------------------------------------------------------------------------------------
{
    document.write(`<article class="nb-card"><div class="nb-card-content">`)
    document.write(`<h4 class="nb-card-title">Задача 3</h4>`)

    const elementsNumber = parseInt(prompt(`Задача 3. Введіть кількість елементів:`, 8))
    const newArr = new Array(elementsNumber).fill(7)

    for (let i = 0; i < 5; i++) {
        newArr[i] = 1;
    }
    document.write(`<p class="nb-card-text text-card">Користувач вводить кількість елементів.Створити масив, у якому перші 5 елементів заповнені 1-цями, а інші до кінця масиву заповнені 7-ками.</p>`)
    document.write(`<p class="wrap">[${newArr}]</p>`)
    document.write(`</div></article>`)
}
// --------------------------------------------------------------------------------------------------
/*
4.Дано масив елементів. Вивести на екран елементи, що більші за 100
*/
// --------------------------------------------------------------------------------------------------
{
    document.write(`<article class="nb-card"><div class="nb-card-content">`)
    document.write(`<h4 class="nb-card-title">Задача 4</h4>`)

    const numbers = [45, 120, 100, 8, 250, -15, 101, 0, 99, 500, 73, 150, 100, 340, 12];

    document.write(`<p class="nb-card-text text-card">Дано масив елементів. Вивести на екран елементи, що більші за 100</p>`)
    for (const element of numbers) {
        if (element > 100) document.write(` ${element} `)
    }
    document.write(`</div></article>`)
}
// --------------------------------------------------------------------------------------------------
/*
5.Дано масив елементів. Знайти добуток додатних елементів
*/
// --------------------------------------------------------------------------------------------------
{
    document.write(`<article class="nb-card"><div class="nb-card-content">`)
    document.write(`<h4 class="nb-card-title">Задача 5</h4>`)

    const numbers = [5, 12, -100, 8, -250, -15, 101, 0, 99, 86, 73, 150, 100, 34, 12];
    let sum = 1

    for (const el of numbers) {
        if (el > 0) sum *= el
    }
    document.write(`<p class="nb-card-text text-card">Дано масив елементів. Знайти добуток додатних елементів</p>`)
    document.write(`<p class="wrap">${sum}</p>`)
    document.write(`</div></article>`)
}
// --------------------------------------------------------------------------------------------------
/*
6.Дано масив елементів. Усі елементи, які більші за перший елемент помножити на 2
*/
// --------------------------------------------------------------------------------------------------
{
    document.write(`<article class="nb-card"><div class="nb-card-content">`)
    document.write(`<h4 class="nb-card-title">Задача 6</h4>`)
    const numbers = [5, 12, -100, 8, -250, -15, 101, 0, 99, 86, 73, 150, 100, 34, 12];

    numbers.forEach((el, index, array) => { if (el > array[0]) array[index] *= 2 })
    document.write(`<p class="nb-card-text text-card">Дано масив елементів. Усі елементи, які більші за перший елемент помножити на 2</p>`)
    document.write(`<p class="wrap">[${numbers}]</p>`)
    document.write(`</div></article>`)
}
// --------------------------------------------------------------------------------------------------
/*
7.Дано масив цін. Змінити цей масив так, що на ціни товарів, які більші за 1000 грн. дати 30% знижки.
*/
// --------------------------------------------------------------------------------------------------
{
    document.write(`<article class="nb-card"><div class="nb-card-content">`)
    document.write(`<h4 class="nb-card-title">Задача 7</h4>`)
    const numbers = [450, 1200, 100, 800, 250, 1500, 1010, 8000, 990, 500, 7300, 150, 500, 340, 1200];

    numbers.forEach((el, i, arr) => { if (el > 1000) arr[i] = Math.floor(el * 0.7) })
    document.write(`<p class="nb-card-text text-card">Дано масив цін. Змінити цей масив так, що на ціни товарів, які більші за 1000 грн. дати 30% знижки.</p>`)
    document.write(`<p class="wrap">[${numbers}]</p>`)
    document.write(`</div></article>`)
}
// --------------------------------------------------------------------------------------------------
/*
8. Дано масив номерів авто. Сформувати новий масив тих, які починаються на «А»
*/
// --------------------------------------------------------------------------------------------------
{
    document.write(`<article class="nb-card"><div class="nb-card-content">`)
    document.write(`<h4 class="nb-card-title">Задача 8</h4>`)
    let carNumbers = [
        "АА1234ВВ",
        "ВС5678АК",
        "АІ9012СМ",
        "КА3456ЕН",
        "АВ7890ОР",
        "ВН1122ТХ",
        "АЕ3344ІК",
        "СВ5566АМ",
        "АТ7788ВО",
        "АР9900СА"
    ];
    const newArr = carNumbers.filter((element) => element[0] === "А")
    document.write(`<p class="nb-card-text text-card">Дано масив номерів авто. Сформувати новий масив тих, які починаються на «А»</p>`)
    document.write(`<p class="wrap">[${newArr}]</p>`)
    document.write(`</div></article>`)
}
// --------------------------------------------------------------------------------------------------
/*
9. Дано масив імен. Сформувати масив з перших літер цих імен.
*/
// --------------------------------------------------------------------------------------------------
{
    document.write(`<article class="nb-card"><div class="nb-card-content">`)
    document.write(`<h4 class="nb-card-title">Задача 9</h4>`)
    let names = [
        "Олександр",
        "Марія",
        "Андрій",
        "Софія",
        "Максим",
        "Анна",
        "Дмитро",
        "Олена",
        "Артем",
        "Катерина"
    ];

    const newArr = names.map((el) => el[0])
    document.write(`<p class="nb-card-text text-card">Дано масив імен. Сформувати масив з перших літер цих імен.</p>`)
    document.write(`<p class="wrap">[${newArr}]</p>`)
    document.write(`</div></article>`)
}
// --------------------------------------------------------------------------------------------------
/*
10. Дано масив цін у грн. Податок складає 20%. Сформувати масив, який буде містити величину сплаченого податку у грн.
*/
// --------------------------------------------------------------------------------------------------
{
    document.write(`<article class="nb-card"><div class="nb-card-content">`)
    document.write(`<h4 class="nb-card-title">Задача 10</h4>`)
    let prices = [100, 250, 80, 1200, 45.5, 300, 15, 750, 99.9, 500];

    const newArr = Array.from(prices, (el) => Math.floor(el * 0.2))
    document.write(`<p class="nb-card-text text-card">Дано масив цін у грн. Податок складає 20%. Сформувати масив, який буде містити величину сплаченого податку у грн.</p>`)
    document.write(`<p class="wrap">[${newArr}]</p>`)
    document.write(`</div></article>`)
}