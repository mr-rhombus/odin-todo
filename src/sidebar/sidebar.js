import { iconsMap } from "../project/project.js";
import "./sidebar.css";

const projectsDiv = document.querySelector(".projects");

class ProjectRenderer {
  constructor() {
    this._projectIDs = [];
  }

  renderProjects(projects) {
    projects.forEach((project) => {
      if (!this._projectIDs.includes(project.id)) {
        this._projectIDs.push(project.id);
        projectsDiv.appendChild(this._renderProject(project));
      }
    });
  }

  _renderProject(project) {
    const container = document.createElement("div");

    const leftDiv = document.createElement("div");
    container.appendChild(leftDiv);

    const iconDiv = document.createElement("div");
    iconDiv.textContent = iconsMap[project.icon];
    leftDiv.appendChild(iconDiv);
    const nameDiv = document.createElement("div");
    nameDiv.textContent = project.name;
    leftDiv.appendChild(nameDiv);

    const taskCnt = document.createElement("div");
    taskCnt.textContent = project.getTaskCount();
    container.appendChild(taskCnt);

    return container;
  }
}

const projectRenderer = new ProjectRenderer();

export { projectRenderer };
