import { openModal } from "./modal/modal.js";
import { renderTaskForm } from "./task/task.js";
import { renderProjectForm, PROJECTS } from "./project/project.js";
import { projectRenderer } from "./sidebar/sidebar.js";
import "./style.css";

const addTaskBtn = document.querySelector(".add-task-btn");
addTaskBtn.addEventListener("click", () => openModal(renderTaskForm));

const addProjectBtn = document.querySelector(".add-project-btn");
addProjectBtn.addEventListener("click", () => openModal(renderProjectForm));

projectRenderer.renderAllProjects(PROJECTS);
