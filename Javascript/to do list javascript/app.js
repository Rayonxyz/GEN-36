import { loadTasks, saveTasks } from "./storage.js";
import { getStarterTasks } from "./api.js";

const form = document.querySelector("#task-form");
const nameInput = document.querySelector("#task-name");
const dueDateInput = document.querySelector("#due-date");
const priorityInput = document.querySelector("#priority");
const taskList = document.querySelector("#task-list");
const tasksLeft = document.querySelector("#tasks-left");
const filters = document.querySelector("#task-filters");
const loadStartersButton = document.querySelector("#load-starters");
const clearCompletedButton = document.querySelector("#clear-completed");
const appStatus = document.querySelector("#app-status");

const firstTasks = [
  { id: 1, text: "Lay my bed", done: true, dueDate: "", priority: "low" },
  { id: 2, text: "Brush my teeth", done: false, dueDate: "", priority: "high" },
  { id: 3, text: "Cook breakfast", done: false, dueDate: "", priority: "medium" },
  { id: 4, text: "Bathe the dog", done: false, dueDate: "", priority: "low" },
  { id: 5, text: "Leave for work", done: false, dueDate: "", priority: "medium" },
];

let tasks = [];
let currentFilter = "all";

function sortTasksByDate(taskArray) {
  return [...taskArray].sort((a, b) => {
    if (!a.dueDate && !b.dueDate) return 0;
    if (!a.dueDate) return 1;
    if (!b.dueDate) return -1;
    return a.dueDate.localeCompare(b.dueDate);
  });
}

// Updates the data, saves it, and redraws the list.
function updateTasks(nextTasks) {
  tasks = sortTasksByDate(nextTasks);
  const saved = saveTasks(tasks);
  renderTasks();

  if (!saved) {
    appStatus.textContent =
      "Tasks work for this session, but could not be saved in this browser.";
  }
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

function formatDueDate(date) {
  if (!date) return "No due date";

  const [year, month, day] = date.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function renderTasks() {
  const visibleTasks = tasks.filter((task) => {
    if (currentFilter === "active") return !task.done;
    if (currentFilter === "completed") return task.done;
    return true;
  });

  taskList.innerHTML = visibleTasks.length
    ? visibleTasks.map((task) => `
      <li data-id="${escapeHTML(String(task.id))}" class="flex items-start gap-3 rounded-xl border border-slate-100 bg-white px-4 py-3 transition hover:border-blue-200 hover:bg-blue-50/40">
        <input type="checkbox" data-action="toggle" aria-label="Mark ${escapeHTML(task.text)} complete" ${task.done ? "checked" : ""} class="mt-1 size-4 shrink-0 accent-blue-700">
        <div class="min-w-0 flex-1">
          <p class="break-words text-sm font-medium ${task.done ? "text-slate-400 line-through" : "text-slate-700"}">${escapeHTML(task.text)}</p>
          <p class="mt-1 text-xs text-slate-500">Due: ${formatDueDate(task.dueDate)} · ${escapeHTML(task.priority)} priority</p>
        </div>
        <button type="button" data-action="delete" class="rounded-lg px-2 py-1 text-xs font-semibold text-slate-500 hover:bg-rose-50 hover:text-rose-700" aria-label="Delete ${escapeHTML(task.text)}">Delete</button>
      </li>
    `).join("")
    : '<li class="rounded-xl bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">No tasks in this view.</li>';

  const remaining = tasks.filter((task) => !task.done).length;
  tasksLeft.textContent = `${remaining} ${remaining === 1 ? "task" : "tasks"} left`;

  clearCompletedButton.disabled = !tasks.some((task) => task.done);
  clearCompletedButton.classList.toggle(
    "opacity-50",
    clearCompletedButton.disabled
  );
}

function createNextId() {
  return tasks.reduce((largest, task) => {
    const numericId = Number(task.id);
    return Number.isFinite(numericId) ? Math.max(largest, numericId) : largest;
  }, 0) + 1;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = nameInput.value.trim();
  if (!text) {
    nameInput.focus();
    return;
  }

  updateTasks([
    ...tasks,
    {
      id: createNextId(),
      text,
      done: false,
      dueDate: dueDateInput.value,
      priority: priorityInput.value,
    },
  ]);

  form.reset();
  priorityInput.value = "medium";
  nameInput.focus();
});

// One delegated list listener handles checking and deleting tasks.
taskList.addEventListener("click", (event) => {
  const row = event.target.closest("li[data-id]");
  if (!row) return;

  const id = row.dataset.id;

  if (event.target.closest('[data-action="delete"]')) {
    updateTasks(tasks.filter((task) => String(task.id) !== id));
    return;
  }

  if (event.target.closest('[data-action="toggle"]')) {
    updateTasks(tasks.map((task) =>
      String(task.id) === id ? { ...task, done: !task.done } : task
    ));
  }
});

filters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  currentFilter = button.dataset.filter;

  filters.querySelectorAll("[data-filter]").forEach((filterButton) => {
    const active = filterButton === button;

    filterButton.className = active
      ? "rounded-full bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white"
      : "rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-blue-50";

    filterButton.setAttribute("aria-pressed", String(active));
  });

  renderTasks();
});

loadStartersButton.addEventListener("click", async () => {
  loadStartersButton.disabled = true;
  appStatus.textContent = "Loading starter tasks…";

  try {
    const starterTasks = await getStarterTasks();
    updateTasks(starterTasks);
    appStatus.textContent = "Starter tasks loaded.";
  } catch (error) {
    console.error("Could not load starter tasks:", error);
    appStatus.textContent =
      "Could not load starter tasks. Your saved tasks are still available; you can keep using the list.";
  } finally {
    loadStartersButton.disabled = false;
  }
});

clearCompletedButton.addEventListener("click", () => {
  updateTasks(tasks.filter((task) => !task.done));
  appStatus.textContent = "Completed tasks cleared.";
});

const savedTasks = loadTasks();
updateTasks(savedTasks ?? firstTasks);