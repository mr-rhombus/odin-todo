import { iconsMap, getTaskCount } from "../project/project.js";
import { SELECTED_PROJECT_ID, setSelectedProjectID } from "../state.js";
import "./sidebar.css";

const projectsDiv = document.querySelector(".projects");

class ProjectRenderer {
  constructor() {
    this._selectedProjectId = null;
  }

  renderAllProjects() {
    const projects = JSON.parse(localStorage.getItem("projects"));
    projects.forEach((project) => {
      this.renderProject(project);
    });
    const selectedProjectIx = 0;
    this.setSelectedProject(selectedProjectIx, projects[selectedProjectIx].id);
  }

  renderProject(project) {
    const container = document.createElement("div");
    container.classList.add("project");

    const leftDiv = document.createElement("div");
    container.appendChild(leftDiv);

    const iconDiv = document.createElement("div");
    iconDiv.textContent = iconsMap[project.icon];
    leftDiv.appendChild(iconDiv);
    const nameDiv = document.createElement("div");
    nameDiv.textContent = project.name;
    leftDiv.appendChild(nameDiv);

    const taskCnt = document.createElement("div");
    taskCnt.textContent = getTaskCount(project.id);
    container.appendChild(taskCnt);

    projectsDiv.appendChild(container);
  }

  setSelectedProject(index, projectId) {
    const projects = document.querySelectorAll(".project");
    index = index == -1 ? projects.length - 1 : index;
    projects.forEach((project, ix) => {
      if (ix !== index) {
        project.classList.remove("selected-project");
      } else {
        project.classList.add("selected-project");
        setSelectedProjectID(projectId);
      }
    });
  }
}

const projectRenderer = new ProjectRenderer();

export { projectRenderer };
