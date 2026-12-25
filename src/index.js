import { openModal } from "./modal/modal.js";
import { renderTaskForm } from "./task/task.js";
import { renderProjectForm } from "./project/project.js";
import { projectRenderer } from "./sidebar/sidebar.js";
import "./style.css";

let SELECTED_PROJECT_ID = null;

function setSelectedProjectID(id) {
  SELECTED_PROJECT_ID = id;
}

const addTaskBtn = document.querySelector(".add-task-btn");
addTaskBtn.addEventListener("click", () => openModal(renderTaskForm));

const addProjectBtn = document.querySelector(".add-project-btn");
addProjectBtn.addEventListener("click", () => openModal(renderProjectForm));

projectRenderer.renderAllProjects();

export { SELECTED_PROJECT_ID, setSelectedProjectID };
