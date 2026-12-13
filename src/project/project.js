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

function renderProjectForm() {}

export { PROJECTS, renderProjectForm };
