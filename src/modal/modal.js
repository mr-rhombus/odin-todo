function toggleForm(type, renderFn) {
  const dialog = document.getElementById(type);
  if (dialog.open) {
    dialog.close();
  } else {
    renderFn ? renderFn() : null;
    dialog.showModal();
  }
}

export { toggleForm };
