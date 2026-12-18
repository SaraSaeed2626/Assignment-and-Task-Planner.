document.getElementById("studentForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const task = document.getElementById("task").value.trim();
  const msg = document.getElementById("msg");

  if (name.length < 2) {
    msg.textContent = "Please enter a valid name.";
    msg.style.color = "red";
    return;
  }

  msg.textContent = `Saved! ${name} — Task: ${task}`;
  msg.style.color = "green";
  this.reset();
});