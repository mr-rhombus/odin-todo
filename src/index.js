import "./style.css";

const mainDiv = document.querySelector(".main");
const tasksDiv = document.getElementById("active-tasks");

function createTask(name) {
  const taskDiv = document.createElement("div");
  taskDiv.classList.add("task");
  const taskLeft = document.createElement("div");
  taskLeft.classList.add("task-left");
  const checkBox = document.createElement("input");
  checkBox.type = "checkbox";
  const taskName = document.createElement("div");
  taskName.classList.add("task-name");
  taskName.textContent = name;
  const taskRight = document.createElement("div");
  taskRight.classList.add("task-right");
  const dueDt = document.createElement("div");
  dueDt.textContent = "Tomorrow";

  taskLeft.appendChild(checkBox);
  taskLeft.appendChild(taskName);
  taskRight.appendChild(dueDt);
  taskDiv.appendChild(taskLeft);
  taskDiv.appendChild(taskRight);

  return taskDiv;
}

tasksDiv.appendChild(createTask("New task 1"));
