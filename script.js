// const student = {
//     name: 'Abul',
//     age: 27,
//     fruit: 'Kiwi',
//     dish: 'Halim',
//     isRich: false,
// }
// console.log(student)

// //object to JSON
// const studentJson = JSON.stringify(student)
// console.log(studentJson)

// //JSON to object
// const studentJsonToNormal = JSON.parse(studentJson)
// console.log(studentJsonToNormal)


function loadData() {
    const ressult = fetch('https://jsonplaceholder.typicode.com/todos/1')
        .then(res => res.json())
        .then(json => console.log(json))
    console.log(ressult)
}