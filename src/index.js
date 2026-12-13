import { toggleForm } from "./modal/modal.js";
import { renderTaskForm } from "./task/task.js";
import { renderProjectForm } from "./project/project.js";
import "./style.css";

const addTaskBtn = document.querySelector(".add-task-btn");
addTaskBtn.addEventListener("click", () => toggleForm(renderTaskForm));

const addProjectBtn = document.querySelector(".add-project-btn");
addProjectBtn.addEventListener("click", () => toggleForm(renderProjectForm));
