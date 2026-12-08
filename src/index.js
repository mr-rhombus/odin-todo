import { Task } from "./task/task.js";
import "./modal/modal.js";
import "./style.css";

const tasksDiv = document.getElementById("active-tasks");
tasksDiv.appendChild(new Task("Title", "Desc", "12/9/26", "High").create());
