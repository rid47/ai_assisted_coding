// to do app with add remove and list functionality

const todoList = [];

function addTodo(todo) {
  todoList.push(todo);
  console.log(`Added: ${todo}`);
}

function removeTodo(todo) {
  const index = todoList.indexOf(todo);
    if (index > -1) {
    todoList.splice(index, 1);
    console.log(`Removed: ${todo}`);
  } else {
    console.log(`Todo not found: ${todo}`);
  }

}

function listTodos() {
  console.log("Todo List:");
  todoList.forEach((todo, index) => {
    console.log(`${index + 1}. ${todo}`);
  });
}