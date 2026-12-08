// Get elements from the page
var taskInput = document.getElementById("taskInput");
var addBtn = document.getElementById("addBtn");
var taskList = document.getElementById("taskList");
var counter = document.getElementById("counter");

// Add a new task
function addTask() {
  var text = taskInput.value;

  // Do not add an empty task
  if (text == "") {
    alert("Please write a task");
    return;
  }

  // Create a new list item
  var li = document.createElement("li");
  li.textContent = text;

  // Click on the task to mark it done
  li.onclick = function () {
    li.classList.toggle("done");
  };

  // Create a delete button
  var deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";

  deleteBtn.onclick = function () {
    li.remove();
    updateCounter();
  };

  // Put the button inside the task and the task inside the list
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  // Clear the input box
  taskInput.value = "";
  updateCounter();
}

// Show how many tasks are there
function updateCounter() {
  var total = taskList.children.length;
  counter.textContent = "Total tasks: " + total;
}

// Run addTask when Add button is clicked
addBtn.onclick = addTask;
