import "./modal.css";
import { Task } from "../task/task.js";

const addTaskBtn = document.querySelector(".add-task-btn");
addTaskBtn.addEventListener("click", toggleForm);

const addTaskForm = document.querySelector(".add-task-form");
addTaskForm.addEventListener("submit", (event) => addTask(event));

const dialogEl = document.querySelector("dialog.modal");
const dueDateInput = document.getElementById("dueDate");

const cancelBtn = document.querySelector("button.cancel-btn");
cancelBtn.addEventListener("click", () => dialogEl.close());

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
  // tasks.add(
  //   new Task(
  //     formData.get("title"),
  //     formData.get("description"),
  //     formData.get("dueDate"),
  //     formData.get("priority"),
  //   ),
  // );
  // console.log(tasks);
  dialogEl.close();
}
