const dialog = document.querySelector("dialog");

function openModal(renderFn) {
  renderFn();
  dialog.showModal();
}

function closeModal() {
  dialog.close();
  document.querySelector(".modal-content").replaceChildren();
}

function renderActions(submitBtnText, submitHandler) {
  const actionsDiv = document.createElement("div");
  actionsDiv.classList.add("actions");

  // Cancel
  const cancelBtn = document.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.class = "cancel-btn";
  cancelBtn.textContent = "Cancel";
  cancelBtn.addEventListener("click", () => closeModal());
  actionsDiv.appendChild(cancelBtn);

  // Submit
  const submitBtn = document.createElement("button");
  submitBtn.type = "submit";
  submitBtn.textContent = submitBtnText;
  actionsDiv.appendChild(submitBtn);
  const form = document.querySelector("form");
  form.addEventListener("submit", (event) => {
    submitHandler(event);
    closeModal();
  });

  return actionsDiv;
}

export { openModal, renderActions };
