import { renderActions } from "../modal/modal.js";
import { projectRenderer } from "../sidebar/sidebar.js";
import "./project.css";

class Project {
  constructor(name, icon) {
    this.id = crypto.randomUUID();
    this.name = name;
    this.icon = icon;
  }

  add(project) {
    const projects = JSON.parse(localStorage.getItem("projects"));
    projects.push(project);
    localStorage.setItem("project", JSON.stringify(projects));
  }

  delete(project) {
    const projects = JSON.parse(localStorage.getItem("projects"));
    projects = projects.filter((el) => el.id !== project.id);
    localStorage.setItem("projects", JSON.stringify(projects));
  }

  edit(project) {
    this.delete(project);
    this.add(project);
  }
}

function getTaskCount(projectId) {
  const tasks = JSON.parse(localStorage.getItem("tasks"));
  return tasks.filter((t) => t.projectId === projectId).length;
}

const iconsMap = {
  rocket: "🚀",
  retro: "👾",
  sailboat: "⛵️",
  stonks: "📈",
  fire: "🔥",
  bolt: "✨",
  paper: "📝",
  palmtree: "🌴",
};

function renderProjectForm() {
  const form = document.createElement("form");
  form.method = "post";
  document.querySelector(".modal-content").appendChild(form);

  const h2 = document.createElement("h2");
  h2.textContent = "Add new Project";
  form.appendChild(h2);

  const iconNameParent = document.createElement("div");
  iconNameParent.classList.add("flex-row");
  form.appendChild(iconNameParent);

  // Icon
  const iconDiv = document.createElement("div");
  iconDiv.classList.add("form-field");
  const iconLab = document.createElement("label");
  iconLab.for = "icon";
  iconLab.textContent = "Icon";
  iconDiv.appendChild(iconLab);
  const iconSelect = document.createElement("select");
  iconSelect.name = "icon";
  iconSelect.id = "icon";
  iconSelect.classList.add("icon-select");
  const iconKeys = Object.keys(iconsMap);
  // Choose a random icon default
  const selectedName = iconKeys[Math.floor(Math.random() * iconKeys.length)];
  Object.entries(iconsMap).forEach(([name, emoji]) => {
    const iconOption = document.createElement("option");
    iconOption.value = name;
    iconOption.textContent = emoji;
    name === selectedName ? (iconOption.selected = true) : null;
    iconSelect.appendChild(iconOption);
  });
  iconDiv.appendChild(iconSelect);
  iconNameParent.appendChild(iconDiv);

  // Name
  const nameDiv = document.createElement("div");
  nameDiv.classList.add("form-field");
  nameDiv.classList.add("flex-1");
  const nameLabel = document.createElement("label");
  nameLabel.for = "title";
  nameLabel.textContent = "Project Name";
  nameDiv.appendChild(nameLabel);
  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.name = "title";
  nameInput.id = "title";
  nameInput.required = true;
  nameInput.autofocus = true;
  nameDiv.appendChild(nameInput);
  iconNameParent.appendChild(nameDiv);

  // Actions bar
  form.appendChild(renderActions("Create Project", addProject));
}

function addProject(event) {
  event.preventDefault();
  const form = document.querySelector("form");
  const formData = new FormData(form);
  const project = new Project(formData.get("title"), formData.get("icon"));
  // Persistence
  const projects = JSON.parse(localStorage.getItem("projects"));
  projects.push(project);
  localStorage.setItem("projects", JSON.stringify(projects));
  // Render in DOM
  projectRenderer.renderProject(project);
  projectRenderer.setSelectedProject(-1, project.id); // Newly added project is selected
}

export { renderProjectForm, iconsMap, getTaskCount };
