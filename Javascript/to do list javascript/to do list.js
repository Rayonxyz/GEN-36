// 1. Data
let tasks = [
  { id: 1, text: "Lay my bed", done: true },
  { id: 2, text: "Brush my teeth", done: false },
  { id: 3, text: "Cook breakfast", done: false },
  { id: 4, text: "Bathe the dog", done: false },
  { id: 5, text: "Leave for work", done: false },
];

let nextId = 6;
let currentFilter = "all";

function addTask(text) {
  tasks = [...tasks, { id: nextId++, text, done: false }];
}

// 2. Page
const form = document.querySelector("#task-form");
const input = document.querySelector("#task-name");
const list = document.querySelector("#task-list");
const tasksLeft = document.querySelector("#tasks-left");
const filterButtons = document.querySelector("#task-filters");

function renderTasks() {
  const visibleTasks = tasks.filter((task) => {
    if (currentFilter === "active") return !task.done;
    if (currentFilter === "completed") return task.done;
    return true;
  });

  list.innerHTML = visibleTasks.map((task) => `
    <li data-id="${task.id}" class="flex items-center gap-3 rounded-xl border border-slate-100 bg-white px-4 py-3 transition hover:border-blue-200 hover:bg-blue-50/40">
      <input type="checkbox" data-action="toggle" aria-label="Mark ${escapeHTML(task.text)} complete" ${task.done ? "checked" : ""} class="size-4 shrink-0 accent-blue-700">
      <span class="flex-1 text-sm font-medium ${task.done ? "text-slate-400 line-through" : "text-slate-700"}">${escapeHTML(task.text)}</span>
      <button type="button" data-action="delete" class="rounded-lg px-2 py-1 text-xs font-semibold text-slate-500 hover:bg-rose-50 hover:text-rose-700" aria-label="Delete ${escapeHTML(task.text)}">Delete</button>
    </li>
  `).join("");

  const remaining = tasks.filter((task) => !task.done).length;
  tasksLeft.textContent = `${remaining} ${remaining === 1 ? "task" : "tasks"} left`;
}

function escapeHTML(text) {
  return text.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

// 3. Events
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  addTask(text);
  input.value = "";
  renderTasks();
  input.focus();
});

// One list listener handles both toggling and deleting.
list.addEventListener("click", (event) => {
  const button = event.target.closest('[data-action="delete"]');

  if (button) {
    const id = Number(button.closest("li").dataset.id);
    tasks = tasks.filter((task) => task.id !== id);
    renderTasks();
    return;
  }

  const checkbox = event.target.closest('[data-action="toggle"]');

  if (checkbox) {
    const id = Number(checkbox.closest("li").dataset.id);
    tasks = tasks.map((task) =>
      task.id === id ? { ...task, done: !task.done } : task
    );
    renderTasks();
  }
});

filterButtons.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  currentFilter = button.dataset.filter;

  filterButtons.querySelectorAll("[data-filter]").forEach((filterButton) => {
    filterButton.className = filterButton === button
      ? "rounded-full bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white"
      : "rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-blue-50";
  });

  renderTasks();
});

// 4. Initial render
renderTasks();