let tasks = [];

document.getElementById("addBtn").onclick = addTask;
document.getElementById("filterSelect").onchange = renderTable;
document.getElementById("deleteAllBtn").onclick = () => {
    tasks = [];
    renderTable();
};

// Fungsi tambah task
function addTask() {
    let name = document.getElementById("taskInput").value.trim();
    let date = document.getElementById("dateInput").value;

    if (name === "") return alert("Task tidak boleh kosong!");

    tasks.push({
        name,
        date: date || "-",
        status: "pending"
    });

    document.getElementById("taskInput").value = "";
    document.getElementById("dateInput").value = "";

    renderTable();
}

// Fungsi render tabel
function renderTable() {
    const tbody = document.getElementById("tableBody");
    const filter = document.getElementById("filterSelect").value;

    let filtered = tasks.filter(t =>
        filter === "all" ? true : t.status === filter
    );

    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" class="empty">No task found</td></tr>`;
        return;
    }

    tbody.innerHTML = "";

    filtered.forEach((task, index) => {
        let row = `
            <tr>
                <td>${task.name}</td>
                <td>${task.date}</td>
                <td>
                    <button onclick="toggleStatus(${index})">
                        ${task.status === "pending" ? "Pending" : "Completed"}
                    </button>
                </td>
                <td>
                    <button class="danger" onclick="deleteTask(${index})">Delete</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

// Fungsi ubah status
function toggleStatus(i) {
    tasks[i].status = tasks[i].status === "pending" ? "completed" : "pending";
    renderTable();
}

// Fungsi hapus satu task
function deleteTask(i) {
    tasks.splice(i, 1);
    renderTable();
}
