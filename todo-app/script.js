let form = document.querySelector("form");
let inpTask = document.querySelector("#task");
let add = document.querySelector("#addTask");
let remove = document.querySelector("#removeTask");
let lists = document.querySelector(".list-container");

function showData() {
  let data = JSON.parse(localStorage.getItem("tasks")) || [];
  lists.innerHTML = "";
  data.forEach((item, index) => {
    lists.innerHTML += `
      <li>
        <h2 class="${item.isChecked ? "done" : ""}">${item.Task}</h2>
        <input type="checkbox" class="checkbox" data-index="${index}" ${item.isChecked ? "checked" : ""} />
      </li>`;
  });
}
showData();

form.addEventListener("submit", e => e.preventDefault());

add.addEventListener("click", () => {
  let data = JSON.parse(localStorage.getItem("tasks")) || [];
  let taskText = inpTask.value.trim();
  if (!taskText) return;
  let duplicate = data.some(t => t.Task.toLowerCase() === taskText.toLowerCase());
  if (!duplicate) {
    data.push({ Task: taskText, isChecked: false });
    localStorage.setItem("tasks", JSON.stringify(data));
    inpTask.value = "";
    showData();
  }
});

lists.addEventListener("click", e => {
  if (e.target && e.target.classList.contains("checkbox")) {
    let idx = Number(e.target.dataset.index);
    let data = JSON.parse(localStorage.getItem("tasks")) || [];
    if (data[idx]) {
      data[idx].isChecked = e.target.checked;
      localStorage.setItem("tasks", JSON.stringify(data));
      // update class immediately
      let h2 = e.target.previousElementSibling;
      if (h2) h2.classList.toggle("done", e.target.checked);
    }
  }
});

// Remove all checked tasks
remove.addEventListener("click", () => {
  let data = JSON.parse(localStorage.getItem("tasks")) || [];
  data = data.filter(item => !item.isChecked);
  localStorage.setItem("tasks", JSON.stringify(data));
  showData();
});
