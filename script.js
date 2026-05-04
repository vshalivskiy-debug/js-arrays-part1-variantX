let tasks = [
    {
        title: "Зробити практичну роботу",
        priority: "high",
        status: "progress",
        date: "2026-05-01"
    },
    {
        title: "Підготувати звіт",
        priority: "medium",
        status: "todo",
        date: "2026-05-05"
    },
    {
        title: "Здати роботу",
        priority: "high",
        status: "done",
        date: "2026-05-03"
    }
];

function renderTasks(array = tasks) {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    array.forEach((task, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <b>${task.title}</b> |
            Пріоритет: ${task.priority} |
            Статус: ${task.status} |
            Дата: ${task.date}
            <button onclick="changeStatus(${index})">Змінити статус</button>
            <button onclick="deleteTask(${index})">Видалити</button>
        `;

        taskList.appendChild(li);
    });

    showStats();
}

function addTask() {
    const title = document.getElementById("title").value;
    const priority = document.getElementById("priority").value;
    const status = document.getElementById("status").value;
    const date = document.getElementById("date").value;

    if (title === "" || date === "") {
        alert("Заповніть всі поля!");
        return;
    }

    const newTask = {
        title,
        priority,
        status,
        date
    };

    tasks.push(newTask);

    document.getElementById("title").value = "";
    document.getElementById("date").value = "";

    renderTasks();
}

function changeStatus(index) {
    tasks[index].status = "done";
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

function filterByPriority(priority) {
    const result = tasks.filter(task => task.priority === priority);
    renderTasks(result);
}

function filterByStatus(status) {
    const result = tasks.filter(task => task.status === status);
    renderTasks(result);
}

function showAll() {
    renderTasks(tasks);
}

function showOverdue() {
    const today = new Date();
    const result = tasks.filter(task => {
        return new Date(task.date) < today && task.status !== "done";
    });

    renderTasks(result);
}

function showStats() {
    const done = tasks.filter(task => task.status === "done").length;
    const progress = tasks.filter(task => task.status === "progress").length;
    const todo = tasks.filter(task => task.status === "todo").length;

    document.getElementById("stats").innerHTML = `
        Виконано: ${done}<br>
        У процесі: ${progress}<br>
        Очікує: ${todo}<br>
        Всього задач: ${tasks.length}
    `;
}

// ===== ТРАНСФОРМАЦІЇ МАСИВІВ =====

function flatten(arr) {
    return arr.flat(Infinity);
}

function groupBy(arr, key) {
    return arr.reduce((result, item) => {
        const group = item[key];
        if (!result[group]) {
            result[group] = [];
        }
        result[group].push(item);
        return result;
    }, {});
}

function unique(arr) {
    return [...new Set(arr)];
}

function chunk(arr, size) {
    let result = [];

    for (let i = 0; i < arr.length; i += size) {
        result.push(arr.slice(i, i + size));
    }

    return result;
}

function showArrayExamples() {
    const output = document.getElementById("arrayOutput");

    const numbers = [1, 2, 2, 3, 4, 4, 5];
    const nested = [1, [2, 3], [4, [5, 6]]];

    output.textContent =
        "flatten: " + JSON.stringify(flatten(nested)) + "\n" +
        "unique: " + JSON.stringify(unique(numbers)) + "\n" +
        "chunk: " + JSON.stringify(chunk(numbers, 2)) + "\n" +
        "groupBy priority: " + JSON.stringify(groupBy(tasks, "priority"), null, 2);
}

renderTasks();
showArrayExamples();