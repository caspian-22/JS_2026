"use strict"
/*
Морський бій. Випадковим чином на двовимірному полі розміром 6*6 розташовується 5 кораблів.
Користувач стріляє вказуючи координати. Гра продовжується поки не потоплено усі кораблі або у користувача не закінчаться снаряди.
*/
const renderArray = (array) => {
    for (const element of array) {
        console.log(element)
    }
}

const locationCheck = function (arr, chosenY, chosenX) {
    if (arr[chosenY][chosenX] === 1) return false
    if (arr[chosenY][chosenX] === 2) return false
    if (arr[chosenY][chosenX] === 0) return true

}
const startArr = Array.from({ length: 6 }, () => Array.from({ length: 6 }, () => 0))
const playArr = Array.from({ length: 6 }, () => Array.from({ length: 6 }, () => "🟦"))


function generateShips(array, shipsAmount) {
    while (shipsAmount > 0) {
        const rndRow = Math.floor(Math.random() * 6)
        const rndCol = Math.floor(Math.random() * 6)
        if (locationCheck(array, rndRow, rndCol)) {
            array[rndRow][rndCol] = 1

            const beforeY = rndRow - 1
            const afterY = rndRow + 1
            const beforeX = rndCol - 1
            const afterX = rndCol + 1

            markYNeighbors(array, beforeY, afterY, beforeX, afterX, rndRow, 0, 2)
        } else {
            continue
        }
        shipsAmount--
    }
    return array
}

function markYNeighbors(array, beforeY, afterY, beforeX, afterX, cordY, checkPrm, mark) {
    if (beforeY < 0) {
        for (let y = cordY; y <= afterY; y++) {
            markXNeighbors(array, beforeX, afterX, y, checkPrm, mark)
        }
    }
    if (afterY > (array.length - 1)) {
        for (let y = (array.length - 1); y >= beforeY; y--) {
            markXNeighbors(array, beforeX, afterX, y, checkPrm, mark)
        }
    }
    if (beforeY >= 0 && afterY <= (array.length - 1)) {
        for (let y = beforeY; y <= afterY; y++) {
            markXNeighbors(array, beforeX, afterX, y, checkPrm, mark)
        }
    }
}

function markXNeighbors(array, beforeX, afterX, y, checkPrm, mark) {
    for (let index = 0; index < array.length; index++) {
        if (beforeX < 0) {
            for (let x = 0; x <= afterX; x++) {
                if (array[y][x] === checkPrm) array[y][x] = mark
            }
        }
        if (afterX > (array[y].length - 1)) {
            for (let x = (array[y].length - 1); x >= beforeX; x--) {
                if (array[y][x] === checkPrm) array[y][x] = mark
            }
        }
        if (beforeX >= 0 && afterX <= (array[y].length - 1)) {
            for (let x = beforeX; x <= afterX; x++) {
                if (array[y][x] === checkPrm) {
                    array[y][x] = mark
                }

            }
        }
    }
}

let baseArr = generateShips(startArr, 5)

let ammo = parseInt(prompt(`Введіть кількість снарядів`, 10))
let shipCount = 5


while (true) {
    if (shipCount <= 0) {
        console.log("Ви перемогли, потопивши всі кораблі!!!!")
        break
    }
    if (ammo < 1) {
        console.log("Ви витратили усі боєприпаси!")
        console.log(`Знищено ${5 - shipCount} з 5 кораблів`)
        break
    }
    console.log(`Кількість снарядів: ${ammo}`);
    const userShot = prompt("Введіть координати вашого пострілу від 1 до 6 у форматі У,Х")?.split(",")
    if (userShot === undefined) {
        alert("Ви обрали закінчити гру!")
        break
    }
    const userY = userShot[0] - 1
    const userX = userShot[1] - 1

    const beforeY = userY - 1
    const afterY = userY + 1
    const beforeX = userX - 1
    const afterX = userX + 1

    if (baseArr[userY][userX] !== 1) playArr[userY][userX] = "❌"
    else {
        playArr[userY][userX] = "💥"
        markYNeighbors(playArr, beforeY, afterY, beforeX, afterX, userY, "🟦", "❌")
        shipCount--
    }

    renderArray(playArr)
    console.log(" ")
    ammo--
}


