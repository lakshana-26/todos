const todos = [

    {
        title: "Reading",
        completed: true
    },

    {
        title: "Writing",
        completed: false
    },

    {
        title: "Playing",
        completed: true
    },

    {
        title: "Sleeping",
        completed: false
    }

]

const container =
    document.getElementById('todo-container')

todos.forEach(function(todo){

    const div =
        document.createElement('div')

    div.classList.add('todo-card')

    div.innerHTML = `

        <h3>${todo.title}</h3>

        <p>
            ${
                todo.completed
                ? 'Completed'
                : 'Not Completed'
            }
        </p>

    `

    container.appendChild(div)

})