const API_URL = "http://localhost:5000";

async function signup() {

    const name = document.getElementById("signup-name").value;

    const email = document.getElementById("signup-email").value;

    const password = document.getElementById("signup-password").value;

    const response = await fetch(`${API_URL}/signup`, {

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            name,
            email,
            password
        })
    });

    const data = await response.json();

    alert(data.message);

    window.location.href = "login.html";
}

async function login() {

    const email = document.getElementById("login-email").value;

    const password = document.getElementById("login-password").value;

    const response = await fetch(`${API_URL}/login`, {

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            email,
            password
        })
    });

    const data = await response.json();

    localStorage.setItem("token", data.token);

    window.location.href = "dashboard.html";
}

async function createTask() {

    const title = document.getElementById("task-title").value;

    const description = document.getElementById("task-description").value;

    const token = localStorage.getItem("token");

    await fetch(`${API_URL}/tasks`, {

        method:"POST",

        headers:{
            "Content-Type":"application/json",
            Authorization: token
        },

        body:JSON.stringify({
            title,
            description
        })
    });

    loadTasks();
}

async function loadTasks() {

    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/tasks`, {

        headers:{
            Authorization: token
        }
    });

    const tasks = await response.json();

    const taskList = document.getElementById("task-list");

    taskList.innerHTML = "";

    tasks.forEach(task => {

        taskList.innerHTML += `
        
            <div class="task-card">

                <h3>${task.title}</h3>

                <p>${task.description}</p>

                <button onclick="updateTask('${task._id}')">
                    Update
                </button>

                <button onclick="deleteTask('${task._id}')">
                    Delete
                </button>

            </div>
        `;
    });
}

async function updateTask(id) {

    const newTitle = prompt("Enter New Title");

    const newDescription = prompt("Enter New Description");

    const token = localStorage.getItem("token");

    await fetch(`${API_URL}/tasks/${id}`, {

        method:"PUT",

        headers:{
            "Content-Type":"application/json",
            Authorization: token
        },

        body:JSON.stringify({
            title:newTitle,
            description:newDescription
        })
    });

    loadTasks();
}

async function deleteTask(id) {

    const token = localStorage.getItem("token");

    await fetch(`${API_URL}/tasks/${id}`, {

        method:"DELETE",

        headers:{
            Authorization: token
        }
    });

    loadTasks();
}

if(window.location.pathname.includes("dashboard.html")) {

    loadTasks();
}