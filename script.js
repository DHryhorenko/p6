document.getElementById("addBtn").addEventListener("click", addTask);

function addTask() {
  let input = document.getElementById("taskInput");
  let value = input.value.trim();

  if (value === "") return;


  let li = document.createElement("li");


  let span = document.createElement("span");
  span.textContent = value;

  let completeBtn = document.createElement("button");
  completeBtn.innerHTML = "✔";
  completeBtn.onclick = function() {
    span.classList.toggle("completed");
  };


  let removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";
  removeBtn.classList.add("remove-btn");
  removeBtn.onclick = function() {
    li.remove();
  };

  li.appendChild(span);
  li.appendChild(completeBtn);
  li.appendChild(removeBtn);

  document.getElementById("taskList").appendChild(li);

  input.value = "";
}
