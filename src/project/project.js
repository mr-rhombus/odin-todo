import { renderActions } from "../modal/modal.js";
import { TaskBank } from "../task/task.js";

const PROJECTS = [];

class Project {
  constructor(name, icon) {
    this.id = crypto.randomUUID();
    this.name = name;
    this.icon = icon;
    this._tasks = new TaskBank();
  }

  add(project) {
    PROJECTS.push(project);
  }

  delete(project) {
    PROJECTS = PROJECTS.filter((el) => el.id !== project.id);
  }

  edit(project) {
    this.delete(project);
    this.add(project);
  }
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

  const iconTitleParent = document.createElement("div");
  iconTitleParent.classList.add("flex-row");
  form.appendChild(iconTitleParent);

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
  iconTitleParent.appendChild(iconDiv);

  // Title
  const titleDiv = document.createElement("div");
  titleDiv.classList.add("form-field");
  titleDiv.classList.add("flex-1");
  const titleLabel = document.createElement("label");
  titleLabel.for = "title";
  titleLabel.textContent = "Project Title";
  titleDiv.appendChild(titleLabel);
  const titleInput = document.createElement("input");
  titleInput.type = "text";
  titleInput.name = "title";
  titleInput.id = "title";
  titleInput.required = true;
  titleDiv.appendChild(titleInput);
  iconTitleParent.appendChild(titleDiv);

  // Actions bar
  form.appendChild(renderActions("Create Project", addProject));
}

function addProject(event) {
  event.preventDefault();
  console.log("submitted yay");
  // const form = document.querySelector("form");
  // const formData = new FormData(form);
  // const project = new Project(formData.get("icon"), formData.get("title"));
  // console.log(project);
}

export { PROJECTS, renderProjectForm };
