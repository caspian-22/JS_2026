// 13. У закладі освіти повідомляється про початок навчального дня, тривалість уроку, кількість уроків.
//  Отримати розклад дзвінків на весь навчальний день. 

const dayStart = prompt(`Введіть годину початку уроків у форматі ХХ:УУ`, "8:30")
const dayStartArr = dayStart.split(':')
let lessonStartHours = Number(dayStartArr[0])
let lessonStartMinutes = Number(dayStartArr[1])

const dayStartInMinutes = lessonStartHours * 60 + lessonStartMinutes

const lessonDuration = parseInt(prompt(`введіть тривалість уроку у хвилинах`, 45))
const lessonsNumber = parseInt(prompt(`Введіть кількість уроків`, 6))

let totlaMinutes = dayStartInMinutes

for (let i = 1; i <= lessonsNumber; i++) {

    lessonStartHours = Math.floor((totlaMinutes) / 60)
    lessonStartMinutes = (totlaMinutes) % 60


    totlaMinutes += lessonDuration
    let lessonEndHours = Math.floor((totlaMinutes) / 60)
    let lessonEndMinutes = (totlaMinutes) % 60
    if (i === 3) totlaMinutes += 30
    else totlaMinutes += 15

    if (lessonStartMinutes == 0) lessonStartMinutes = "00"
    if (lessonEndMinutes == 0) lessonEndMinutes = "00"
    document.write(`<p>${i} урок   ${lessonStartHours}:${lessonStartMinutes} -- ${lessonEndHours}:${lessonEndMinutes}</p>`)

}