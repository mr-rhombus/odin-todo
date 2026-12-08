import "./modal.css";

const addTaskBtn = document.querySelector(".add-task-btn");
// const addTaskForm = document.querySelector("");

addTaskBtn.addEventListener("click", toggleForm);

function toggleForm() {
  const dialog = document.querySelector("dialog");
  if (dialog.open) {
    dialog.close();
  } else {
    dialog.showModal();
  }
}
