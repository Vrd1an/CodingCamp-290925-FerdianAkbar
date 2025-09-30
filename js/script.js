const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const totalEl = document.getElementById("total");
const doneEl = document.getElementById("done");
const pendingEl = document.getElementById("pending");
const progressEl = document.getElementById("progress");

const modal = document.getElementById("successModal");
const modalMessage = document.getElementById("modalMessage");
const closeModal = document.getElementById("closeModal");

const confirmModal = document.getElementById("confirmModal");
const confirmYes = document.getElementById("confirmYes");
const confirmNo = document.getElementById("confirmNo");

let tasks = [];
let editMode = false;
let editIndex = null;

// Show Modal Notification
function showNotification(msg) {
  modalMessage.textContent = msg;
  modal.style.display = "flex";
}

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});
window.addEventListener("click", (e) => {
  if (e.target === modal) modal.style.display = "none";
});

// Update Stats
function updateStats() {
  let total = tasks.length;
  let done = tasks.filter(t => t.completed).length;
  let pending = total - done;
  let progress = total > 0 ? Math.round((done / total) * 100) : 0;

  totalEl.textContent = total;
  doneEl.textContent = done;
  pendingEl.textContent = pending;
  progressEl.textContent = progress + "%";
}

// Render Tasks
function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    let li = document.createElement("li");
    li.className = "task " + (task.completed ? "completed" : "");

    let info = document.createElement("div");
    info.className = "task-info";
    info.innerHTML = `
      <span class="task-title">${task.text}</span>
      <span class="task-date">${task.date || "no date"}</span>
    `;

    let actions = document.createElement("div");
    actions.className = "actions";

  // Check / Uncheck Button
let checkBtn = document.createElement("button");
checkBtn.className = "check";
checkBtn.textContent = task.completed ? "❌" : "✔"; // toggle icon
checkBtn.addEventListener("click", () => {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
  showNotification(
    tasks[index].completed
      ? "Task selesai!"
      : "Task dikembalikan ke pending!"
  );
});

    // Edit Button
    let editBtn = document.createElement("button");
    editBtn.className = "edit";
    editBtn.textContent = "✎";
    editBtn.addEventListener("click", () => {
      taskInput.value = task.text;
      taskDate.value = task.date;
      addBtn.textContent = "Update Task";
      editMode = true;
      editIndex = index;
    });

    // Delete Button
    let deleteBtn = document.createElement("button");
    deleteBtn.className = "delete";
    deleteBtn.textContent = "🗑";
    deleteBtn.addEventListener("click", () => {
      tasks.splice(index, 1);
      renderTasks();
      showNotification("Task berhasil dihapus!");
    });

    actions.appendChild(checkBtn);
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(info);
    li.appendChild(actions);
    taskList.appendChild(li);
  });

  updateStats();
}

// Add or Update Task
addBtn.addEventListener("click", () => {
  let text = taskInput.value.trim();
  let date = taskDate.value;

  // 🔹 Validasi input
  if (!text && !date) {
    showNotification("Task dan tanggal harus diisi!");
    return;
  }
  if (!text) {
    showNotification("Task tidak boleh kosong!");
    return;
  }
  if (!date) {
    showNotification("Tanggal harus diisi!");
    return;
  }

  if (editMode) {
    // Update
    tasks[editIndex].text = text;
    tasks[editIndex].date = date;
    showNotification("Task berhasil diperbarui!");
    addBtn.textContent = "Add Task";
    editMode = false;
    editIndex = null;
  } else {
    // Tambah
    tasks.push({ text, date, completed: false });
    showNotification("Task berhasil ditambahkan!");
  }

  taskInput.value = "";
  taskDate.value = "";
  renderTasks();
});


deleteAllBtn.addEventListener("click", () => {
  if (tasks.length === 0) {
    showNotification("Tidak ada task untuk dihapus!");
    return;
  }
  // tampilkan modal konfirmasi
  confirmModal.style.display = "flex";
});

confirmYes.addEventListener("click", () => {
  tasks = [];
  renderTasks();
  confirmModal.style.display = "none";
  showNotification("Semua task berhasil dihapus!");
});

confirmNo.addEventListener("click", () => {
  confirmModal.style.display = "none";
});
