"use strict"

const multiArr = Array.from({ length: 10 }, () => Array.from({ length: 10 }, () => 1 + Math.floor(Math.random() * 200)))

let arrayHolder = document.querySelector(".array-holder")
let subarrayCollection = document.getElementsByClassName("subarray")
let sumCollection = document.getElementsByClassName("sum")
arrayHolder.innerHTML = renderArray(multiArr)

// ------------------------------------------------FUNCTIONS -----------------------------------------------------------
function getSubArray(mainArr, startRow, finishRow, startCol, finishCol) {
    let fatherArr = []
    for (let row = startRow; row < finishRow; row++) {
        let childArr = []
        for (let col = startCol; col < finishCol; col++) {
            childArr.push(mainArr[row][col])
        }
        fatherArr.push(childArr)
    }
    return fatherArr
}

function renderArray(array) {
    let content = ""
    for (const row of array) {
        content += `<p>[${row}]</p>`
    }
    return content
}

function summarizeArrElements(array) {
    let sum = 0
    for (const row of array) {
        sum += row.reduce((acumulator, el) => acumulator + el, 0)
    }
    return sum
}
function summarizeCols(array, start, step) {
    let sum = 0
    for (let col = start; col < array.length; col += step) {
        sum += array[col]

    }
    return sum
}
// --------------------------------------------------------------------------------------------------------------------
/*
1)	номери рядків від 0 до половини, стовпці від 0 до половини
*/
// -------------------------------------------------------------------------------------------------------------------
{
    const subArrPlace = subarrayCollection[0]
    const sumPlace = sumCollection[0]

    const halfLength = multiArr.length / 2
    const newArr = getSubArray(multiArr, 0, halfLength, 0, halfLength)

    subArrPlace.innerHTML = renderArray(newArr)
    sumPlace.innerText = summarizeArrElements(newArr)

}
// -------------------------------------------------------------------------------------------------------------------
/*
2)	номери рядків від 0 до половини, стовпці від половини до кінця
*/
// -------------------------------------------------------------------------------------------------------------------
{
    const subArrPlace = subarrayCollection[1]
    const sumPlace = sumCollection[1]

    const halfLength = multiArr.length / 2
    const rowEnd = multiArr[0].length
    const newArr = getSubArray(multiArr, 0, halfLength, halfLength, rowEnd)

    subArrPlace.innerHTML = renderArray(newArr)
    sumPlace.innerText = summarizeArrElements(newArr)

}
// -------------------------------------------------------------------------------------------------------------------
/*
3)номери рядків (від половини до кінця, стовпці від 0 до половини)
*/
// -------------------------------------------------------------------------------------------------------------------
{
    const subArrPlace = subarrayCollection[2]
    const sumPlace = sumCollection[2]

    const halfLength = multiArr.length / 2
    const halfRow = multiArr[0].length / 2

    const newArr = getSubArray(multiArr, halfLength, multiArr.length, 0, halfRow)

    subArrPlace.innerHTML = renderArray(newArr)
    sumPlace.innerText = summarizeArrElements(newArr)

}
// -------------------------------------------------------------------------------------------------------------------
/*
4) номери рядків від половини до кінця , стовпці від половини до кінця
*/
// -------------------------------------------------------------------------------------------------------------------
{
    const subArrPlace = subarrayCollection[3]
    const sumPlace = sumCollection[3]

    const halfLength = multiArr.length / 2
    const halfRow = multiArr[0].length / 2

    const newArr = getSubArray(multiArr, halfLength, multiArr.length, halfRow, multiArr[0].length)

    subArrPlace.innerHTML = renderArray(newArr)
    sumPlace.innerText = summarizeArrElements(newArr)

}
// -------------------------------------------------------------------------------------------------------------------
/*
    Знайти суму парних рядків 
*/
// -------------------------------------------------------------------------------------------------------------------
{
    const sumPlace = sumCollection[4]
    let evenSum = 0
    for (let index = 0; index < multiArr.length; index += 2) {
        evenSum += summarizeCols(multiArr[index], 0, 1)
    }
    sumPlace.innerText = evenSum
}
// -------------------------------------------------------------------------------------------------------------------
/*
     Суму непарних стовпців
*/
// -------------------------------------------------------------------------------------------------------------------
{
    const sumPlace = sumCollection[5]
    let oddSum = 0
    for (let row = 0; row < multiArr.length; row++) {
        oddSum += summarizeCols(multiArr[row], 1, 2)
    }
    sumPlace.innerText = oddSum
}
// -------------------------------------------------------------------------------------------------------------------
/*
7) У парних рядках – непарні стовпці, у непарних – парні.
*/
// -------------------------------------------------------------------------------------------------------------------
{
    const evenSumPlace = sumCollection[6]
    const oddSumPlace = sumCollection[7]
    const sumPlace = sumCollection[8]

    let evenSum = 0, oddSum = 0;
    for (let row = 0; row < multiArr.length; row++) {
        if (row % 2 === 0) {
            evenSum += summarizeCols(multiArr[row], 1, 2)
        } else {
            oddSum += summarizeCols(multiArr[row], 0, 2)
        }

    }
    let totalSum = evenSum + oddSum
    evenSumPlace.innerText = evenSum
    oddSumPlace.innerText = oddSum
    sumPlace.innerText = totalSum
}