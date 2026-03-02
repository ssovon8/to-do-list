let textBox = document.querySelector(".task-box input");
let addBtn = document.querySelector(".btn");
let removeBtn = document.querySelector(".remove-btn");
let listContainer = document.getElementById("li-container");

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

addBtn.addEventListener("click", () => {
  addTask();
});

textBox.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

listContainer.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");

    let checkedItem = listContainer.querySelectorAll(".checked");
    if (checkedItem.length > 0) {
      removeBtn.classList.add("show");
    } else {
      removeBtn.classList.remove("show");
    }
  }
});

removeBtn.addEventListener("click", () => {
  let checkedItem = listContainer.querySelectorAll(".checked");
  checkedItem.forEach((item) => {
    item.remove();
  });
  removeBtn.classList.remove("show");
  saveData();
});

function saveData() {
  localStorage.setItem("data", listContainer.innerHTML);
}

function showTask() {
  listContainer.innerHTML = localStorage.getItem("data");
}

showTask();
