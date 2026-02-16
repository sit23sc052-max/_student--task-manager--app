console.log("JS connected");

let input = document.getElementById("taskInput");
let dueDateInput = document.getElementById("dueDate");
let button = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");
let counter = document.getElementById("taskCounter");
window.onload = function () {
    let savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    savedTasks.forEach(task => createTask(task));
    updateCounter();
};
button.onclick = function () {

    if (input.value.trim() === "") return;

    let taskObject = {
        text: input.value,
        completed: false,
        dueDate: dueDateInput.value
    };

    saveTask(taskObject);
    createTask(taskObject);

    input.value = "";
    dueDateInput.value = "";

    updateCounter();
};
input.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        button.click();
    }
});
function createTask(taskObject) {

    let li = document.createElement("li");
    let tickBtn = document.createElement("button");
    tickBtn.textContent = "✔️";
    let span = document.createElement("span");
    span.textContent = taskObject.text;
    if (taskObject.completed) {
        span.classList.add("completed");
        tickBtn.style.backgroundColor = "green";
        tickBtn.style.color = "white";
    }
    tickBtn.onclick = function () {

        taskObject.completed = !taskObject.completed;

        if (taskObject.completed) {
            span.classList.add("completed");
            tickBtn.style.backgroundColor = "green";
            tickBtn.style.color = "white";
        } else {
            span.classList.remove("completed");
            tickBtn.style.backgroundColor = "";
            tickBtn.style.color = "";
        }

        updateStorage();
        updateCounter();
    };

    li.appendChild(tickBtn);
    li.appendChild(span);
    if (taskObject.dueDate) {

        let dateElement = document.createElement("small");
        dateElement.textContent = "  Due: " + taskObject.dueDate;
        dateElement.style.marginLeft = "10px";

        li.appendChild(dateElement);
        if (!taskObject.completed) {

            let today = new Date();
            today.setHours(0, 0, 0, 0);

            let due = new Date(taskObject.dueDate);
            due.setHours(0, 0, 0, 0);

            if (due.getTime() < today.getTime()) {
                li.classList.add("overdue");
            }
        }
    }
    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";

    editBtn.onclick = function () {
        let newText = prompt("Edit your task:", taskObject.text);

        if (newText !== null && newText.trim() !== "") {
            taskObject.text = newText;
            span.textContent = newText;
            updateStorage();
        }
    };

    li.appendChild(editBtn);
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.onclick = function () {
        li.remove();
        removeTask(taskObject);
        updateCounter();
    };

    li.appendChild(deleteBtn);

    taskList.appendChild(li);
}
function saveTask(taskObject) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(taskObject);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function removeTask(taskObject) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter(task => task.text !== taskObject.text);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function updateStorage() {
    let tasks = [];
    document.querySelectorAll("#taskList li").forEach(li => {

        let span = li.querySelector("span");
        let text = span.textContent;
        let completed = span.classList.contains("completed");

        let small = li.querySelector("small");
        let dueDate = small ? small.textContent.replace("Due: ", "").trim() : "";

        tasks.push({ text, completed, dueDate });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function updateCounter() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    let total = tasks.length;
    let completed = tasks.filter(task => task.completed).length;
    let pending = total - completed;

    counter.textContent =
        "Total: " + total +
        " | Completed: " + completed +
        " | Pending: " + pending;
}
function filterTasks(type) {

    let savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

    taskList.innerHTML = "";

    savedTasks.forEach(function (task) {

        if (type === "all" && !task.completed) {
            createTask(task);
        }
        else if (type === "completed" && task.completed) {
            createTask(task);
        }
        else if (type === "pending" && !task.completed) {
            createTask(task);
        }

    });
}

function clearAllTasks() {
    localStorage.removeItem("tasks");
    taskList.innerHTML = "";
    updateCounter();
}








