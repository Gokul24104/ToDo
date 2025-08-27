let tasks = JSON.parse(localStorage.getItem('tasks')) || []
let resultElement = document.querySelector('#result')

function renderTasks(array) {
    resultElement.innerHTML = ""
    array.forEach((item) => {
        let divElement = document.createElement('div')
        divElement.innerHTML += `<h1><input type="checkbox" ${item.isCompleted ? "checked" : ""}>${item.name}  ${item.isCompleted ? "Completed✓" : ""}</h1>
                                    <button>Delete</button>`
        divElement.querySelector('input').addEventListener('change',()=> {
            toggleComplete(item.id)
        })

        divElement.querySelector('button').addEventListener('click',()=> {
            deleteTasks(item.id)
        })
        resultElement.appendChild(divElement)
    })
}
renderTasks(tasks)

document.getElementById('addBtn').addEventListener('click', () => {
    let value = document.getElementById('taskInput').value
    let obj = { id: Date.now(), name: value, isCompleted: false }
    tasks.push(obj)
    localStorage.setItem('tasks', JSON.stringify(tasks))
    renderTasks(tasks)
})

function deleteTasks(taskID) {
    tasks = tasks.filter(item => item.id != taskID)
    localStorage.setItem('tasks', JSON.stringify(tasks))

    renderTasks(tasks)
}

document.getElementById('searchInput').addEventListener('keyup', () => {
    let searchKey = document.getElementById('searchInput').value
    let searchedTasks = tasks.filter(item => {
        return item.name.includes(searchKey)
    })
    renderTasks(searchedTasks)
})

function toggleComplete(taskID) {
    tasks = tasks.map((item) => {
        if (item.id == taskID) {
            item.isCompleted = !item.isCompleted
            return item
        } else {
            return item
        }
    })
    localStorage.setItem('tasks', JSON.stringify(tasks))
    renderTasks(tasks)
}