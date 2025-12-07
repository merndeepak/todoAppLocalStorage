let inp = document.querySelector("input");
let btn = document.querySelector("button");
let todos = document.querySelector("#todos");

let todo = [];

function addTodos() {
  btn.addEventListener("click", () => {
    if (inp.value.trim() == "") return;

    todo.push(inp.value);
    localStorage.setItem("todo", JSON.stringify(todo));

    todos.innerHTML = "";
    todo.forEach((val) => {
      let p = document.createElement("p");
      p.textContent = val;
      todos.appendChild(p);
      inp.value = "";
    });
  });
}

addTodos();

window.addEventListener("DOMContentLoaded", () => {
  let getData = localStorage.getItem("todo");

  if (getData) {
    todo = JSON.parse(getData);

    todo.forEach((val) => {
      let p = document.createElement("p");
      p.textContent = val;
      todos.appendChild(p);
    });
  }
});
