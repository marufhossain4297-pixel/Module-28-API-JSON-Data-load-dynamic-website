const loadTodo = () => {
    const url = 'https://jsonplaceholder.typicode.com/todos'
    fetch(url)
    .then(res => res.json())
    .then(data => displayTodo(data))
}
loadTodo()
const displayTodo = (todos) => {
    //1
    const todoContainer = document.getElementById('todo-container')
    todoContainer.innerHTML = ''

    //2
    for(let todo of todos){
        console.log(todo)
        const todoCards = document.createElement('div')
        todoCards.innerHTML = `
        <div class="todo-card">
            <p>${todo.completed == true ? `<i class="fa-solid fa-square-check"></i>` : `<i class="fa-regular fa-square-check"></i>` }</p>
            <h4> ${todo.title} </h4>
        </div>
        `
        todoContainer.appendChild(todoCards)
    }
}