const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const taskTemplate = document.querySelector("#task-template");
const remainingCount = document.querySelector("#remaining-count");
const emptyState = document.querySelector("#empty-state");
const todayLabel = document.querySelector("#today-label");
const themeToggle = document.querySelector("#theme-toggle");

const STORAGE_KEY = "simple-todo.tasks";
const THEME_KEY = "simple-todo.theme";

let tasks = loadTasks();

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function renderTasks() {
  taskList.replaceChildren();

  tasks.forEach((task) => {
    const item = taskTemplate.content.firstElementChild.cloneNode(true);
    item.dataset.id = task.id;
    item.classList.toggle("completed", task.completed);

    const text = item.querySelector(".task-text");
    text.textContent = task.text;

    const checkButton = item.querySelector(".check-button");
    checkButton.setAttribute(
      "aria-label",
      task.completed ? "Mark task incomplete" : "Mark task complete",
    );

    taskList.append(item);
  });

  const remaining = tasks.filter((task) => !task.completed).length;
  remainingCount.textContent =
    tasks.length === 0
      ? "0 tasks"
      : `${remaining} ${remaining === 1 ? "task" : "tasks"} left`;
  emptyState.hidden = tasks.length !== 0;
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.unshift({
    id: globalThis.crypto?.randomUUID
      ? globalThis.crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    text,
    completed: false,
  });

  taskInput.value = "";
  saveTasks();
  renderTasks();
});

taskList.addEventListener("click", (event) => {
  const item = event.target.closest(".task-item");
  if (!item) return;

  if (event.target.closest(".check-button")) {
    tasks = tasks.map((task) =>
      task.id === item.dataset.id
        ? { ...task, completed: !task.completed }
        : task,
    );
  } else if (event.target.closest(".delete-button")) {
    tasks = tasks.filter((task) => task.id !== item.dataset.id);
  } else {
    return;
  }

  saveTasks();
  renderTasks();
});

function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  themeToggle.setAttribute(
    "aria-label",
    theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
  );
}

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  localStorage.setItem(THEME_KEY, nextTheme);
  applyTheme(nextTheme);
});

const savedTheme = localStorage.getItem(THEME_KEY);
applyTheme(savedTheme === "dark" ? "dark" : "light");

todayLabel.textContent = new Intl.DateTimeFormat("en", {
  weekday: "long",
  month: "long",
  day: "numeric",
}).format(new Date());

renderTasks();
