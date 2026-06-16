function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <span>${taskText}</span>
        <div class="actions">
            <button class="done-btn" onclick="toggleDone(this)">Done</button>
            <button onclick="deleteTask(this)">Delete</button>
        </div>
    `;

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}

function deleteTask(btn) {
    btn.parentElement.parentElement.remove();
}

function toggleDone(btn) {
    const li = btn.parentElement.parentElement;
    li.classList.toggle("done");
}