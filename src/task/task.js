import "./task.css";
import "../modal/modal.css";

class Task {
  constructor(title, description, dueDate, priority) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
    this.complete = false;
  }

  create() {
    const taskDiv = document.createElement("div");
    taskDiv.classList.add("task");
    const taskLeft = document.createElement("div");
    taskLeft.classList.add("task-left");
    const checkBox = document.createElement("input");
    checkBox.type = "checkbox";
    const taskTitle = document.createElement("div");
    taskTitle.classList.add("task-title");
    taskTitle.textContent = this.title;
    const taskRight = document.createElement("div");
    taskRight.classList.add("task-right");
    const dueDt = document.createElement("div");
    dueDt.textContent = this.dueDate;

    taskLeft.appendChild(checkBox);
    taskLeft.appendChild(taskTitle);
    taskRight.appendChild(dueDt);
    taskDiv.appendChild(taskLeft);
    taskDiv.appendChild(taskRight);

    return taskDiv;
  }
}

class TaskBank {
  constructor() {
    this._bank = [];
  }

  add(task) {
    this._bank.push(task);
  }

  remove(task) {
    this._bank = this._bank.filter((el) => el.id !== task.id);
  }
}

export { Task, TaskBank };
