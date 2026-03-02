let textBox = document.querySelector(".task-box input");
let addBtn = document.querySelector(".btn");
let removeBtn = document.querySelector(".remove-btn");
let listContainer = document.getElementById("li-container");

// Add Task
function addTask() {
  if (textBox.value.trim() === "") {
    alert("Please add text.");
    return;
  }
  let li = document.createElement("li");
  li.textContent = textBox.value.trim();
  listContainer.appendChild(li);

  textBox.value = "";
  saveData();
}

// Mouse Click to Add
addBtn.addEventListener("click", () => {
  addTask();
});

// Keyboard feature for Add
textBox.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

// Toggle Task for mark list
listContainer.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");

    // Show/Hide Remove Button
    let checkedItem = listContainer.querySelectorAll(".checked");
    if (checkedItem.length > 0) {
      removeBtn.classList.add("show");
    } else {
      removeBtn.classList.remove("show");
    }
  }
});

// Click Remove button to Delete mark items
removeBtn.addEventListener("click", () => {
  let checkedItem = listContainer.querySelectorAll(".checked");
  checkedItem.forEach((item) => {
    item.remove();
  });
  removeBtn.classList.remove("show");
  saveData();
});

// Save Data
function saveData() {
  localStorage.setItem("data", listContainer.innerHTML);
}

// Show Data
function showTask() {
  listContainer.innerHTML = localStorage.getItem("data");
}

showTask();
