const STORAGE_KEY = "joey-todo-tasks";

export function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return null;

    const parsedTasks = JSON.parse(saved);
    if (!Array.isArray(parsedTasks)) return null;

    // Add defaults so older saved tasks without a date still work.
    return parsedTasks
      .filter((task) => task && typeof task.text === "string")
      .map((task, index) => ({
        id: task.id ?? index + 1,
        text: task.text,
        done: Boolean(task.done),
        dueDate: task.dueDate ?? "",
        priority: task.priority ?? "medium",
      }));
  } catch (error) {
    console.error("Could not load saved tasks:", error);
    return null;
  }
}

export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return true;
  } catch (error) {
    console.error("Could not save tasks:", error);
    return false;
  }
}