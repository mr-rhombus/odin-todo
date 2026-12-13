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

function renderTaskForm() {
  document.querySelector(".modal-content").replaceChildren();

  const form = document.createElement("form");
  form.method = "post";
  form.class = "task-form";
  document.querySelector(".modal-content").appendChild(form);

  const h2 = document.createElement("h2");
  h2.textContent = "Add new Task";
  form.appendChild(h2);

  //-------------//
  // Form fields //
  //-------------//
  // Title
  const titleDiv = document.createElement("div");
  titleDiv.classList.add("form-field");
  const titleLabel = document.createElement("label");
  titleLabel.for = "title";
  titleLabel.textContent = "Task Title";
  titleDiv.appendChild(titleLabel);
  const titleInput = document.createElement("input");
  titleInput.type = "text";
  titleInput.name = "title";
  titleInput.id = "title";
  titleInput.required = true;
  titleDiv.appendChild(titleInput);
  form.appendChild(titleDiv);

  // Description
  const descriptionDiv = document.createElement("div");
  descriptionDiv.classList.add("form-field");
  const descLabel = document.createElement("div");
  descLabel.for = "description";
  descLabel.textContent = "Description";
  descriptionDiv.appendChild(descLabel);
  const descTA = document.createElement("textarea");
  descTA.name = "description";
  descTA.id = "description";
  descTA.rows = "3";
  descTA.required = true;
  descriptionDiv.appendChild(descTA);
  form.appendChild(descriptionDiv);

  // Due date
  const dueDiv = document.createElement("div");
  dueDiv.classList.add("form-field");
  const dueLab = document.createElement("label");
  dueLab.for = "dueDate";
  dueLab.textContent = "Due Date";
  dueDiv.appendChild(dueLab);
  const dueInput = document.createElement("input");
  dueInput.type = "date";
  dueInput.name = "dueDate";
  dueInput.id = "dueDate";
  // Default due date to 7d from today
  const nextWeek = new Date();
  nextWeek.setDate(nextWeek.getDate() + 7);
  const nextWeekDay = nextWeek.toISOString().split("T")[0]; // yyyy-MM-dd
  dueInput.value = nextWeekDay;
  dueDiv.appendChild(dueInput);
  form.appendChild(dueDiv);

  // Priority
  const prioDiv = document.createElement("div");
  prioDiv.classList.add("form-field");
  const prioLab = document.createElement("label");
  prioLab.for = "priority";
  prioLab.textContent = "Priority";
  prioDiv.appendChild(prioLab);
  const prioSelect = document.createElement("select");
  prioSelect.name = "priority";
  prioSelect.id = "priority";
  const prioOptions = ["High", "Medium", "Low"];
  prioOptions.forEach((prio) => {
    const prioOption = document.createElement("option");
    prioOption.value = prio.toLowerCase();
    prioOption.textContent = prio;
    prio.toLowerCase() === "medium" ? (prioOption.selected = true) : null;
    prioSelect.appendChild(prioOption);
  });
  prioDiv.appendChild(prioSelect);
  form.appendChild(prioDiv);

  // Actions bar render + functionality
  const actionsDiv = document.createElement("div");
  actionsDiv.classList.add("actions");
  form.appendChild(actionsDiv);

  const cancelBtn = document.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.class = "cancel-btn";
  cancelBtn.textContent = "Cancel";
  actionsDiv.appendChild(cancelBtn);
  cancelBtn.addEventListener("click", () => {
    document.querySelector("dialog").close();
    // Clear form content
    document.querySelector(".modal-content").replaceChildren();
  });

  const submitBtn = document.createElement("button");
  submitBtn.type = "submit";
  submitBtn.textContent = "Create Task";
  submitBtn.addEventListener("click", (event) => addTask(event));
}

function addTask(event) {
  event.preventDefault();
  const formData = new FormData(addTaskForm);
  // tasks.add(
  //   new Task(
  //     formData.get("title"),
  //     formData.get("description"),
  //     formData.get("dueDate"),
  //     formData.get("priority"),
  //   ),
  // );
  // console.log(tasks);
  dialogEl.close();
}

export { Task, TaskBank, renderTaskForm };
