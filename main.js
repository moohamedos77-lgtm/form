const form = document.getElementById("adder");
const input = document.getElementById("taskInput");
const list = document.getElementById("list");
const totalEl = document.getElementById("total");
const doneEl = document.getElementById("done");
const addModalEl = document.getElementById("addModal");
const modalText = document.getElementById("modalText");
const addModal = new bootstrap.Modal(addModalEl);

let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");

function showModal(message) {
  modalText.textContent = message;
  addModal.show();
}

function update() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  render();
}

function render() {
  list.innerHTML = "";

  if (tasks.length === 0) {
    const empty = document.createElement("li");
    empty.className = "bg-white px-3 py-2 fs-4 text-secondary";
    empty.textContent = "No Tasks To Show";
    list.appendChild(empty);
  }

  tasks.forEach(function (task) {
    const li = document.createElement("li");
    li.className =
      "d-flex justify-content-between align-items-center bg-white px-3 py-2 mb-2";

    const text = document.createElement("span");
    text.className =
      "flex-grow-1 text-break" +
      (task.done ? " text-decoration-line-through text-secondary" : "");
    text.setAttribute("role", "button");
    text.textContent = task.title;
    text.addEventListener("click", function () {
      task.done = !task.done;
      update();
    });

    const del = document.createElement("button");
    del.type = "button";
    del.className = "btn btn-sm text-white fw-bold";
    del.style.backgroundColor = "#e91e63";
    del.textContent = "Delete";
    del.addEventListener("click", function () {
      tasks = tasks.filter(function (t) {
        return t.id !== task.id;
      });
      update();
    });

    li.append(text, del);
    list.appendChild(li);
  });

  totalEl.textContent = tasks.length;
  doneEl.textContent = tasks.filter(function (t) {
    return t.done;
  }).length;
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const title = input.value.trim();
  if (title === "") {
    input.focus();
    return;
  }
  tasks.push({ id: Date.now(), title: title, done: false });
  input.value = "";
  update();
  showModal("You Added New Task!");
});

document.getElementById("finishAll").addEventListener("click", function () {
  if (tasks.length === 0) return;
  tasks.forEach(function (t) {
    t.done = true;
  });
  update();
  showModal("You Finished All Tasks!");
});

document.getElementById("clearAll").addEventListener("click", function () {
  tasks = [];
  update();
});

addModalEl.addEventListener("hidden.bs.modal", function () {
  input.focus();
});

render();
