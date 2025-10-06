
// script.js - TaskMaster basic task CRUD with localStorage

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("task-form");
  const input = document.getElementById("task-input");
  const tasksContainer = document.getElementById("tasks-container");
  const STORAGE_KEY = "taskmaster_tasks_v1";

  let tasks = loadTasks();

  renderTasks();

  // Add task
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    const task = { id: Date.now().toString(), text, done: false };
    tasks.unshift(task); // newest first
    saveTasks();
    renderTasks();
    input.value = "";
    input.focus();
  });

  // Render tasks
  function renderTasks() {
    tasksContainer.innerHTML = "";
    if (tasks.length === 0) {
      tasksContainer.innerHTML = `<div class="task-item" style="justify-content:center;color:rgba(255,255,255,0.8)">No tasks yet — add your first task!</div>`;
      return;
    }

    tasks.forEach(task => {
      const item = document.createElement("div");
      item.className = "task-item";
      item.dataset.id = task.id;

      // left area (checkbox + text)
      const left = document.createElement("div");
      left.className = "task-left";

      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = !!task.done;
      cb.addEventListener("change", () => toggleDone(task.id));

      const textEl = document.createElement("div");
      textEl.className = "task-text" + (task.done ? " completed" : "");
      textEl.textContent = task.text;

      // allow double-click to edit
      textEl.addEventListener("dblclick", () => startEdit(task.id, textEl));

      left.appendChild(cb);
      left.appendChild(textEl);

      // actions
      const actions = document.createElement("div");
      actions.className = "task-actions";

      const editBtn = document.createElement("button");
      editBtn.className = "btn-small";
      editBtn.title = "Edit";
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => startEdit(task.id, textEl));

      const delBtn = document.createElement("button");
      delBtn.className = "btn-small";
      delBtn.title = "Delete";
      delBtn.textContent = "Delete";
      delBtn.addEventListener("click", () => deleteTask(task.id));

      actions.appendChild(editBtn);
      actions.appendChild(delBtn);

      item.appendChild(left);
      item.appendChild(actions);

      tasksContainer.appendChild(item);
    });
  }

  // Toggle done
  function toggleDone(id) {
    tasks = tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
    saveTasks();
    renderTasks();
  }

  // Delete
  function deleteTask(id) {
    if (!confirm("Delete this task?")) return;
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    renderTasks();
  }

  // Start edit (replace text with input)
  function startEdit(id, textEl) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    const inputEdit = document.createElement("input");
    inputEdit.type = "text";
    inputEdit.className = "task-edit-input";
    inputEdit.value = task.text;

    // when losing focus, save
    inputEdit.addEventListener("blur", () => finishEdit(id, inputEdit.value));
    inputEdit.addEventListener("keydown", (e) => {
      if (e.key === "Enter") inputEdit.blur();
      if (e.key === "Escape") renderTasks();
    });

    // replace the text element with input
    textEl.replaceWith(inputEdit);
    inputEdit.focus();
    // move caret to end
    inputEdit.selectionStart = inputEdit.selectionEnd = inputEdit.value.length;
  }

  function finishEdit(id, newText) {
    newText = newText.trim();
    if (!newText) {
      // if empty, treat as delete
      if (confirm("Empty text — delete the task?")) {
        deleteTask(id);
      } else {
        renderTasks(); // restore
      }
      return;
    }
    tasks = tasks.map(t => t.id === id ? { ...t, text: newText } : t);
    saveTasks();
    renderTasks();
  }

  // Storage helpers
  function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }
  function loadTasks() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (err) {
      return [];
    }
  }
});
