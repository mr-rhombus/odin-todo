import "./style.css";

const mainDiv = document.querySelector(".main");
const tasksDiv = document.getElementById("active-tasks");

class Task {
  constructor(title, description, dueDate, priority) {
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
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

tasksDiv.appendChild(new Task("Title", "Desc", "12/9/26", "High").create());
