function toggleForm(renderFn) {
  const dialog = document.querySelector("dialog");
  if (dialog.open) {
    dialog.close();
  } else {
    renderFn ? renderFn() : null;
    dialog.showModal();
  }
}

function renderActions(submitBtnText, submitHandler) {
  const actionsDiv = document.createElement("div");
  actionsDiv.classList.add("actions");

  // Cancel
  const cancelBtn = document.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.class = "cancel-btn";
  cancelBtn.textContent = "Cancel";
  cancelBtn.addEventListener("click", () => {
    document.querySelector("dialog").close();
    // Clear form content
    document.querySelector(".modal-content").replaceChildren();
  });
  actionsDiv.appendChild(cancelBtn);

  // Submit
  const submitBtn = document.createElement("button");
  submitBtn.type = "submit";
  submitBtn.textContent = submitBtnText;
  submitBtn.addEventListener("click", (event) => submitHandler(event));
  actionsDiv.appendChild(submitBtn);

  return actionsDiv;
}

export { toggleForm, renderActions };
