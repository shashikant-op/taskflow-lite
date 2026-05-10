export function validateTaskInput(text) {
  const error = document.getElementById("error-msg");

  if (!text.trim()) {
    error.textContent = "Task cannot be empty";
    return false;
  }

  if (text.length > 100) {
    error.textContent = "Max 100 characters allowed";
    return false;
  }

  error.textContent = "";
  return true;
}