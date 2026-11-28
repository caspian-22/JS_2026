"use strict"
/*
16. Танчики. На полі з 10 клітинок розміщують танк.
 За один крок танк може переміщуватися на відстань від 0 до 1 у  будь-якому напрямку  (в межах поля).
 При влучанні броня танка пошкоджується на 30 балів (всього 100). Гра продовжується поки або не закінчаться снаряди 
 (кількість вводиться з клавіатури) або не буде влучання. Спробуйте відоразити гру графічно.

 17.Спробуйте модифікувати попередню гру для випадку, коли танк також може стріляти по вашій гарматі 
 (ваша гармата також знаходиться на цьому ж полі).
*/

alert("Гра відбувається в консолі")
console.log("Ваша ціль знищити танк. Кожне попадання зменшує броню. Після попадання по ньому, танк починає маневрувати.")
console.log("Він переміщується на 1 клітинку в любому напрямку. Якщо він вийшов за край поля, то з'являється на протилежному.");
console.log("Танк може наїхати на вашу гармату, або знищити її пострілом.");

let score = 100;
const explosion = "💥"
const target = "🎯"
const gun = "🔫"
const mark = "❗"
let cell = ""

let ammo = parseInt(prompt(`Ввкдіть кількість снарядів`, 0))
let gunX = 1 + Math.floor(Math.random() * 5)
let gunY = 1 + Math.floor(Math.random() * 2)

let tankStartPositionX = 1 + Math.floor(Math.random() * 5)
let tankStartPositionY = 1 + Math.floor(Math.random() * 2)

while ((gunX === tankStartPositionX) && (gunY === tankStartPositionY)) {
    gunX = 1 + Math.floor(Math.random() * 5)
    gunY = 1 + Math.floor(Math.random() * 2)
}

while (ammo > 0) {
    console.log(`У вас є ${ammo} снарядів.`)
    const coordinates = prompt("Введіть координати пострілу, через кому, у форматі Y, X")
    const cordArr = coordinates.split(",")

    const tankShootY = 1 + Math.floor(Math.random() * 2)
    const tankShootX = 1 + Math.floor(Math.random() * 5)
    console.log("Танк робить постріл")

    if ((tankShootY === gunY) && (tankShootX === gunX)) {
        alert("Танк влучив у вашу гармату. Ви програли !")
        break
    } else {
        console.log("Танк промахнувся. Гармата залишається неушкодженою")
    }

    console.log("Ви робите постріл")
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
            if (isGunDetected) {
                console.log("Гармата знаходиться під обстрілом...")
                alert("Танк знайшов і знищив вашу гармату. Ви програли !")
                break
            }
            generateField(2, 5, target, cordArr, gun, gunX, gunY, mark)
        }
    } else {
        generateField(2, 5, explosion, cordArr, gun, gunX, gunY, mark)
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

function isGunDetected() {
    if ((tankX === gunX) && (tankY === gunY)) return true
}

function generateField(y, x, icon, cord, gun, gunX, gunY, mark) {
    for (let n = 1; n <= y; n++) {
        for (let m = 1; m <= x; m++) {
            if (((n == gunY) && (m == gunX)) && ((n == cord[0]) && (m == cord[1]))) {
                alert("Ви вистрілили по клітинці з гарматою !!! Не робіть так більше !")
                cell += `[${mark}]`
            } else if ((n == gunY) && (m == gunX)) {
                cell += `[${gun}]`
            }
            else {
                if ((n == cord[0]) && (m == cord[1])) {
                    cell += `[${icon}]`
                }
                else cell += "[ ]"
            }
        }
        cell += "\n"
    }
}
