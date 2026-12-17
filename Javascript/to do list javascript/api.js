export async function getJson(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }

  return response.json();
}

export async function getStarterTasks() {
  const todos = await getJson(
    "https://jsonplaceholder.typicode.com/todos?_limit=5"
  );

  return todos.map((todo) => ({
    id: todo.id,
    text: todo.title,
    done: todo.completed,
    dueDate: "",
    priority: "medium",
  }));
}