const API = "http://localhost:3001/tasks"

// Get tasks

function getTasks(){

    fetch(API)

    .then(response => response.json())

    .then(data => {

        const container =
        document.getElementById("container");

        container.innerHTML = "";

        data.forEach(task => {

            container.innerHTML += `

            <div class = "card">

                <h3>${task.title}</h3>
                <button onclick= "editTask('${task.id}','${task.title}')">Edit</button>
                <button onclick= "deleteTask('${task.id}')">Delete</button>
            </div>

            `
        })

    })

}

// ------------------------------

// Post tasks

function addTask(){

    const taskInput =
    document.getElementById("taskInput")

    const task = {
        title: taskInput.value
    }

    fetch(API, {

        method: "POST",

        headers: {
            "Content-Type":"application/json"
        },

        body: JSON.stringify(task)

    })

    .then(() => {

        taskInput.value = "";

        getTasks()

    })

}

getTasks()

//Delete function 
function deleteTask(id){
    fetch(`${API}/${id}`, {
        method: "DELETE"
    })
    .then(() => getTasks()) 
}

//Update 
function editTask(id, title){
    document.getElementById("taskInput").value = title;
    editId = id;
    const btn = document.getElementById("mainBtn");
    btn.innerHTML = "Update Task";
    btn.setAttribute("onclick", "updateTask()");
}
function updateTask(){
    const updatedTask = {
        title: document.getElementById("taskInput").value
    }
    fetch(`${API}/${editId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedTask)
    })
    .then(() => {
        document.getElementById("taskInput").value = "";
        const btn = document.getElementById("mainBtn");
        btn.innerText = "Add Task";
        btn.setAttribute("onclick", "addTask()");
        getTasks();
    })
}
getTasks()