"use strict"
/*
16. Танчики. На полі з 10 клітинок розміщують танк.
 За один крок танк може переміщуватися на відстань від 0 до 1 у  будь-якому напрямку  (в межах поля).
 При влучанні броня танка пошкоджується на 30 балів (всього 100). Гра продовжується поки або не закінчаться снаряди 
 (кількість вводиться з клавіатури) або не буде влучання. Спробуйте відоразити гру графічно.
*/
alert("Гра відбувається в консолі")
console.log("Ваша ціль знищити танк. Кожне попадання зменшує броню. Після попадання по ньому, танк починає маневрувати.")
console.log("Він переміщується на 1 клітинку в любому напрямку. Якщо він вийшов за край поля, то з'являється на протилежному.");

let score = 100;
const explosion = "💥"
const target = "🎯"
let cell = ""
let ammo = parseInt(prompt(`Ввкдіть кількість снарядів`, 0))
let tankStartPositionX = 1 + Math.floor(Math.random() * 5)
let tankStartPositionY = 1 + Math.floor(Math.random() * 2)

while (ammo > 0) {
    console.log(`У вас є ${ammo} снарядів.`)
    const coordinates = prompt("Введіть координати пострілу, через кому, у форматі Y, X")
    const cordArr = coordinates.split(",")

    if ((cordArr[0] == tankStartPositionY) && (cordArr[1] == tankStartPositionX)) {
        score -= 30
        if (score <= 0) {
            console.log("Танк знищено! Ви перемогли !");
            alert("Вітаю з перемогою !")
            break
        } else {
            console.log(`Ви влучили у танк. Броня танка - ${score}`)
            tankStartPositionX = (Math.random() < 0.5) ? tankStartPositionX + 1 : tankStartPositionX - 1
            tankStartPositionY = (Math.random() < 0.5) ? tankStartPositionY + 1 : tankStartPositionY - 1

            tankStartPositionX = toStayInField(tankStartPositionX, 1, 5)
            tankStartPositionY = toStayInField(tankStartPositionY, 1, 2)

            console.log("Танк перемістився");
            generateField(2, 5, target, cordArr)
        }
    } else {
        generateField(2, 5, explosion, cordArr)
    }
    console.log(cell)
    cell = ""
    ammo--
}
if (ammo <= 0) {
    console.log("Снарядів не залишилось");
    alert("Схоже у вас закінчились снаряди. Може наступного разу пощастить...")
}

function toStayInField(position, min, max) {
    let tankCord = position
    if (tankCord > max) tankCord = tankCord % max
    else if (tankCord < min) tankCord += max
    return tankCord
}

function generateField(y, x, icon, cord) {
    for (let n = 1; n <= y; n++) {
        for (let m = 1; m <= x; m++) {
            if ((n == cord[0]) && (m == cord[1])) {
                cell += `[${icon}]`
            }
            else cell += "[ ]"
        }
        cell += "\n"
    }
}
