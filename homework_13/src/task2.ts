"use strict"
/*
Задача 4. Дано масив хлопців і дівчат вивести всі можливі комбінації для танців з хлопців і дівчат.
*/

let girls = ["Олена", "Ольга", "Інна", "Вероніка"]
let boys = ["Петро", "Микола", "Іван", "Гаврило", "Степан"]

document.write(`<div>
    <p>Дівчата: ${girls}</p>
    <p>Хлопці:${boys}</p>
    </div>`)


let b = 0, g = 0
function calcDancersCombinations(b: number, g: number) {
    if (g !== girls.length) {
        document.write(`${girls[g]} - ${boys[b]}<br>`)
        b++
        if (b === boys.length) {
            g++
            b = 0
        }
        calcDancersCombinations(b, g)
    }
}
document.write(`<div>`)
calcDancersCombinations(b, g)
document.write(`</div`)