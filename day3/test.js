let numbers = [10, 20, 30, 40];

numbers.forEach((number) => {
  console.log(number);
});

let double = numbers.map((item) => item * 2);

//or
let double1 = numbers.map((item) => {
  return item * 2;
});

console.log(double);

//using filter

let numsOver20 = numbers.filter((item) => item > 20);
console.log(numsOver20);

const employees = [
  { name: "john doe", age: 20 },
  { name: "jane doe", age: 30 },
  { name: "djr", age: 40 },
];

let ageOver20 = employees.filter((item) => {
  return item.age > 20;
});

console.log("Employees over 20 are:");
console.log(ageOver20);

const todo = [];

function addTodo(task) {
  todo.push(task);
}

function removeTodo(idx) {
  todo.splice(idx, 1);
}

function displayTodos() {
  todo.forEach((item) => console.log(item));
}

addTodo("Item 1");
addTodo("Item 2");

displayTodos();

removeTodo(0);

displayTodos();

// fetch("https://jsonplaceholder.typicode.com/todos")
//   .then((response) => response.json())
//   .then((json) => console.log(json));

// async await used to avoid multiple .then chaining, here, we use async keyword before function definition, and wherever the code might be working asynchronously, use await

async function fakeApiFetch() {
  try {
    let res = await fetch("https://jsonplaceholder.typicode.com/users ");
    res = await res.json();
    console.log(res);
  } catch (err) {
    console.log(err);
  }
}

fakeApiFetch();
