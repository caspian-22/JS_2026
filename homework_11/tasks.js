"use strict"
// Задача. Дано історію цін на цінні папери за деякий період (згенерувати від 1 до 10000)
const baseArray = Array.from({ length: 20 }, () => Math.floor(Math.random() * 10000) + 1);
// --------------------------------------------------------------------------------------------------
/*
1)Сформувати новий масив, у якому є тільки ті, що більші за 1000 грн.
*/
// --------------------------------------------------------------------------------------------------
{
    document.write(`<article class="nb-card"><div class="nb-card-content">`)
    document.write(`<h4 class="nb-card-title">Задача 1</h4>`)

    const newArr = baseArray.filter((el) => el > 1000)

    document.write(`<p class="nb-card-text text-card">Сформувати новий масив, у якому є тільки ті, що більші за 1000 грн.</p>`)
    document.write(`<p class="wrap">[${newArr}]</p>`)
    document.write(`</div></article>`)
}
// --------------------------------------------------------------------------------------------------
/*
Сформувати новий масив, у якому є номери тільки тих, що більші за 1000 грн.
*/
// --------------------------------------------------------------------------------------------------
{
    document.write(`<article class="nb-card"><div class="nb-card-content">`)
    document.write(`<h4 class="nb-card-title">Задача 2</h4>`)
    let acum = []
    const newArr = baseArray.reduce((prevEl, el, i) => {
        if (el > 1000) prevEl.push(i)
        return prevEl
    }, acum)


    document.write(`<p class="nb-card-text text-card">Сформувати новий масив, у якому є номери тільки тих, що більші за 1000 грн.</p>`)
    document.write(`<p class="wrap">[${newArr}]</p>`)
    document.write(`</div></article>`)
}
// --------------------------------------------------------------------------------------------------
/*
 3)Сформувати список з тих цін, які більші за попереднє значення
*/
// --------------------------------------------------------------------------------------------------
{
    document.write(`<article class="nb-card"><div class="nb-card-content">`)
    document.write(`<h4 class="nb-card-title">Задача 3</h4>`)

    const newArr = baseArray.filter((el, i, arr) => arr[i - 1] && el > arr[i - 1])

    document.write(`<p class="nb-card-text text-card">Сформувати список з тих цін, які більші за попереднє значення</p>`)
    document.write(`<p class="wrap">[${newArr}]</p>`)
    document.write(`</div></article>`)
}
// --------------------------------------------------------------------------------------------------
/*
Сформувати новий масив, що міститиме значення цін у відсотках стосовно максимального
*/
// --------------------------------------------------------------------------------------------------
{
    document.write(`<article class="nb-card"><div class="nb-card-content">`)
    document.write(`<h4 class="nb-card-title">Задача 4</h4>`)

    const maxPrice = baseArray.reduce((max, currentEl) => Math.max(max, currentEl), -Infinity)
    const newArr = baseArray.map((el) => Math.floor((el / maxPrice) * 100))

    document.write(`<p class="nb-card-text text-card">Сформувати новий масив, що міститиме значення цін у відсотках стосовно максимального</p>`)
    document.write(`<p class="wrap">[${newArr}]</p>`)
    document.write(`</div></article>`)
}
// // --------------------------------------------------------------------------------------------------
/*
      5)Підрахувати кількість змін цін
*/
// --------------------------------------------------------------------------------------------------
{
    document.write(`<article class="nb-card"><div class="nb-card-content">`)
    document.write(`<h4 class="nb-card-title">Задача 5</h4>`)
    const changeCounter = baseArray.reduce((counter, el, i, arr) => {
        if (arr[i - 1] && el !== arr[i - 1]) {
            counter++
        }
        return counter
    }, 0)

    document.write(`<p class="nb-card-text text-card">Підрахувати кількість змін цін</p>`)
    document.write(`<p class="wrap">[${changeCounter}]</p>`)
    document.write(`</div></article>`)
}
// --------------------------------------------------------------------------------------------------
/*
6)Визначити, чи є ціна, що менше 1000
*/
// --------------------------------------------------------------------------------------------------
{
    document.write(`<article class="nb-card"><div class="nb-card-content">`)
    document.write(`<h4 class="nb-card-title">Задача 6</h4>`)

    const isNum = baseArray.some(el => el < 1000)
    const answer = isNum ? "Так, є" : "Ні, немає"

    document.write(`<p class="nb-card-text text-card">Визначити, чи є ціна, що менше 1000</p>`)
    document.write(`<p class="wrap">[${answer}]</p>`)
    document.write(`</div></article>`)
}
// --------------------------------------------------------------------------------------------------
/*
7)Визначати, чи усі ціни більше за 1000
*/
// --------------------------------------------------------------------------------------------------
{
    document.write(`<article class="nb-card"><div class="nb-card-content">`)
    document.write(`<h4 class="nb-card-title">Задача 7</h4>`)

    const isNum = baseArray.every(el => el > 1000)
    const answer = isNum ? "Так, усі" : "Ні, не усі"

    document.write(`<p class="nb-card-text text-card">Визначити, чи усі ціни більше за 1000</p>`)
    document.write(`<p class="wrap">[${answer}]</p>`)
    document.write(`</div></article>`)
}
// --------------------------------------------------------------------------------------------------
/*
Підрахувати кількість цін, що більше за 1000
*/
// --------------------------------------------------------------------------------------------------
{
    document.write(`<article class="nb-card"><div class="nb-card-content">`)
    document.write(`<h4 class="nb-card-title">Задача 8</h4>`)

    const biggerCount = baseArray.reduce((counter, el) => {
        if (el > 1000) counter++
        return counter
    }, 0)

    document.write(`<p class="nb-card-text text-card">Підрахувати кількість цін, що більше за 1000</p>`)
    document.write(`<p class="wrap">[${biggerCount}]</p>`)
    document.write(`</div></article>`)
}
// --------------------------------------------------------------------------------------------------
/*
Підрахувати суму цін, що більше за 1000
*/
// --------------------------------------------------------------------------------------------------
{
    document.write(`<article class="nb-card"><div class="nb-card-content">`)
    document.write(`<h4 class="nb-card-title">Задача 9</h4>`)

    const sum = baseArray.reduce((sum, el) => {
        if (el > 1000) sum += el
        return sum
    }, 0)

    document.write(`<p class="nb-card-text text-card">Підрахувати суму цін, що більше за 1000</p>`)
    document.write(`<p class="wrap">[${sum}]</p>`)
    document.write(`</div></article>`)
}
// --------------------------------------------------------------------------------------------------
/*
Знайти першу ціну, що більше за 1000
*/
// --------------------------------------------------------------------------------------------------
{
    document.write(`<article class="nb-card"><div class="nb-card-content">`)
    document.write(`<h4 class="nb-card-title">Задача 10</h4>`)

    const firstFoundPrice = baseArray.find((el) => el > 1000)
    document.write(`<p class="nb-card-text text-card">Знайти першу ціну, що більше за 1000</p>`)
    document.write(`<p class="wrap">[${firstFoundPrice}]</p>`)
    document.write(`</div></article>`)
}
// --------------------------------------------------------------------------------------------------
/*
11)Знайти індекс першої ціни, що більше за 1000
*/
// --------------------------------------------------------------------------------------------------
{
    document.write(`<article class="nb-card"><div class="nb-card-content">`)
    document.write(`<h4 class="nb-card-title">Задача 11</h4>`)

    const firstFoundIndex = baseArray.findIndex(el => el > 1000)

    document.write(`<p class="nb-card-text text-card">Знайти індекс першої ціни, що більше за 1000</p>`)
    document.write(`<p class="wrap">[${firstFoundIndex}]</p>`)
    document.write(`</div></article>`)
}
// --------------------------------------------------------------------------------------------------
/*
12)Знайти останню ціну, що більше за 1000
*/
// --------------------------------------------------------------------------------------------------
{
    document.write(`<article class="nb-card"><div class="nb-card-content">`)
    document.write(`<h4 class="nb-card-title">Задача 12</h4>`)

    const lastPrice = baseArray.findLast(el => el > 1000)

    document.write(`<p class="nb-card-text text-card">Знайти останню ціну, що більше за 1000</p>`)
    document.write(`<p class="wrap">[${lastPrice}]</p>`)
    document.write(`</div></article>`)
}
// --------------------------------------------------------------------------------------------------
/*
13)Знайти індекс останньої ціни, що більше за 1000
*/
// --------------------------------------------------------------------------------------------------
{
    document.write(`<article class="nb-card"><div class="nb-card-content">`)
    document.write(`<h4 class="nb-card-title">Задача 13</h4>`)

    const findLastIndex = baseArray.findLastIndex(el => el > 1000)

    document.write(`<p class="nb-card-text text-card">Знайти індекс останньої ціни, що більше за 1000</p>`)
    document.write(`<p class="wrap">[${findLastIndex}]</p>`)
    document.write(`</div></article>`)
}