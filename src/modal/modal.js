import "./modal.css";
import { Task, tasks } from "../task/task.js";

const addTaskBtn = document.querySelector(".add-task-btn");
addTaskBtn.addEventListener("click", toggleForm);

const addTaskForm = document.querySelector(".add-task-form");
addTaskForm.addEventListener("submit", (event) => addTask(event));

const dueDateInput = document.getElementById("dueDate");

function toggleForm() {
  const dialog = document.querySelector("dialog");
  if (dialog.open) {
    dialog.close();
  } else {
    // Default due date to 7d from today
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);
    const nextWeekDay = nextWeek.toISOString().split("T")[0]; // yyyy-MM-dd
    dueDateInput.value = nextWeekDay;

    dialog.showModal();
  }
}

function addTask(event) {
  event.preventDefault();
  const formData = new FormData(addTaskForm);
  tasks.add(
    new Task(
      formData.get("title"),
      formData.get("description"),
      formData.get("dueDate"),
      formData.get("priority"),
    ),
  );
  console.log(tasks);
}
