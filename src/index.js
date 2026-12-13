import { renderTaskForm } from "./task/task.js";
import { toggleForm } from "./modal/modal.js";
import "./style.css";

const addTaskBtn = document.querySelector(".add-task-btn");
addTaskBtn.addEventListener("click", () => toggleForm("task", renderTaskForm));

const addProjectBtn = document.querySelector(".add-project-btn");
addProjectBtn.addEventListener("click", () => toggleForm("project"));
