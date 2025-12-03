{
  /* <li class="task">
  <input type="checkbox" />
  <span>ewfwe</span>
  <button>x</button>
</li> */
}

const inputCreateElement = document.querySelector("#todo-input");
const buttonCreateElement = document.querySelector("#todo-form button");
const todoListElement = document.querySelector("#todo-list");

// classlist - свойство элемента, в нем есть методы для работы с классом элемента
// add - добавить класс
// remove - удалить класс

const createElement = (event) => {
  event.preventDefault();

  const task = document.createElement("li");

  //task.setAttribute("class", "task");
  task.classList.add("task");
  todoListElement.append(task);

  const checkbox = document.createElement("input");
  checkbox.setAttribute("type", "checkbox");
  task.append(checkbox);
  checkbox.addEventListener("change", () => {
    const isChecked = checkbox.checked;
    task.classList.toggle("completed", isChecked);
    if (isChecked) { 
    const taskName = task.querySelector("span").innerText; 
    alert(`Задача "${taskName}" успешно выполнена`); 
   }
  });

  const name = document.createElement("span");
  name.innerText = inputCreateElement.value;
  task.append(name);

  const deleteButton = document.createElement("button");
  deleteButton.innerText = "x";
  deleteButton.classList.add("delete-btn");
  task.append(deleteButton);
  deleteButton.addEventListener("click", () => {
    task.remove();
  });
}

buttonCreateElement.addEventListener("click", createElement);
