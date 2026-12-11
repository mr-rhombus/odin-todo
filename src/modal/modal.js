import "./modal.css";
import { Task, tasks } from "../task/task.js";

const addTaskBtn = document.querySelector(".add-task-btn");
addTaskBtn.addEventListener("click", toggleForm);

const addTaskForm = document.querySelector(".add-task-form");
addTaskForm.addEventListener("submit", (event) => addTask(event));

function toggleForm() {
  const dialog = document.querySelector("dialog");
  if (dialog.open) {
    dialog.close();
  } else {
    dialog.showModal();
  }
}

function addTask(event) {
  event.preventDefault();
  const formData = new FormData(addTaskForm);
  console.log(new Task(formData.values()));
}
